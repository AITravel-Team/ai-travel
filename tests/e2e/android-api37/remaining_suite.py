"""W4-10/#44: focused remaining native checks; no app edits, resets or data injection."""
import argparse
import json
import os
import subprocess
import sys
import time
from pathlib import Path
from xml.etree import ElementTree as ET

from appium import webdriver
from selenium.webdriver.support.ui import WebDriverWait
from selenium.common.exceptions import StaleElementReferenceException
from inspect_session import options, verify_project, capture
from native_suite import Suite, CREATE, FIELDS
from recovery_suite import open_scenario

ADB = Path(os.environ['LOCALAPPDATA']) / 'Android/Sdk/platform-tools/adb.exe'
sys.stdout.reconfigure(encoding='utf-8')
sys.stderr.reconfigure(encoding='utf-8')


class StableSuite(Suite):
    def scroll(self, direction):
        for attempt in range(3):
            try:
                return super().scroll(direction)
            except StaleElementReferenceException:
                if attempt == 2: raise

    def find(self, label, scroll=True):
        for attempt in range(3):
            try:
                return super().find(label, scroll)
            except StaleElementReferenceException:
                if attempt == 2: raise


def adb(*args):
    result = subprocess.run([str(ADB), '-s', 'emulator-5554', *args], capture_output=True, text=True, timeout=12)
    if result.returncode:
        raise RuntimeError(f'ADB failed {args}: {result.stderr}')
    return result.stdout.strip()


def nodes(driver):
    # Appium page_source uses class names as tags, unlike `uiautomator dump`'s node tags.
    return [node for node in ET.fromstring(driver.page_source).iter() if node.attrib.get('class')]


def focused(driver):
    return [{k: n.attrib.get(k) for k in ['class', 'text', 'content-desc', 'bounds']}
            for n in nodes(driver) if n.attrib.get('focused') == 'true']


def prepare(s):
    # Recover only this harness's unsaved QA draft through the approved discard dialog.
    for _ in range(3):
        if s.driver.find_elements('accessibility id', 'Bỏ thay đổi'):
            s.tap('Bỏ thay đổi'); s.wait_label('Chỉnh sửa lịch trình')
        elif s.driver.find_elements('accessibility id', 'Hủy thay đổi'):
            s.tap('Hủy thay đổi'); s.wait_label('Bỏ thay đổi')
        else:
            break
    s.driver.execute_script('mobile: deepLink', {'url':'exp://127.0.0.1:8081/--/trip-input?qaScenario=success','package':'host.exp.exponent'})
    s.wait_label(CREATE)
    values = {n.attrib.get('content-desc'):n.attrib.get('text','') for n in nodes(s.driver)}
    if (values.get(FIELDS['days']) == '2' and values.get(FIELDS['people']) == '3'
            and ''.join(c for c in values.get(FIELDS['budget'],'') if c.isdigit()) == '300000'):
        s.hide_keyboard()
        return
    s.fill()


