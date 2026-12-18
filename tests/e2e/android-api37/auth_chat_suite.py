"""Auth and chat QA on Android API 37 against a real API (AUTH_STORAGE=memory, Gemini free)."""
import argparse
import json
import os
import subprocess
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path

from appium import webdriver
from appium.webdriver.common.appiumby import AppiumBy
from selenium.webdriver.support.ui import WebDriverWait
from inspect_session import options, verify_project, capture
from native_suite import Suite, write_json

ROOT = Path(__file__).resolve().parents[3]
ADB = os.path.join(os.environ.get("LOCALAPPDATA", ""), "Android", "Sdk", "platform-tools", "adb.exe")
if not os.path.isfile(ADB):
    ADB = "adb"


def find_field(driver, label):
    """Find a TextField whose accessibilityLabel starts with *label* (error suffix may follow)."""
    xpath = f'//*[starts-with(@content-desc, "{label}")]'
    for _ in range(8):
        elements = driver.find_elements(AppiumBy.XPATH, xpath)
        visible = [e for e in elements if e.is_displayed()]
        if visible:
            return visible[0]
        time.sleep(0.5)
    raise RuntimeError(f"TextField not found: {label}")


def fill(driver, label, value, observations):
    el = find_field(driver, label)
    el.click()
    el.clear()
    if value:
        el.send_keys(value)
    actual = el.text
    if driver.is_keyboard_shown():
        driver.hide_keyboard()
    observations.append({"field": label, "sent": value, "actual": actual})
    return actual


def wait_response(driver, timeout=45):
    """Wait for at least one AI response bubble and return its text."""
    for _ in range(timeout):
        answers = driver.find_elements(AppiumBy.XPATH,
            "//*[starts-with(@content-desc, 'Trợ lý trả lời: ')]")
        visible = [e for e in answers if e.is_displayed()]
        if visible:
            raw = visible[-1].get_attribute("content-desc")
            return raw.replace("Trợ lý trả lời: ", "", 1)
        time.sleep(1)
    raise AssertionError("No AI response within timeout")


# Title and restoring state are unique to Personal; the register form also mentions "chế độ khách".
PERSONAL_MARKERS = ["Đi theo cách", "Đang kiểm tra đăng nhập"]
GUEST_MARKER = "Bạn đang dùng chế độ khách"


def wait_greeting(driver, username, timeout=30):
    """Wait until 'Xin chào, {username}' appears in page source."""
    target = f"Xin ch\u00e0o, {username}"
    for _ in range(timeout):
        if target in driver.page_source:
            return
        time.sleep(1)
    raise AssertionError(f"Greeting not found: {target}")


def _find_bottom_nav(driver, label):
    els = driver.find_elements(AppiumBy.ACCESSIBILITY_ID, label)
    return [e for e in els if e.is_displayed()]


def _on_personal(driver):
    src = driver.page_source
    return any(m in src for m in PERSONAL_MARKERS)


def go_personal(s):
    """Navigate to Personal tab reliably regardless of current screen."""
    # Dismiss pushed routes (register/login/assistant/detail) first
    for _ in range(3):
        if _on_personal(s.driver):
            return
        s.driver.press_keycode(4)
        time.sleep(1)
    # Click Cá nhân in bottom nav
    for attempt in range(3):
        vis = _find_bottom_nav(s.driver, "C\u00e1 nh\u00e2n")
        if vis:
            vis[0].click()
            time.sleep(2)
            if _on_personal(s.driver):
                return
            # Still on pushed route — press BACK to dismiss
            s.driver.press_keycode(4)
            time.sleep(1)
            continue
        # No bottom nav — try HOME + reactivate
        s.driver.press_keycode(4)
        time.sleep(1)
    # Last resort: relaunch the app via adb
    subprocess.run([ADB, "shell", "am", "start", "-a", "android.intent.action.VIEW",
                    "-d", "exp://127.0.0.1:8081"], capture_output=True)
    time.sleep(8)
    vis = _find_bottom_nav(s.driver, "C\u00e1 nh\u00e2n")
    if vis:
        vis[0].click()
        time.sleep(2)
        if _on_personal(s.driver):
            return
    raise RuntimeError("Cannot navigate to Personal tab")


