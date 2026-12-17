"""Sequential native mock regression. Never clears data or edits app source."""
import argparse
import hashlib
import json
import re
import subprocess
import time
import traceback
from datetime import datetime, timedelta, timezone
from pathlib import Path
from xml.etree import ElementTree

from appium import webdriver
from appium.webdriver.common.appiumby import AppiumBy
from selenium.common.exceptions import WebDriverException
from selenium.webdriver.support.ui import WebDriverWait
from inspect_session import options, capture

ROOT = Path(__file__).resolve().parents[3]
FIELDS = {
    "date": "Ngày khởi hành, bắt buộc", "days": "Số ngày, bắt buộc",
    "people": "Số người, bắt buộc", "budget": "Số tiền ngân sách bằng VND, bắt buộc",
}
CREATE = "Tạo lịch trình mẫu"
GROUP = "Ngân sách Cả nhóm"
PERSON = "Ngân sách Mỗi người"

# DS3 three-step Planner observed on main 5e6e141 (W4-20261216-001). Legacy constants above
# remain for reproducing executions on e627987; expected results of each case are unchanged.
WIZARD = {
    "region": "Chọn Đà Nẵng và Hội An", "next": "Tiếp tục", "back": "Quay lại",
    "budget": "Tổng ngân sách chuyến đi bằng VND, bắt buộc", "create": "Tạo lịch trình",
    "homeEntry": "Lên kế hoạch chuyến đi",
}


def write_json(file, value):
    Path(file).write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


