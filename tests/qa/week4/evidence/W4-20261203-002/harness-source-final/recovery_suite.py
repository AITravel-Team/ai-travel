"""Existing development-only generation fault hooks, native UI scope."""
import argparse
import re
from appium import webdriver
from selenium.webdriver.support.ui import WebDriverWait
from inspect_session import options, verify_project
from native_suite import Suite, CREATE, FIELDS


def snapshot(s):
    values = {field: s.find(label).text for field, label in FIELDS.items()}
    normalized = dict(values)
    amount = values["budget"]
    if not re.fullmatch(r"(?:\d+|\d{1,3}(?:\.\d{3})+)(?: VND)?", amount):
        raise RuntimeError(f"Unexpected VND display format: {amount!r}")
    normalized["budget"] = int(re.sub(r"\D", "", amount))
    s.observations.append({"formSnapshotRaw": values, "formSnapshotForComparison": normalized})
    return normalized


def open_scenario(s, scenario):
    back = s.driver.find_elements("accessibility id", "Về biểu mẫu")
    if back:
        back[0].click()
        s.wait_label(CREATE)
    s.driver.execute_script("mobile: deepLink", {
        "url": f"exp://127.0.0.1:8081/--/trip-input?qaScenario={scenario}",
        "package": "host.exp.exponent",
    })
    s.wait_label(CREATE)
    if "AI TRAVEL" not in s.source():
        raise RuntimeError("AI Travel project identity missing after deep link")
    s.fill()


def recovery_tasks(s):
    def error_back():
        open_scenario(s, "error")
        before = snapshot(s)
        s.tap(CREATE)
        s.wait_label("Thử lại")
        s.expect_text("Chưa thể tạo lịch trình mẫu")
        s.tap("Về biểu mẫu")
        s.wait_label(CREATE)
        after = snapshot(s)
        assert before == after, f"Input changed after error: {before!r} -> {after!r}"
        s.assert_enabled(CREATE, True)
    s.add(31, 1, "Generation error returns to form with same input",
          ["Use existing qaScenario=error hook", "Fill and snapshot inputs", "Generate", "Return to form and compare inputs"],
          "Error shown, all four editable required inputs unchanged after return", error_back,
          "Mock error UI and input retention only; current snapshot and real provider not instrumented")

    def retry():
        open_scenario(s, "error")
        s.tap(CREATE)
        s.wait_label("Thử lại")
        s.tap("Thử lại")
        s.wait_label("Thử lại")
        s.expect_text("Chưa thể tạo lịch trình mẫu")
        s.tap("Về biểu mẫu")
        s.wait_label(CREATE)
    s.add(31, 2, "Explicit retry of deterministic mock error",
          ["Trigger error", "Choose Retry", "Wait for error result again", "Return to form"],
          "Deterministic error hook can be retried without a false success", retry,
          "No network retry count assertion; mock retry remaining error is not a provider recovery failure")

    def unknown():
        open_scenario(s, "unknown")
        before = snapshot(s)
        s.tap(CREATE)
        s.wait_label("Về biểu mẫu")
        s.expect_text("Chưa xác định kết quả")
        assert not s.driver.find_elements("accessibility id", "Chỉnh sửa lịch trình"), "Unknown navigated to Timeline"
        assert not s.driver.find_elements("accessibility id", "Thử lại"), "Unknown reused error retry UI"
        s.observations.append({"timelineActionPresent": False, "errorRetryActionPresent": False})
        s.tap("Về biểu mẫu")
        s.wait_label(CREATE)
        after = snapshot(s)
        assert before == after, "Input changed after unknown"
    s.add(32, 1, "Unknown remains distinct and preserves form",
          ["Use qaScenario=unknown", "Snapshot and submit input", "Inspect unknown state and return to form"],
          "Unknown wording, no automatic Timeline, input preserved; no copied error recovery", unknown,
          "No raw current/storage observer; no conclusion for pending unknown recovery policy")

    def cancel():
        open_scenario(s, "success")
        s.tap(CREATE)
        elements = s.driver.find_elements("accessibility id", "Quay về biểu mẫu, giữ thông tin")
        if not elements:
            raise RuntimeError("Loading cancellation window not observed; do not infer PASS")
        elements[0].click()
        s.wait_label(CREATE)
        # Poll beyond the source's 700 ms mock timer as an observation window, not an SLA.
        end = __import__("time").monotonic() + 2
        while __import__("time").monotonic() < end:
            assert s.driver.find_elements("accessibility id", CREATE), "Unexpected navigation after cancellation"
        s.observations.append({"formRemainedVisibleAcrossMockTimerWindow": True})
    s.add(33, 1, "Cancel mock generation without later UI navigation",
          ["Generate with success hook", "Choose return while loading if observable", "Observe form across timer window"],
          "Form remains visible after cancellation", cancel,
          "Cancellation variant only; source clears timer, so does not establish a late response was delivered")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--evidence", required=True)
    parser.add_argument("--run-name", required=True)
    parser.add_argument("--serial", default="emulator-5554")
    parser.add_argument("--case", nargs="+")
    args = parser.parse_args()
    driver = webdriver.Remote("http://127.0.0.1:4723", options=options(args.serial))
    try:
        verify_project(driver)
        suite = Suite(driver, args.evidence, args.run_name)
        recovery_tasks(suite)
        if args.case:
            suite.tasks = [task for task in suite.tasks if task["id"] in args.case]
            if len(suite.tasks) != len(args.case):
                raise RuntimeError("Unknown or duplicate case selection")
        suite.run()
    finally:
        driver.quit()
