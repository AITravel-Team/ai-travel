"""Capture one native Appium session without resetting application data."""
import argparse
import json
from datetime import datetime, timezone
from pathlib import Path

from appium import webdriver
from appium.options.android import UiAutomator2Options


def options(serial):
    return UiAutomator2Options().load_capabilities({
        "platformName": "Android", "appium:automationName": "UiAutomator2",
        "appium:udid": serial, "appium:noReset": True,
        "appium:fullReset": False, "appium:autoLaunch": False,
        "appium:appPackage": "host.exp.exponent",
        "appium:disableSuppressAccessibilityService": True,
        "appium:newCommandTimeout": 180,
    })


def capture(driver, directory, name):
    directory = Path(directory)
    directory.mkdir(parents=True, exist_ok=True)
    driver.save_screenshot(str(directory / f"{name}.png"))
    (directory / f"{name}.xml").write_text(driver.page_source, encoding="utf-8")


def verify_project(driver):
    """Expose the brand header before checking identity; it may be offscreen."""
    for _ in range(6):
        source = driver.page_source
        if "FOOTBALL" in source or driver.current_package != "host.exp.exponent":
            raise RuntimeError("Wrong foreground project; no business actions allowed")
        # ASCII escapes keep the guard stable under non-UTF-8 Windows consoles.
        # Route-specific markers also cover the planner screen with no tab bar.
        context = [
            "AI Planner",
            "S\u1ed1 ng\u00e0y *",
            "\u0110i\u1ec3m \u0111\u1ebfn / khu v\u1ef1c *",
            "B\u1eaft \u0111\u1ea7u l\u1eadp l\u1ecbch tr\u00ecnh",
        ]
        if "AI TRAVEL" in source and any(marker in source for marker in context):
            return
        size = driver.get_window_size()
        driver.execute_script("mobile: scrollGesture", {
            "left": int(size["width"] * .08), "top": int(size["height"] * .18),
            "width": int(size["width"] * .84), "height": int(size["height"] * .53),
            "direction": "up", "percent": .8,
        })
    raise RuntimeError("AI Travel identity guard failed after exposing header")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--evidence", required=True)
    parser.add_argument("--serial", default="emulator-5554")
    parser.add_argument("--name", default="native-smoke")
    parser.add_argument("--keycode", type=int)
    args = parser.parse_args()
    driver = webdriver.Remote("http://127.0.0.1:4723", options=options(args.serial))
    try:
        if args.keycode is not None:
            driver.press_keycode(args.keycode)
        capture(driver, args.evidence, args.name)
        result = {"capturedAt": datetime.now(timezone.utc).isoformat(),
                  "sessionId": driver.session_id, "capabilities": driver.capabilities,
                  "currentPackage": driver.current_package, "activity": driver.current_activity}
        (Path(args.evidence) / f"{args.name}.json").write_text(
            json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
        print(json.dumps({"sessionId": driver.session_id, "package": driver.current_package}))
    finally:
        driver.quit()