class Suite:
    def __init__(self, driver, directory, run_name):
        self.driver, self.directory = driver, Path(directory) / run_name
        self.directory.mkdir(parents=True, exist_ok=False)
        self.results, self.tasks = [], []
        self.today = datetime.now(timezone(timedelta(hours=7))).date()
        self.date = (self.today + timedelta(days=1)).strftime("%d/%m/%Y")
        self.observations = []

    def source(self):
        return self.driver.page_source

    def scroll(self, direction):
        for attempt in range(3):
            try:
                containers = self.driver.find_elements(AppiumBy.XPATH, '//android.widget.ScrollView[@scrollable="true"]')
                containers = [element for element in containers if element.is_displayed()]
                if containers:
                    return self.driver.execute_script("mobile: scrollGesture", {
                        "elementId": containers[-1].id, "direction": direction, "percent": .8,
                    })
                break
            except WebDriverException as error:
                # W4-20261216-001: DS3 screens re-render their ScrollView; re-query instead of failing on a stale id.
                if "do not exist in DOM" not in str(error) or attempt == 2:
                    raise
                time.sleep(.5)
        size = self.driver.get_window_size()
        return self.driver.execute_script("mobile: scrollGesture", {
            "left": int(size["width"] * .08), "top": int(size["height"] * .18),
            "width": int(size["width"] * .84), "height": int(size["height"] * .53),
            "direction": direction, "percent": .8,
        })

    def find(self, label, scroll=True):
        for attempt in range(7 if scroll else 1):
            elements = self.driver.find_elements(AppiumBy.ACCESSIBILITY_ID, label)
            visible = [e for e in elements if e.is_displayed()]
            if visible:
                if len(visible) != 1:
                    raise RuntimeError(f"Ambiguous accessibility label: {label}")
                return visible[0]
            if not scroll:
                break
            self.scroll("up" if attempt == 0 else "down")
        raise RuntimeError(f"Visible accessibility label not found: {label}")

    def tap(self, label):
        element = self.find(label)
        element.click()

    def hide_keyboard(self):
        if self.driver.is_keyboard_shown():
            self.driver.hide_keyboard()

    def set_field(self, field, value):
        element = self.find(FIELDS.get(field, field))
        element.click()
        element.clear()
        if value:
            element.send_keys(value)
        actual = element.text
        self.hide_keyboard()
        self.observations.append({"field": field, "requested": value, "actualAfterInput": actual})
        return actual

    def wait_label(self, label, timeout=20):
        return WebDriverWait(self.driver, timeout, poll_frequency=.25).until(
            lambda _: self.driver.find_elements(AppiumBy.ACCESSIBILITY_ID, label))

    def assert_enabled(self, label, expected):
        actual = self.find(label).is_enabled()
        self.observations.append({"label": label, "enabled": actual, "expected": expected})
        assert actual == expected, f"{label}: enabled={actual}, expected={expected}"

    def form(self):
        if not self.driver.find_elements(AppiumBy.ACCESSIBILITY_ID, FIELDS["date"]):
            # Timeline marks Planner active; its active tab handler is a no-op.
            # Reach the input route through Home rather than assuming a second tab tap navigates.
            self.tap("Trang chủ")
            self.wait_label("Bắt đầu lập lịch trình")
            self.tap("AI Planner")
        self.wait_label(CREATE)

    def fill(self):
        self.form()
        region = []
        for attempt in range(7):
            region = self.driver.find_elements(AppiumBy.XPATH, "//*[starts-with(@content-desc, 'Khu vực:')]")
            region = [element for element in region if element.is_displayed()]
            if region:
                break
            self.scroll("up" if attempt == 0 else "down")
        if not region:
            raise RuntimeError("Region picker missing")
        region[0].click()
        for field, value in [("date", self.date), ("days", "2"), ("people", "3")]:
            self.set_field(field, value)
        self.tap(PERSON)
        self.set_field("budget", "300000")

    def wizard_step_one(self):
        """Open the DS3 Planner at step 1 through Home, returning from a later step if one is open."""
        if not self.driver.find_elements(AppiumBy.ACCESSIBILITY_ID, FIELDS["date"]):
            self.tap("Trang chủ")
            self.wait_label(WIZARD["homeEntry"])
            self.tap(WIZARD["homeEntry"])
            for _ in range(3):
                if self.driver.find_elements(AppiumBy.ACCESSIBILITY_ID, FIELDS["date"]):
                    break
                if not self.driver.find_elements(AppiumBy.ACCESSIBILITY_ID, WIZARD["back"]):
                    time.sleep(1)
                    continue
                self.tap(WIZARD["back"])
        self.wait_label(FIELDS["date"])

    def wizard_date(self, offset=1):
        return (self.today + timedelta(days=offset)).isoformat()

    def fill_wizard(self, group_budget="900000", date_offset=1):
        """Same QA input as legacy fill(): 2 days, 3 people, 900000 VND group total; ISO date per the DS3 field."""
        self.wizard_step_one()
        region = self.find(WIZARD["region"])
        if region.get_attribute("checked") != "true":
            region.click()
        iso_date = self.wizard_date(date_offset)
        for field, value in [("date", iso_date), ("days", "2"), ("people", "3")]:
            self.set_field(field, value)
        self.tap(WIZARD["next"])
        self.wait_label(WIZARD["budget"])
        self.set_field(WIZARD["budget"], group_budget)
        self.tap(WIZARD["next"])
        self.wait_label(WIZARD["create"])

    def has_text(self, text):
        return self.driver.find_elements(AppiumBy.XPATH, f'//*[contains(@text, "{text}")]')

    def expect_text(self, text):
        for attempt in range(6):
            if self.has_text(text):
                self.observations.append({"visibleTextFound": text})
                return
            self.scroll("up" if attempt == 0 else "down")
        raise AssertionError(f"Expected text missing from rendered UI: {text}")

    def add(self, ac, suffix, title, steps, expected, function, limits="UI assertions only; not full AC acceptance"):
        source = (ROOT / "docs/testing/week4/test-cases/test-cases.md").read_text(encoding="utf-8")
        section = source.split(f"### TC-W4-{ac:03d} —", 1)[1].split("\n### TC-W4-", 1)[0]
        trace = re.search(r"\*\*Truy vết:\*\* (.+)", section).group(1)
        self.tasks.append({"id": f"TC-W4-{ac:03d}-A37-{suffix:02d}", "ac": f"AC-{ac:03d}",
                           "case": f"TC-W4-{ac:03d}", "trace": trace, "title": title,
                           "given": "AI Travel mock loaded in compatible Expo Go on API 37; QA sample input",
                           "steps": steps, "expected": expected, "limits": limits, "function": function})

    def run(self):
        manifest = {"createdAt": datetime.now(timezone.utc).isoformat(), "timezone": "Asia/Bangkok",
                    "destinationToday": str(self.today), "inputDate": self.date,
                    "sample": {"days": 2, "people": 3, "budgetPerPersonVnd": 300000, "groupTotalVnd": 900000},
                    "fixture": "Existing synthetic FX-01 / qaScenario hooks; not M02 release data",
                    "capabilities": self.driver.capabilities,
                    "commit": subprocess.run(["git", "rev-parse", "HEAD"], cwd=ROOT, check=True, capture_output=True, text=True).stdout.strip(),
                    "baselineManifest": "../baseline-manifest.json",
                    "harnessHashes": {str(p.relative_to(ROOT)): hashlib.sha256(p.read_bytes()).hexdigest()
                                      for p in Path(__file__).parent.iterdir() if p.suffix in [".py", ".mjs", ".ps1", ".json"]},
                    "tasks": [{k: v for k, v in t.items() if k != "function"} for t in self.tasks]}
        write_json(self.directory / "run-manifest.json", manifest)
        for task in self.tasks:
            started = datetime.now(timezone.utc).isoformat()
            self.observations = []
            folder = self.directory / task["id"]
            folder.mkdir()
            result = {k: v for k, v in task.items() if k != "function"}
            result.update(startedAt=started, status="NOT RUN")
            try:
                (folder / "before.xml").write_text(self.source(), encoding="utf-8")
                task["function"]()
                result["status"] = "PASS"
            except AssertionError as error:
                result.update(status="FAIL", failureKind="assertion-mismatch-needs-triage", error=str(error))
            except Exception as error:
                result.update(status="NOT RUN", failureKind="automation-or-environment-error",
                              error=str(error), traceback=traceback.format_exc())
            finally:
                result["actual"] = list(self.observations)
                try:
                    capture(self.driver, folder, "after")
                    result["evidence"] = ["before.xml", "after.xml", "after.png"]
                except Exception as error:
                    result["captureError"] = str(error)
                    if result["status"] == "PASS":
                        result["status"] = "NOT RUN"
                result["finishedAt"] = datetime.now(timezone.utc).isoformat()
                write_json(folder / "result.json", result)
                self.results.append(result)
                write_json(self.directory / "results.json", self.results)
                print(json.dumps({"id": task["id"], "status": result["status"], "error": result.get("error")}, ensure_ascii=False), flush=True)
        if any(result["status"] == "FAIL" for result in self.results):
            raise SystemExit(1)
        if any(result["status"] == "NOT RUN" for result in self.results):
            raise SystemExit(2)


