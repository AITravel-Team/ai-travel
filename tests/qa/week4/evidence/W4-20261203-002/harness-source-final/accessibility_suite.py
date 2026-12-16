"""Collect layout/semantics assertions. Does not infer TalkBack or hit-area PASS."""
import argparse
import subprocess
from xml.etree import ElementTree

from appium import webdriver
from inspect_session import options, capture, verify_project
from native_suite import Suite, CREATE, FIELDS
from recovery_suite import snapshot


def accessibility_tasks(s, adb, serial):
    def layout(scale):
        subprocess.run([adb, "-s", serial, "shell", "settings", "put", "system", "font_scale", scale], check=True, capture_output=True)
        active_scale = subprocess.run([adb, "-s", serial, "shell", "settings", "get", "system", "font_scale"],
                                      check=True, capture_output=True, text=True).stdout.strip()
        s.observations.append({"fontScaleRequested": scale, "fontScaleActual": active_scale})
        assert float(active_scale) == float(scale), "Font setting not applied"
        # Expo Go can recreate the activity and return to Home on font changes.
        # Establish the large-font precondition before entering the QA form.
        verify_project(s.driver)
        s.form()
        s.fill()
        before = snapshot(s)
        s.set_field("days", "0")
        s.expect_text("! ")
        s.assert_enabled(CREATE, False)
        s.find(FIELDS["days"]).click()
        root = ElementTree.fromstring(s.source())
        fields = [{k: node.get(k) for k in ["content-desc", "class", "text", "enabled", "focused", "bounds"]}
                  for node in root.iter() if node.get("content-desc") in set(FIELDS.values()) | {CREATE}]
        s.observations.append({"fontScaleRequested": scale, "semanticsAndBounds": fields,
                               "keyboardShown": s.driver.is_keyboard_shown()})
        assert any(node["content-desc"] == FIELDS["days"] for node in fields), "Days field missing from accessibility tree"
        capture(s.driver, s.directory / f"font-{scale}", "keyboard-and-error")
        s.hide_keyboard()
        after = snapshot(s)
        assert all(before[k] == after[k] for k in ["date", "people", "budget"]), "Another field changed after invalid days"
        s.observations.append({"otherRequiredTextFieldsRetained": True})
        s.set_field("days", "2")
    for number, scale in enumerate(["1.0", "2.0"], 1):
        s.add(17, number, f"Error text and native semantics at font scale {scale}",
              [f"Set font_scale={scale}", "Set days=0", "Inspect error text, disabled action, keyboard and semantics", "Restore days=2"],
              "Error has textual signal and input label/state remains exposed", lambda scale=scale: layout(scale),
              "Screenshot review separate; no TalkBack audio, contrast measurement, full focus order or complete 48dp hit-area assertion")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--evidence", required=True)
    parser.add_argument("--run-name", required=True)
    parser.add_argument("--serial", default="emulator-5554")
    parser.add_argument("--adb", required=True)
    parser.add_argument("--case", nargs="+")
    args = parser.parse_args()
    original = subprocess.run([args.adb, "-s", args.serial, "shell", "settings", "get", "system", "font_scale"],
                              check=True, capture_output=True, text=True).stdout.strip()
    driver = webdriver.Remote("http://127.0.0.1:4723", options=options(args.serial))
    try:
        verify_project(driver)
        suite = Suite(driver, args.evidence, args.run_name)
        suite.form()
        # Refill valid controls if an earlier cancellation window was not observable.
        suite.fill()
        accessibility_tasks(suite, args.adb, args.serial)
        if args.case:
            suite.tasks = [task for task in suite.tasks if task["id"] in args.case]
            if len(suite.tasks) != len(args.case):
                raise RuntimeError("Unknown or duplicate case selection")
        suite.run()
    finally:
        restore = (["delete", "system", "font_scale"] if original == "null"
                   else ["put", "system", "font_scale", original])
        subprocess.run([args.adb, "-s", args.serial, "shell", "settings", *restore], check=True, capture_output=True)
        driver.quit()
