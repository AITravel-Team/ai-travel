"""Real installed TalkBack service probe; never equates metadata with audible speech."""
import argparse
import json
import subprocess
import sys
import time
from datetime import datetime, timezone
from pathlib import Path
from xml.etree import ElementTree as ET

from appium import webdriver
from inspect_session import options, capture
from remaining_suite import adb, ADB

sys.stdout.reconfigure(encoding='utf-8')


def state(driver):
    result=[]
    for node in ET.fromstring(driver.page_source).iter():
        if node.attrib.get('a11y-focused') == 'true':
            result.append({k:node.attrib.get(k) for k in ['class','text','content-desc','enabled','bounds','package','a11y-focused']})
    return result


if __name__ == '__main__':
    p=argparse.ArgumentParser();p.add_argument('--evidence',required=True);p.add_argument('--settings-only',action='store_true')
    args=p.parse_args();directory=Path(args.evidence);directory.mkdir(parents=True,exist_ok=False)
    driver=webdriver.Remote('http://127.0.0.1:4723',options=options('emulator-5554'))
    service=adb('shell','settings','get','secure','enabled_accessibility_services')
    enabled=adb('shell','settings','get','secure','accessibility_enabled')
    started=datetime.now(timezone.utc).isoformat()
    record={'startedAt':started,'talkBackOriginalServices':service,'accessibilityEnabledBefore':enabled,
            'scope':'Actual TalkBack accessibility-focus gestures; audible announcement correctness not verified by this collector'}
    try:
        if args.settings_only:
            adb('shell','am','start','-n','com.google.android.marvin.talkback/com.android.talkback.TalkBackPreferencesActivity')
            for _ in range(5):
                found=driver.find_elements('xpath','//*[contains(@text,"Developer settings")]')
                if found:
                    found[0].click();break
                driver.execute_script('mobile: scrollGesture',{'left':60,'top':300,'width':950,'height':1600,'direction':'down','percent':.8})
            capture(driver,directory,'settings')
            record['visibleSettings']=[n.attrib.get('text') for n in ET.fromstring(driver.page_source).iter() if n.attrib.get('text')]
        else:
            # Keep any other already-enabled services; this run starts with none in the recorded baseline.
            target='com.google.android.marvin.talkback/com.google.android.marvin.talkback.TalkBackService'
            services=target if service in ['null',''] else service+':'+target
            adb('shell','settings','put','secure','enabled_accessibility_services',services)
            adb('shell','settings','put','secure','accessibility_enabled','1')
            adb('shell','am','start','-W','-a','android.intent.action.VIEW','-d','exp://127.0.0.1:8081/--/trip-input','host.exp.exponent')
            manager=''
            bound=False
            touch=False
            # TalkBack can take several seconds to bind after its secure setting
            # changes. Do not equate a service listed as "Binding" with active.
            for _ in range(20):
                manager=adb('shell','dumpsys','accessibility')
                bound_section=manager.split('Bound services:',1)[-1].split('Enabled services:',1)[0]
                # dumpsys prints a human-readable Service[label=TalkBack,...]
                # record after binding, not always the component class name.
                bound=('label=TalkBack' in bound_section or
                       'com.google.android.marvin.talkback.TalkBackService' in bound_section)
                touch='touchExplorationEnabled=true' in manager
                if bound and touch:
                    break
                time.sleep(.5)
            (directory/'accessibility-manager.txt').write_text(manager,encoding='utf8')
            record['serviceBound']=bound
            record['touchExplorationEnabled']=touch
            capture(driver,directory,'before')
            if not record['serviceBound'] or not record['touchExplorationEnabled']:
                raise RuntimeError('TalkBack service did not bind with touch exploration; no screen-reader PASS')
            raw=driver.page_source
            notification_prompt=driver.find_elements('xpath', "//*[contains(@text, 'Don"+chr(0x2019)+"t allow')]")
            if notification_prompt:
                # Notifications are unrelated to screen-reader QA; decline this
                # first-run optional prompt and continue with the app.
                notification_prompt[0].click()
                record['notificationPermission']='declined (not needed for QA)'
                time.sleep(1)
                raw=driver.page_source
                capture(driver,directory,'after-notification-prompt')
            if 'AI TRAVEL' not in raw:
                raise RuntimeError('AI Travel not visible after enabling TalkBack; tutorial/setup may need direct interaction')
            observations=[]
            targets=[
                {'label':'AI Planner','x':540,'y':2240},
                {'label':'Tạo lịch trình mẫu','x':540,'y':2020},
                {'label':'Số tiền ngân sách bằng VND, bắt buộc','x':540,'y':1675},
            ]
            for target in targets:
                adb('shell','input','tap',str(target['x']),str(target['y']))
                time.sleep(.7)
                observed=state(driver)
                observations.append({'target':target['label'],'gesture':'single touch exploration tap','focus':observed})
                labels=[item.get('content-desc') or item.get('text') or '' for item in observed]
                if not any(target['label'] in label for label in labels):
                    raise RuntimeError(f"TalkBack did not focus target {target['label']}; actual={labels}")
            record['observedRealTalkBackFocus']=observations
            if 'AI TRAVEL' not in driver.page_source:
                raise RuntimeError('Single exploration tap activated navigation unexpectedly')
            capture(driver,directory,'after')
            record['result']='PASS'
            record['verifiedBehavior']='Installed TalkBack bound; single touch exploration taps focus the AI Planner tab, create action and budget input without activating the create action'
            record['notVerified']=['Audible label/role/value pronunciation','disabled/busy speech','error announcements','complete visual reading order','modal screen-reader trap/restore']
    except Exception as error:
        record['result']='NOT RUN';record['error']=str(error)
        try:capture(driver,directory,'unverified')
        except Exception:pass
    finally:
        restore_errors=[]
        if not args.settings_only:
            for key,value in [('enabled_accessibility_services',service),('accessibility_enabled',enabled)]:
                try:
                    if value=='null':adb('shell','settings','delete','secure',key)
                    else:adb('shell','settings','put','secure',key,value)
                except Exception as error:
                    restore_errors.append(f'{key}: {error}')
        try:
            driver.quit()
        except Exception as error:
            restore_errors.append(f'Appium quit: {error}')
        if not args.settings_only:
            # UiAutomator can turn the global accessibility flag off on session
            # shutdown. Recheck after quit and restore the captured original.
            time.sleep(.5)
            current={
                'enabled_accessibility_services':adb('shell','settings','get','secure','enabled_accessibility_services'),
                'accessibility_enabled':adb('shell','settings','get','secure','accessibility_enabled'),
            }
            wanted={'enabled_accessibility_services':service,'accessibility_enabled':enabled}
            for key,value in wanted.items():
                actual='null' if current[key] in ['null',''] else current[key]
                expected='null' if value in ['null',''] else value
                if actual!=expected:
                    if expected=='null':adb('shell','settings','delete','secure',key)
                    else:adb('shell','settings','put','secure',key,expected)
            record['restoredServices']=adb('shell','settings','get','secure','enabled_accessibility_services')
            record['restoredAccessibilityEnabled']=adb('shell','settings','get','secure','accessibility_enabled')
            if restore_errors:record['restoreErrors']=restore_errors
        record['finishedAt']=datetime.now(timezone.utc).isoformat()
        (directory/'result.json').write_text(json.dumps(record,ensure_ascii=False,indent=2),encoding='utf8')
    print(json.dumps({'result':record.get('result','SETTINGS INSPECTION'),'error':record.get('error')},ensure_ascii=False))
    if record.get('result')=='NOT RUN':sys.exit(2)