def input_tasks(s):
    def blank_initial():
        s.tap("AI Planner")
        s.wait_label(CREATE)
        s.assert_enabled(CREATE, False)
    s.add(14, 1, "Empty form does not enable generation", ["Open AI Planner", "Inspect create action without entering data"],
          "Create action disabled; planner remains visible", blank_initial)

    def valid_form():
        s.fill()
        s.assert_enabled(CREATE, True)
        s.expect_text("900.000")
    s.add(13, 1, "Valid five required business inputs, guest", ["Select region/date/days/people/budget and basis", "Leave optional empty", "Inspect action and group total"],
          "Create enabled without login; total group 900000 VND", valid_form,
          "Form readiness only; generation success tested separately")

    for field, control in [("date", s.date), ("days", "2"), ("people", "3"), ("budget", "300000")]:
        for index, value in enumerate(["", "   "]):
            def required(field=field, control=control, value=value):
                try:
                    s.set_field(field, value)
                    s.assert_enabled(CREATE, False)
                    s.expect_text("! ")
                finally:
                    s.set_field(field, control)
            s.add(14, 2 + ["date", "days", "people", "budget"].index(field)*2+index,
                  f"Required {field}, {'blank' if not value else 'spaces'}",
                  ["All other fields valid", f"Replace {field} with {value!r}", "Blur and inspect error/action", "Restore valid field"],
                  "Generation disabled and textual validation error; other fields retained", required,
                  "Cannot prove zero request count from UI; formatter may normalize whitespace; observation includes actual input")

    for field, valid in [("days", "2"), ("people", "3")]:
        values = ["0", "1", "3", "4"] if field == "days" else ["0", "1", "10", "11"]
        for index, value in enumerate(values):
            accepted = index in [1, 2]
            def boundary(field=field, valid=valid, value=value, accepted=accepted):
                try:
                    s.set_field(field, value)
                    s.assert_enabled(CREATE, accepted)
                finally:
                    s.set_field(field, valid)
            s.add(15, 1 + (0 if field == "days" else 4)+index, f"{field} boundary {value}",
                  ["Other inputs valid", f"Enter {field}={value}", "Inspect create state", "Restore input"],
                  f"Create enabled={accepted}; approved range only", boundary)

    def basis():
        for _ in range(5):
            s.tap(GROUP)
            s.expect_text("900.000")
            s.tap(PERSON)
            s.expect_text("900.000")
        s.assert_enabled(CREATE, True)
    s.add(20, 1, "Budget basis 5 round trips", ["Start at 900000 group, 3 people", "Switch group/person five times without editing"],
          "Group total remains 900000 VND each switch", basis)

    def fraction():
        s.tap(GROUP)
        s.set_field("budget", "1000000")
        s.tap(PERSON)
        s.expect_text("xấp xỉ")
        s.expect_text("1.000.000")
        s.tap(GROUP)
        s.expect_text("1.000.000")
        s.tap(PERSON)
        s.set_field("budget", "300000")
    s.add(21, 1, "Fractional per-person display preserves total", ["Set group 1000000, people 3", "Switch person then group"],
          "Approximate per-person label; group total unchanged 1000000", fraction)

    def optional():
        for label in ["Sở thích · tùy chọn", "Phương tiện · tùy chọn"]:
            actual = s.find(label).text
            s.observations.append({"label": label, "actual": actual})
            assert actual in ["", "Chưa chọn"], f"Optional prefilled: {actual}"
        s.assert_enabled(CREATE, True)
    s.add(16, 1, "Optional fields remain unselected", ["Inspect optional inputs after required fields entered"],
          "No user preference or transport automatically selected", optional, "UI only; payload mode/ETA not instrumented")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--evidence", required=True)
    parser.add_argument("--run-name", required=True)
    parser.add_argument("--serial", default="emulator-5554")
    args = parser.parse_args()
    driver = webdriver.Remote("http://127.0.0.1:4723", options=options(args.serial))
    try:
        # A hard guard against testing a different Expo Go project or its cached screen.
        source = driver.page_source
        if "AI TRAVEL" not in source or "AI Planner" not in source or "FOOTBALL" in source:
            raise RuntimeError("AI Travel identity guard failed; no business actions executed")
        suite = Suite(driver, args.evidence, args.run_name)
        input_tasks(suite)
        suite.run()
    finally:
        driver.quit()
