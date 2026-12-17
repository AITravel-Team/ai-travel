"""Red-green check of the TC-W4-071 discard assertion (old page-wide vs new activity-1 start) on saved XML."""
import json
import sys
from xml.etree import ElementTree as ET

sys.stdout.reconfigure(encoding="utf-8")
NAME, CONFIRMED, DISCARDED = "QA API37 - Bien buoi sang", "09:15", "12:00"


def texts(xml):
    root = ET.fromstring(xml)
    return [n.get("text") for n in root.iter() if n.tag == "android.widget.TextView" and n.get("text")]


def old_assertion(xml):  # flow_suite before W4-20261216-001: page-wide "12:00" search
    t = texts(xml)
    return NAME in t and CONFIRMED in t and not any(DISCARDED in x for x in t)


def new_assertion(xml):  # flow_suite at 955f1ba: start rendered directly before activity 1 name
    t = texts(xml)
    i = t.index(NAME)
    return NAME in t and CONFIRMED in t and i > 0 and t[i - 1] == CONFIRMED


real = open(sys.argv[1], encoding="utf-8").read()
t = texts(real)
i = t.index(NAME)
assert t[i - 1] == CONFIRMED, "fixture precondition: saved run shows 09:15 before activity 1"
# Simulated defect: the discarded 12:00 start survives on the Timeline for activity 1.
marker = f'text="{CONFIRMED}"'
first = real.index(marker)
defect = real[:first] + f'text="{DISCARDED}"' + real[first + len(marker):]

rows = []
for label, xml, expected in [("real-after-discard (run 004)", real, True), ("simulated-defect", defect, False)]:
    rows.append({"input": label, "expectedPass": expected,
                 "oldAssertion": old_assertion(xml), "newAssertion": new_assertion(xml),
                 "activity1Start": (lambda tt: tt[tt.index(NAME) - 1])(texts(xml))})
for r in rows:
    print(json.dumps(r, ensure_ascii=False))
ok = rows[0]["newAssertion"] is True and rows[1]["newAssertion"] is False and rows[0]["oldAssertion"] is False
print(json.dumps({"redGreen": "PASS" if ok else "FAIL"}))
sys.exit(0 if ok else 1)