def ensure_guest(s):
    """Make sure we are on the Personal tab as a guest."""
    go_personal(s)
    for _ in range(3):
        btns = s.driver.find_elements(AppiumBy.ACCESSIBILITY_ID, "\u0110\u0103ng xu\u1ea5t")
        vis = [b for b in btns if b.is_displayed()]
        if vis:
            vis[0].click()
            time.sleep(2)
            break
        if GUEST_MARKER in s.driver.page_source:
            break
        time.sleep(1)


def auth_chat_cases(s, adb=ADB):
    ts = datetime.now(timezone(timedelta(hours=7))).strftime("%H%M%S")
    user1 = f"qa_{ts}"
    pw = "Qa_test_88"
    pw_bad = "wrong_pass_1"

    def add(cid, title, steps, expected, fn, trace, limits="UI assertions only"):
        s.tasks.append({"id": cid, "ac": trace, "case": cid, "trace": trace,
                        "title": title,
                        "given": "AI Travel with real API (AUTH_STORAGE=memory, Gemini free) on API 37",
                        "steps": steps, "expected": expected, "limits": limits, "function": fn})

    # ---- AUTH ----

    def auth01():
        ensure_guest(s)
        s.tap("Tạo tài khoản")
        time.sleep(1)
        fill(s.driver, "Tên tài khoản", "ab", s.observations)
        fill(s.driver, "Mật khẩu", pw, s.observations)
        fill(s.driver, "Nhập lại mật khẩu", "different_1", s.observations)
        s.tap("Tạo tài khoản")
        time.sleep(1.5)
        source = s.source()
        ok_user = "3\u201332" in source
        ok_confirm = "kh\u1edbp" in source
        s.observations.append({"usernameErr": ok_user, "confirmErr": ok_confirm})
        if not ok_user:
            raise AssertionError("Username length error not visible")
        if not ok_confirm:
            raise AssertionError("Confirm mismatch error not visible")

    add("AUTH-01", "Validation rejects short username and mismatched confirm",
        ["Register screen", "2-char username, valid pw, wrong confirm", "Submit"],
        "Vietnamese errors; stays on form",
        auth01, "AC-112", "Client validation; cannot prove zero API call")

    def auth02():
        ensure_guest(s)
        s.tap("T\u1ea1o t\u00e0i kho\u1ea3n")
        time.sleep(1)
        fill(s.driver, "Tên tài khoản", user1, s.observations)
        fill(s.driver, "Mật khẩu", pw, s.observations)
        fill(s.driver, "Nhập lại mật khẩu", pw, s.observations)
        s.tap("T\u1ea1o t\u00e0i kho\u1ea3n")
        wait_greeting(s.driver, user1)

    add("AUTH-02", "Register valid credentials shows greeting",
        ["Fill valid credentials", "Submit"],
        f"Personal shows 'Xin chào, {user1}'",
        auth02, "AC-112")

    def auth03():
        go_personal(s)
        btns = s.driver.find_elements(AppiumBy.ACCESSIBILITY_ID, "\u0110\u0103ng xu\u1ea5t")
        vis = [b for b in btns if b.is_displayed()]
        if vis:
            vis[0].click()
            time.sleep(2)
        s.wait_label("T\u1ea1o t\u00e0i kho\u1ea3n")
        s.tap("T\u1ea1o t\u00e0i kho\u1ea3n")
        time.sleep(1)
        fill(s.driver, "Tên tài khoản", user1, s.observations)
        fill(s.driver, "Mật khẩu", pw, s.observations)
        fill(s.driver, "Nhập lại mật khẩu", pw, s.observations)
        s.tap("Tạo tài khoản")
        time.sleep(3)
        source = s.source()
        has_dup = "\u0111\u00e3 c\u00f3" in source.lower() or "taken" in source.lower()
        s.observations.append({"duplicateError": has_dup, "screen": source[:2000]})
        if not has_dup:
            raise AssertionError("Duplicate username error not shown")

    add("AUTH-03", "Re-register same username shows duplicate error",
        ["Logout", "Register same username"],
        "Duplicate error; cannot create again",
        auth03, "AC-112")

    def auth04():
        ensure_guest(s)
        s.tap("\u0110\u0103ng nh\u1eadp")
        time.sleep(1)
        fill(s.driver, "Tên tài khoản", user1, s.observations)
        fill(s.driver, "Mật khẩu", pw_bad, s.observations)
        s.tap("\u0110\u0103ng nh\u1eadp")
        time.sleep(3)
        find_field(s.driver, "Tên tài khoản")
        fill(s.driver, "Mật khẩu", pw, s.observations)
        s.tap("\u0110\u0103ng nh\u1eadp")
        wait_greeting(s.driver, user1)

    add("AUTH-04", "Login wrong then correct password",
        ["Switch to login", "Wrong pw -> error", "Correct pw -> greeting"],
        "Wrong stays on form; correct shows greeting",
        auth04, "AC-113")

    def _wait_auth_settled(timeout=15):
        """Wait until auth restoring spinner disappears."""
        for _ in range(timeout):
            src = s.driver.page_source
            if "\u0110ang ki\u1ec3m tra" not in src:
                return
            time.sleep(1)

    def auth05():
        go_personal(s)
        s.driver.press_keycode(3)
        time.sleep(3)
        s.driver.activate_app("host.exp.exponent")
        time.sleep(5)
        go_personal(s)
        _wait_auth_settled()
        source = s.source()
        still = f"Xin ch\u00e0o, {user1}" in source
        s.observations.append({"stillLogged": still})
        if not still:
            raise AssertionError("Session lost after app reload")
        s.tap("\u0110\u0103ng xu\u1ea5t")
        time.sleep(2)
        s.driver.press_keycode(3)
        time.sleep(3)
        s.driver.activate_app("host.exp.exponent")
        time.sleep(5)
        go_personal(s)
        _wait_auth_settled()
        source2 = s.source()
        guest = GUEST_MARKER in source2 and f"Xin ch\u00e0o, {user1}" not in source2
        s.observations.append({"guestAfterLogout": guest})
        if not guest:
            raise AssertionError("Not guest after logout and reload")

    add("AUTH-05", "Session survives reload; logout clears it",
        ["Reload -> still logged", "Logout + reload -> guest"],
        "Persistent session; cleared after logout",
        auth05, "AC-114")

    def auth06():
        go_personal(s)
        s.tap("Chuy\u1ebfn \u0111i")
        time.sleep(2)
        before = s.source().count("M\u1edf l\u1ecbch tr\u00ecnh")
        s.observations.append({"savedBefore": before})
        s.tap("C\u00e1 nh\u00e2n")
        time.sleep(1)
        s.tap("\u0110\u0103ng nh\u1eadp")
        time.sleep(1)
        fill(s.driver, "Tên tài khoản", user1, s.observations)
        fill(s.driver, "Mật khẩu", pw, s.observations)
        s.tap("\u0110\u0103ng nh\u1eadp")
        wait_greeting(s.driver, user1)
        s.tap("Chuy\u1ebfn \u0111i")
        time.sleep(2)
        after = s.source().count("M\u1edf l\u1ecbch tr\u00ecnh")
        s.observations.append({"savedAfter": after})
        if before != after:
            raise AssertionError(f"Saved count changed: {before} -> {after}")

    add("AUTH-06", "Saved itineraries unchanged by login",
        ["Count saved as guest", "Login", "Count again"],
        "Same count",
        auth06, "AC-112", "UI count only; storage writes not observed")

    # ---- CHAT ----

    def chat01():
        go_personal(s)
        time.sleep(1)
        if s.driver.find_elements(AppiumBy.ACCESSIBILITY_ID, "\u0110\u0103ng xu\u1ea5t"):
            s.tap("\u0110\u0103ng xu\u1ea5t")
            time.sleep(1)
        s.tap("Tr\u1ee3 l\u00fd du l\u1ecbch")
        s.wait_label("\u0110\u0103ng nh\u1eadp ho\u1eb7c t\u1ea1o t\u00e0i kho\u1ea3n", timeout=10)
        fields = s.driver.find_elements(AppiumBy.XPATH,
            '//*[starts-with(@content-desc, "C\u00e2u h\u1ecfi c\u1ee7a b\u1ea1n")]')
        vis = [e for e in fields if e.is_displayed()]
        s.observations.append({"loginPrompt": True, "chatInput": len(vis) > 0})
        if vis:
            raise AssertionError("Chat input visible for guest")

    add("CHAT-01", "Guest sees login prompt, no chat",
        ["Ensure guest", "Open assistant"],
        "Login prompt; no composer",
        chat01, "AC-120")

    def chat02():
        ensure_guest(s)
        s.tap("Tr\u1ee3 l\u00fd du l\u1ecbch")
        time.sleep(1)
        s.tap("\u0110\u0103ng nh\u1eadp ho\u1eb7c t\u1ea1o t\u00e0i kho\u1ea3n")
        time.sleep(1)
        fill(s.driver, "Tên tài khoản", user1, s.observations)
        fill(s.driver, "Mật khẩu", pw, s.observations)
        s.tap("\u0110\u0103ng nh\u1eadp")
        wait_greeting(s.driver, user1)
        s.tap("Kh\u00e1m ph\u00e1")
        time.sleep(3)
        # "Khám phá địa phương" is a category chip, so open a named destination card.
        clear = _find_bottom_nav(s.driver, "X\u00f3a b\u1ed9 l\u1ecdc")
        if clear:
            clear[0].click()
            time.sleep(1)
        poi_label = "Kh\u00e1m ph\u00e1 Ph\u1ed1 c\u1ed5 H\u1ed9i An"
        s.observations.append({"tappedCard": poi_label})
        s.tap(poi_label)
        time.sleep(3)
        for _ in range(6):
            btns = s.driver.find_elements(AppiumBy.ACCESSIBILITY_ID,
                "H\u1ecfi tr\u1ee3 l\u00fd v\u1ec1 \u0111i\u1ec3m n\u00e0y")
            vis = [b for b in btns if b.is_displayed()]
            if vis:
                break
            s.scroll("down")
        if not vis:
            raise RuntimeError("Assistant button not found on detail")
        vis[0].click()
        time.sleep(1)
        find_field(s.driver, "C\u00e2u h\u1ecfi c\u1ee7a b\u1ea1n")
        fill(s.driver, "C\u00e2u h\u1ecfi c\u1ee7a b\u1ea1n",
             "Gi\u1edd m\u1edf c\u1eeda v\u00e0 gi\u00e1 v\u00e9 bao nhi\u00eau?", s.observations)
        s.tap("G\u1eedi c\u00e2u h\u1ecfi")
        answer = wait_response(s.driver)
        source = s.source()
        s.observations.append({
            "aiResponse": answer,
            "aiDisclaimer": "C\u00e2u tr\u1ea3 l\u1eddi do AI t\u1ea1o" in source,
        })

    add("CHAT-02", "POI assistant: hours and price",
        ["Login", "Khám phá -> detail -> Hỏi trợ lý", "Ask hours/price"],
        "Vietnamese AI response with disclaimer",
        chat02, "AC-120", "AI content assessed manually from recorded text")

    def chat03():
        go_personal(s)
        time.sleep(1)
        s.tap("Tr\u1ee3 l\u00fd du l\u1ecbch")
        time.sleep(1)
        find_field(s.driver, "C\u00e2u h\u1ecfi c\u1ee7a b\u1ea1n")
        fill(s.driver, "C\u00e2u h\u1ecfi c\u1ee7a b\u1ea1n",
             "Th\u1eddi ti\u1ebft H\u00e0 N\u1ed9i h\u00f4m nay th\u1ebf n\u00e0o?", s.observations)
        s.tap("G\u1eedi c\u00e2u h\u1ecfi")
        answer = wait_response(s.driver)
        s.observations.append({"offScopeResponse": answer})

    add("CHAT-03", "Off-scope question -> refusal or redirect",
        ["General assistant", "Ask Hanoi weather"],
        "AI refuses or redirects to catalog",
        chat03, "AC-120", "AI content assessed manually; wording varies")

    def chat04():
        go_personal(s)
        time.sleep(1)
        s.tap("Tr\u1ee3 l\u00fd du l\u1ecbch")
        time.sleep(1)
        find_field(s.driver, "C\u00e2u h\u1ecfi c\u1ee7a b\u1ea1n")
        subprocess.run([adb, "reverse", "--remove", "tcp:3000"], check=True)
        time.sleep(0.5)
        fill(s.driver, "C\u00e2u h\u1ecfi c\u1ee7a b\u1ea1n",
             "Ch\u00f9a Linh \u1ee8ng m\u1edf l\u00fac m\u1ea5y gi\u1edd?", s.observations)
        s.tap("G\u1eedi c\u00e2u h\u1ecfi")
        for _ in range(20):
            if "Th\u1eed l\u1ea1i" in s.source():
                break
            time.sleep(1)
        has_retry = "Th\u1eed l\u1ea1i" in s.source()
        s.observations.append({"errorRetry": has_retry})
        subprocess.run([adb, "reverse", "tcp:3000", "tcp:3000"], check=True)
        time.sleep(1)
        if not has_retry:
            raise AssertionError("Error with retry not shown")
        s.tap("Th\u1eed l\u1ea1i")
        answer = wait_response(s.driver)
        s.observations.append({"retryResponse": answer})

    add("CHAT-04", "Network error then retry succeeds",
        ["Remove adb reverse 3000", "Send -> error", "Restore", "Retry -> response"],
        "Error with retry; after restore retry works",
        chat04, "AC-120", "Network via adb reverse toggle")


