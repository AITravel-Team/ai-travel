"""Generation, draft and save UI assertions against the existing mock app."""
import argparse

from appium import webdriver
from selenium.webdriver.support.ui import WebDriverWait
from inspect_session import options, verify_project
from native_suite import Suite, WIZARD


def flow_tasks(s):
    first_name, second_name = "QA API37 - Bien buoi sang", "QA API37 - An trua"
    token = "QA API37 - Draft se bo"

    def success():
        # Since W4-20261216-001: DS3 three-step Planner on main; expected result unchanged.
        s.fill_wizard(date_offset=s.date_offset)
        s.assert_enabled(WIZARD["create"], True)
        s.tap(WIZARD["create"])
        s.wait_label("Chỉnh sửa lịch trình")
        s.expect_text("Dữ liệu mẫu")
        s.expect_text("900.000")
    s.add(13, 2, "Generate mock and open Timeline", ["Submit valid form", "Wait for Timeline", "Read budget and mock disclosure"],
          "Timeline mock opens with group total 900000 VND and mock disclosure", success, "No claim of real AI or full feasibility")

    def edit():
        s.tap("Chỉnh sửa lịch trình")
        s.set_field("Tên hoạt động 1", first_name)
        s.set_field("Giờ bắt đầu hoạt động 1", "09:15")
        s.set_field("Tên hoạt động 2", second_name)
        s.set_field("Giờ bắt đầu hoạt động 2", "11:45")
        s.expect_text("lịch trình hiện tại chưa thay đổi")
        s.assert_enabled("Kiểm tra & xem lại", True)
    s.add(56, 1, "Edit two draft activities", ["Open editing", "Rename two activities and change their start times"],
          "Draft shows changed values and current-not-changed message; review enabled", edit,
          "UI draft values observed; current/poiId internal snapshot not supplied")

    def review():
        s.tap("Kiểm tra & xem lại")
        WebDriverWait(s.driver, 15).until(lambda _: s.find("Xác nhận áp dụng tất cả").is_enabled())
        s.expect_text("Không phát hiện xung đột")
        s.expect_text(first_name)
        s.expect_text(second_name)
        s.assert_enabled("Xác nhận áp dụng tất cả", True)
    s.add(60, 1, "Review no-soft draft without auto apply", ["Check two changes", "Inspect diff and no-conflict state without Confirm"],
          "Review presents both changes; explicit Confirm available", review,
          "UI review only; current identity/revision not exposed")

    def confirm():
        s.tap("Xác nhận áp dụng tất cả")
        s.wait_label("Chỉnh sửa lịch trình")
        s.expect_text(first_name)
        s.expect_text(second_name)
        s.assert_enabled("Lưu lịch trình", True)
    s.add(69, 1, "Confirm no-soft batch", ["Confirm reviewed draft", "Inspect Timeline for both names"],
          "Both changes visible on Timeline; no extra soft acknowledgment required", confirm,
          "No-soft UI apply; no observer for number of reducer invocations or auto-save writes")

    def hard():
        s.tap("Chỉnh sửa lịch trình")
        s.set_field("Giờ bắt đầu hoạt động 1", "12:00")
        s.tap("Kiểm tra & xem lại")
        s.wait_label("Xác nhận áp dụng tất cả")
        s.expect_text("Có xung đột thời gian")
        s.assert_enabled("Xác nhận áp dụng tất cả", False)
    s.add(63, 1, "Invalid time range blocks native Confirm", ["Set first start 12:00 while end remains 10:30", "Check draft"],
          "Hard conflict shown and Confirm disabled", hard, "UI guard only; not a call to the apply boundary")

    def keep():
        s.tap("Không áp dụng thay đổi")
        s.wait_label("Tiếp tục sửa")
        s.tap("Tiếp tục sửa")
        s.tap("Sửa tiếp, giữ bản nháp")
        actual = s.find("Giờ bắt đầu hoạt động 1").text
        s.observations.append({"draftStartAfterKeepEditing": actual, "expected": "12:00"})
        assert actual == "12:00", f"Draft time lost: {actual}"
    s.add(72, 1, "Keep draft from discard dialog", ["Open discard dialog from hard Review", "Choose Continue editing", "Return to draft"],
          "Previously edited 12:00 remains in draft", keep)

    def discard():
        s.tap("Hủy thay đổi")
        s.wait_label("Bỏ thay đổi")
        s.tap("Bỏ thay đổi")
        s.wait_label("Chỉnh sửa lịch trình")
        s.expect_text(first_name)
        s.expect_text("09:15")
        # W4-20261216-001: the main mock has activity 2 ending at 12:00, so a page-wide "12:00" search
        # false-failed in native-flow-004. Check the start time rendered directly before activity 1's name.
        texts = [e.text for e in s.driver.find_elements("xpath", "//android.widget.TextView") if e.text]
        index = texts.index(first_name)
        start = texts[index - 1] if index > 0 else None
        s.observations.append({"activity1StartBeforeName": start, "expected": "09:15", "discarded": "12:00"})
        assert start == "09:15", f"Activity 1 start after discard is {start}, expected confirmed 09:15 (discarded 12:00)"
    s.add(71, 1, "Discard keeps last confirmed Timeline", ["Discard invalid draft and confirm discard", "Inspect original confirmed time/name"],
          "Confirmed 09:15/name retained; discarded 12:00 not shown", discard,
          "Timeline UI state only; no raw saved record snapshot")

    def open_action():
        # One saved record per run date: storage is never cleared, so earlier QA runs may leave other trips.
        label = f"Mở lịch trình {s.wizard_date(s.date_offset)}"
        buttons = [b for b in s.driver.find_elements("accessibility id", label) if b.is_displayed()]
        s.observations.append({"openAction": label, "matches": len(buttons)})
        if len(buttons) != 1:
            raise RuntimeError(f"Expected one explicit open action for {label}, found {len(buttons)}")
        return buttons[0]

    def save():
        s.tap("Lưu lịch trình")
        WebDriverWait(s.driver, 15).until(lambda _: s.driver.find_elements("xpath", '//*[starts-with(@content-desc, "Mở lịch trình ")]'))
        # DS3 title on main 5e6e141 is "Chuyến đi của bạn" (legacy: "Chuyến đi đã lưu"); expected unchanged.
        s.expect_text("Chuyến đi của bạn")
        s.expect_text("Đã lưu trên thiết bị")
        s.observations.append({"savedScreenVisible": True})
    s.add(77, 1, "Manual save then saved trip UI", ["Save confirmed mock itinerary", "Wait for saved list"],
          "Saved list and success feedback appear", save,
          "Feedback/list only; write completion/record ID/schema not independently observed")

    def reopen():
        open_action().click()
        s.wait_label("Chỉnh sửa lịch trình")
        s.expect_text(first_name)
        s.expect_text(second_name)
        s.expect_text("09:15")
        s.expect_text("11:45")
    s.add(79, 1, "Reopen saved itinerary with confirmed edits", ["Open selected saved trip", "Compare both names/start times"],
          "Saved content reopens with both confirmed edits", reopen,
          "Warm reopen within Expo Go, not offline cold-start; record identity not exposed")

    def update():
        s.tap("Chỉnh sửa lịch trình")
        s.set_field("Tên hoạt động 1", "QA API37 - Update record")
        s.tap("Kiểm tra & xem lại")
        WebDriverWait(s.driver, 15).until(lambda _: s.find("Xác nhận áp dụng tất cả").is_enabled())
        s.tap("Xác nhận áp dụng tất cả")
        s.wait_label("Lưu lịch trình")
        save()
        open_action().click()
        s.wait_label("Chỉnh sửa lịch trình")
        s.expect_text("QA API37 - Update record")
    s.add(77, 2, "Opened trip edit-save-reopen", ["Edit opened trip", "Confirm and save", "Reopen and compare changed label"],
          "Updated label persists through save/reopen", update,
          "UI content persistence only; unchanged record ID/count requires raw storage snapshot")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--evidence", required=True)
    parser.add_argument("--run-name", required=True)
    parser.add_argument("--serial", default="emulator-5554")
    parser.add_argument("--date-offset", type=int, default=1, help="Start date = today (UTC+07) + N days")
    args = parser.parse_args()
    driver = webdriver.Remote("http://127.0.0.1:4723", options=options(args.serial))
    try:
        verify_project(driver)
        suite = Suite(driver, args.evidence, args.run_name)
        suite.date_offset = args.date_offset
        flow_tasks(suite)
        suite.run()
    finally:
        driver.quit()
