"""Read-only Orient helper: tap labels in order, then list visible accessibility labels while scrolling.

Usage (repo root): python -I .agents/skills/ai-travel-mobile-qa/scripts/probe_labels.py [LABEL ...] [set:LABEL=VALUE ...]
Needs Appium on 127.0.0.1:4723 and the M10 harness in tests/e2e/android-api37. Writes nothing to the repo.
A tap or set changes app state on the device; use it only on QA data.
"""
import json
import sys
import time
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
HARNESS = Path(__file__).resolve().parents[4] / "tests" / "e2e" / "android-api37"
sys.path.insert(0, str(HARNESS))

from appium import webdriver  # noqa: E402
from appium.webdriver.common.appiumby import AppiumBy  # noqa: E402
from inspect_session import options  # noqa: E402
from native_suite import Suite  # noqa: E402


def main(actions):
    driver = webdriver.Remote("http://127.0.0.1:4723", options=options("emulator-5554"))
    try:
        suite = Suite.__new__(Suite)
        suite.driver, suite.observations = driver, []
        for action in actions:
            if action.startswith("set:"):
                label, value = action[4:].split("=", 1)
                suite.set_field(label, value)
            else:
                suite.tap(action)
            time.sleep(1.5)
        seen = []
        for _ in range(6):
            for element in driver.find_elements(AppiumBy.XPATH, "//*[@content-desc!='' or @text!='']"):
                try:
                    if not element.is_displayed():
                        continue
                    key = (element.get_attribute("content-desc") or "", element.get_attribute("text") or "",
                           element.get_attribute("class").split(".")[-1], element.get_attribute("enabled"))
                except Exception:
                    continue
                if key not in seen:
                    seen.append(key)
            suite.scroll("down")
        for desc, text, cls, enabled in seen:
            print(json.dumps({"desc": desc, "text": text if text != desc else "", "cls": cls, "enabled": enabled},
                             ensure_ascii=False))
    finally:
        driver.quit()


if __name__ == "__main__":
    main(sys.argv[1:])