def verify_auth_project(driver):
    """Identity guard: confirm AI Travel is the foreground project (works with real API catalog)."""
    for _ in range(8):
        source = driver.page_source
        if "FOOTBALL" in source or driver.current_package != "host.exp.exponent":
            raise RuntimeError("Wrong foreground project")
        markers = ["AI Planner", "Trang ch\u1ee7", "C\u00e1 nh\u00e2n", "Kh\u00e1m ph\u00e1"]
        if any(m in source for m in markers) and ("AI Travel" in source or "AI TRAVEL" in source):
            return
        size = driver.get_window_size()
        driver.execute_script("mobile: scrollGesture", {
            "left": int(size["width"] * .08), "top": int(size["height"] * .18),
            "width": int(size["width"] * .84), "height": int(size["height"] * .53),
            "direction": "up", "percent": .8,
        })
    raise RuntimeError("AI Travel identity guard failed")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--evidence", required=True)
    parser.add_argument("--run-name", required=True)
    parser.add_argument("--serial", default="emulator-5554")
    args = parser.parse_args()
    driver = webdriver.Remote("http://127.0.0.1:4723", options=options(args.serial))
    try:
        verify_auth_project(driver)
        suite = Suite(driver, args.evidence, args.run_name)
        auth_chat_cases(suite)
        suite.run()
    finally:
        driver.quit()