def tasks(s):
    def semantics():
        prepare(s)
        rows = []
        for key, label in FIELDS.items():
            element = s.find(label)
            rows.append({'field': key, 'label': element.get_attribute('content-desc'),
                         'class': element.get_attribute('className'), 'enabled': element.is_enabled()})
            assert rows[-1]['label'] == label
            assert rows[-1]['class'] == 'android.widget.EditText'
        button = s.find(CREATE)
        rows.append({'label': CREATE, 'class': button.get_attribute('className'), 'enabled': button.is_enabled()})
        assert rows[-1]['class'] == 'android.widget.Button'
        s.observations.append({'runtimeSemantics': rows, 'screenReaderSpeechTested': False})
    s.add(17, 3, 'Native label/role metadata on editable inputs and create action',
          ['Open valid QA form', 'Inspect live native input/control classes and accessibility labels'],
          'Four editable required controls have their specific labels and EditText role; create has Button role',
          semantics, 'Live metadata only; not TalkBack speech, focus order or full AC-017 acceptance')

    def keyboard():
        prepare(s)
        field = s.find(FIELDS['days'])
        field.click(); field.clear(); field.send_keys('0')
        assert s.driver.is_keyboard_shown(), 'Software keyboard did not appear'
        source = s.source()
        assert 'Giá trị nằm ngoài phạm vi cho phép' in source
        focus = focused(s.driver)
        s.observations.append({'focusedWithError': focus})
        assert any(item['content-desc'] == FIELDS['days'] for item in focus), f'Input focus missing: {focus}'
        capture(s.driver, s.directory / 'keyboard', 'invalid-with-ime')
        # A real scroll gesture must reach a lower field with IME open, without clearing data.
        budget = s.find(FIELDS['budget'])
        budget.click()
        focus_budget = focused(s.driver)
        assert any(item['content-desc'] == FIELDS['budget'] for item in focus_budget)
        s.hide_keyboard()
        assert not s.driver.is_keyboard_shown()
        s.set_field('days', '2')
        s.assert_enabled(CREATE, True)
        assert s.find(FIELDS['budget']).text == '300.000 VND'
        s.observations.append({'focusedWithError': focus, 'lowerInputFocus': focus_budget,
                               'errorVisibleAsText': True, 'keyboardDismissed': True, 'formStillEditable': True})
    s.add(111, 1, 'Keyboard, focused error field, scrolling and dismissal',
          ['Enable existing software IME for physical keyboard', 'Enter days 0 with IME open',
           'Reach budget by native scroll and focus it', 'Dismiss IME, correct days and inspect action'],
          'Error has text, focused inputs remain reachable, keyboard dismisses and valid form can continue',
          keyboard, 'Input/keyboard focus, not accessibility focus; screenshot requires clipping/occlusion review')

    def focus_keys():
        prepare(s)
        s.find(FIELDS['date']).click()
        order = [focused(s.driver)]
        for _ in range(3):
            s.driver.press_keycode(61)  # Android TAB: actual keyboard navigation, not XML order.
            order.append(focused(s.driver))
        s.hide_keyboard()
        labels = [item['content-desc'] for step in order for item in step if item['content-desc']]
        assert len(set(labels)) >= 2, f'Keyboard focus did not advance: {order}'
        s.assert_enabled(CREATE, True)
        s.observations.append({'observedKeyboardTabOrder': order, 'talkBackFocusTested': False})
    s.add(111, 2, 'Physical TAB moves real input/control focus',
          ['Focus departure-date input', 'Send three Android TAB keys', 'Inspect actual focused node after each key'],
          'Focus advances between reachable controls without invalidating or losing valid input',
          focus_keys, 'Observed keyboard focus only; no new exact auto-focus destination requirement')

    def modal():
        prepare(s); s.tap(CREATE); s.wait_label('Chỉnh sửa lịch trình')
        s.tap('Chỉnh sửa lịch trình'); s.wait_label('Tên hoạt động 1'); s.set_field('Tên hoạt động 1', 'QA44 focus draft')
        s.tap('Hủy thay đổi'); s.wait_label('Tiếp tục sửa')
        capture(s.driver, s.directory / 'modal', 'open')
        order = []
        for _ in range(3):
            s.driver.press_keycode(61); order.append(focused(s.driver))
        assert any(item['content-desc'] in ['Tiếp tục sửa','Bỏ thay đổi'] for step in order for item in step), f'Modal keyboard focus not observed: {order}'
        s.tap('Tiếp tục sửa')
        assert s.find('Tên hoạt động 1').text == 'QA44 focus draft'
        assert not s.driver.find_elements('accessibility id', 'Bỏ thay đổi')
        s.observations.append({'modalKeyboardFocusObserved': order, 'draftRetainedOnContinue': True,
                               'focusAfterDismiss': focused(s.driver)})
        s.tap('Hủy thay đổi'); s.wait_label('Bỏ thay đổi'); s.tap('Bỏ thay đổi')
        s.wait_label('Chỉnh sửa lịch trình')
    s.add(72, 2, 'Modal keyboard navigation and continue editing retains draft',
          ['Open discard confirmation for a QA draft', 'Observe three TAB steps',
           'Continue editing and verify value', 'Discard QA draft through approved UI'],
          'Dialog can be operated, closes on Continue and unconfirmed draft data remains; explicit discard returns Timeline',
          modal, 'Keyboard focus observed; TalkBack modal trap/restore and raw current/record snapshots not established')

    def targets():
        prepare(s); s.hide_keyboard()
        density = adb('shell', 'wm', 'density')
        dpi = int(density.split(':')[-1].strip())
        scale = dpi / 160
        rows = []
        for label in [CREATE, 'Ngân sách Cả nhóm', 'Ngân sách Mỗi người', 'Trang chủ', 'Khám phá', 'AI Planner', 'Chuyến đi', 'Cá nhân']:
            e = s.find(label)
            rows.append({'label': label, 'px': e.rect, 'dpWidth': e.rect['width']/scale, 'dpHeight': e.rect['height']/scale})
        s.observations.append({'density': density, 'sampledControlBounds': rows})
        assert all(row['dpWidth'] >= 48 and row['dpHeight'] >= 48 for row in rows), 'Sampled native control bounds below DS 48dp minimum'
    s.add(111, 3, 'Sample native button and navigation target bounds at font 1.0',
          ['Read actual Android density', 'Measure create/budget-basis/five-navigation native bounds'],
          'Eight sampled controls have bounds at least 48dp by 48dp',
          targets, 'Bounds sample, not proof of every target/hitSlop/spacing; editable text hit area not inferred from parent geometry')

    def busy():
        prepare(s); s.tap(CREATE)
        raw = s.source()
        busy_nodes = [n for n in ET.fromstring(raw).iter() if n.attrib.get('content-desc') == 'Đang tạo lịch…']
        if not busy_nodes:
            raise RuntimeError('700ms loading window not observed; no app delay or timer change allowed')
        (s.directory / 'busy.xml').write_text(raw, encoding='utf8')
        assert busy_nodes[0].attrib.get('enabled') == 'false'
        s.driver.save_screenshot(str(s.directory / 'busy.png'))
        s.observations.append({'busyActionObserved': busy_nodes[0].attrib, 'requestCountObserved': False})
        s.wait_label('Chỉnh sửa lịch trình')
    s.add(29, 1, 'Real mock loading action exposes disabled state',
          ['Set UiAutomator waitForIdleTimeout=0 for observing short existing state', 'Submit once',
           'Capture loading action before existing 700ms outcome', 'Wait for Timeline'],
          'Existing busy action is observed disabled while generation is loading',
          busy, 'Native loading/disabled subset only; duplicate request counts and spoken busy announcement not instrumented')

    def cancel():
        prepare(s); s.tap(CREATE)
        buttons = s.driver.find_elements('accessibility id', 'Quay về biểu mẫu, giữ thông tin')
        if not buttons:
            raise RuntimeError('Cancellation window not observed; retain NOT RUN')
        buttons[0].click(); s.wait_label(CREATE)
        until = time.monotonic()+2
        observations = 0
        while time.monotonic() < until:
            assert s.driver.find_elements('accessibility id', CREATE), 'Form navigated away after cancel'
            observations += 1
        s.observations.append({'cancelActuallyTapped': True, 'formChecksAfterCancel': observations,
                               'timerUnmodified': True, 'lateResponseDelivered': False})
    s.add(33, 1, 'Cancel mock generation without later UI navigation',
          ['Use current mock with unchanged timer', 'Return during observable loading', 'Observe form beyond timer window'],
          'Form remains visible after actual cancellation', cancel,
          'Retest same native case ID; source cancels timer, not a delivered late network response')

    def offline():
        s.tap('Chuyến đi')
        WebDriverWait(s.driver, 15).until(lambda _: s.driver.find_elements('xpath', '//*[starts-with(@content-desc, "Mở lịch trình ")]'))
        actions = s.driver.find_elements('xpath', '//*[starts-with(@content-desc, "Mở lịch trình ")]')
        if not actions:
            raise RuntimeError('No existing QA saved record; no seed/injection authorized')
        # --open-label (W4-20261216-001) picks the QA record when several saved trips exist; storage is never cleared.
        label = getattr(s, 'open_label', None) or actions[0].get_attribute('content-desc')
        # Runtime already loaded. Disable Wi-Fi and remove Metro reverse to avoid claiming
        # offline while the dev bundle is secretly reachable through the USB tunnel.
        wifi = adb('shell', 'settings', 'get', 'global', 'wifi_on')
        try:
            adb('shell', 'svc', 'wifi', 'disable')
            adb('reverse', '--remove', 'tcp:8081')
            assert adb('shell', 'settings', 'get', 'global', 'wifi_on') == '0'
            s.find(label).click(); s.wait_label('Chỉnh sửa lịch trình')
            s.expect_text('QA API37')
            capture(s.driver, s.directory / 'offline', 'warm-open')
            s.observations.append({'wifiOff': True, 'metroReverseRemoved': True,
                                   'selectedOpenLabel': label, 'existingQaContentVisible': True,
                                   'processRestarted': False, 'schemaIndependentlyRead': False})
        finally:
            if wifi == '1': adb('shell', 'svc', 'wifi', 'enable')
            adb('reverse', 'tcp:8081', 'tcp:8081')
    s.add(84, 1, 'Existing QA saved content opens with Wi-Fi off and Metro reverse removed',
          ['Select existing QA record', 'Disable Wi-Fi and remove dev-server reverse', 'Open local saved record',
           'Restore original Wi-Fi and reverse in finally'],
          'Existing QA content opens in already-loaded native runtime without Wi-Fi or dev-server tunnel',
          offline, 'Warm native offline subset; not process restart/cold-start or independent schema/record-ID verification')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(); parser.add_argument('--evidence', required=True)
    parser.add_argument('--run-name', required=True); parser.add_argument('--case', nargs='+')
    parser.add_argument('--open-label', help='Exact "Mở lịch trình ..." accessibility label for TC-W4-084')
    args = parser.parse_args()
    driver = webdriver.Remote('http://127.0.0.1:4723', options=options('emulator-5554'))
    old_keyboard = adb('shell', 'settings', 'get', 'secure', 'show_ime_with_hard_keyboard')
    try:
        verify_project(driver)
        driver.update_settings({'waitForIdleTimeout': 0})
        adb('shell', 'settings', 'put', 'secure', 'show_ime_with_hard_keyboard', '1')
        suite = StableSuite(driver, args.evidence, args.run_name); suite.open_label = args.open_label; tasks(suite)
        if args.case:
            suite.tasks = [t for t in suite.tasks if t['id'] in args.case]
            if len(suite.tasks) != len(args.case): raise RuntimeError('Unknown/duplicate selected case')
        suite.run()
    finally:
        if old_keyboard == 'null': adb('shell', 'settings', 'delete', 'secure', 'show_ime_with_hard_keyboard')
        else: adb('shell', 'settings', 'put', 'secure', 'show_ime_with_hard_keyboard', old_keyboard)
        try: driver.hide_keyboard()
        except Exception: pass
        driver.quit()
