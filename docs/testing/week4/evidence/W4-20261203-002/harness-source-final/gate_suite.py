"""Existing wrong-revision check hook, with native UI assertions."""
import argparse
from appium import webdriver
from inspect_session import options, verify_project
from native_suite import Suite, CREATE
from recovery_suite import open_scenario


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--evidence", required=True)
    parser.add_argument("--run-name", required=True)
    parser.add_argument("--serial", default="emulator-5554")
    args = parser.parse_args()
    driver = webdriver.Remote("http://127.0.0.1:4723", options=options(args.serial))
    try:
        verify_project(driver)
        suite = Suite(driver, args.evidence, args.run_name)
        open_scenario(suite, "success")
        suite.tap(CREATE)
        suite.wait_label("Chỉnh sửa lịch trình")

        def stale_check():
            driver.execute_script("mobile: deepLink", {
                "url": "exp://127.0.0.1:8081/--/timeline?qaCheck=stale", "package": "host.exp.exponent"})
            suite.wait_label("Chỉnh sửa lịch trình")
            suite.tap("Chỉnh sửa lịch trình")
            suite.set_field("Tên hoạt động 1", "QA API37 - Wrong revision")
            suite.tap("Kiểm tra & xem lại")
            suite.wait_label("Xác nhận áp dụng tất cả")
            suite.expect_text("Chưa thể xác nhận")
            suite.assert_enabled("Xác nhận áp dụng tất cả", False)
            suite.observations.append({"fixture": "Existing __DEV__ qaCheck=stale returns draft.revision-1"})
        suite.add(64, 1, "Wrong-revision result cannot enable Confirm",
                  ["Generate QA current", "Use existing qaCheck=stale hook", "Rename draft activity", "Check and inspect Confirm"],
                  "Wrong-revision check shows blocked state and disabled Confirm", stale_check,
                  "Synthetic wrong-revision response; does not establish a real out-of-order network response")
        suite.run()
        # Leave an ordinary Timeline, not the invalid draft, for the next independent group.
        suite.tap("Không áp dụng thay đổi")
        suite.wait_label("Bỏ thay đổi")
        suite.tap("Bỏ thay đổi")
        suite.wait_label("Chỉnh sửa lịch trình")
    finally:
        driver.quit()
