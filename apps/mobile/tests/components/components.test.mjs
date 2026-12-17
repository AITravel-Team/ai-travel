import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadComponent, renderComponent, React } from './renderHost.mjs';
const ui = 'src/components/ui/';
const { ActionButton } = loadComponent(`${ui}ActionButton.tsx`);
const { TextField } = loadComponent(`${ui}TextField.tsx`);
const { ChoiceControl } = loadComponent(`${ui}ChoiceControl.tsx`);
const { BottomNavigationView, navigationItems } = loadComponent(`${ui}BottomNavigationView.tsx`);
const { AcknowledgmentRow } = loadComponent(`${ui}AcknowledgmentRow.tsx`);
const { FeedbackBanner } = loadComponent(`${ui}FeedbackBanner.tsx`);
const { ComponentFontProvider } = loadComponent(`${ui}ComponentTypography.tsx`);
const buttons = (result) => result.records.filter((r) => r.host === 'Pressable');

test('ActionButton blocks actual callback when disabled OR busy; busy has a spinner and label', () => {
  for (const props of [{ disabled: true }, { busy: true }, { disabled: true, busy: true }]) {
    let count = 0;
    const result = renderComponent(ActionButton, {
      label: 'Đang tạo lịch…',
      onPress: () => count++,
      ...props,
    });
    const [button] = buttons(result);
    button.onPress();
    button.onPress();
    assert.equal(count, 0);
    assert.equal(button.accessibilityState.disabled, true);
    assert.equal(button.accessibilityState.busy, !!props.busy);
    assert.equal(
      result.records.some((r) => r.host === 'ActivityIndicator'),
      !!props.busy,
    );
    assert.match(result.html, /Đang tạo lịch/);
  }
});
test('ActionButton suppresses reentrant/queued activation without adding timers or permanent locks', async () => {
  let count = 0;
  let handler;
  const result = renderComponent(ActionButton, {
    label: 'Lưu',
    onPress: () => {
      count++;
      handler();
    },
  });
  handler = buttons(result)[0].onPress;
  handler();
  handler();
  assert.equal(count, 1);
  await Promise.resolve();
  handler();
  assert.equal(count, 2);
});
test('ActionButton releases activation guard after a consumer throws', async () => {
  let count = 0;
  const [button] = buttons(
    renderComponent(ActionButton, {
      label: 'Lưu',
      onPress: () => {
        count++;
        throw Error('consumer');
      },
    }),
  );
  assert.throws(() => button.onPress(), /consumer/);
  await Promise.resolve();
  assert.throws(() => button.onPress(), /consumer/);
  assert.equal(count, 2);
});
test('all existing button variants keep DS3 colors and minimum targets without adding accent variant', () => {
  for (const variant of ['primary', 'secondary', 'outline', 'danger']) {
    const [button] = buttons(
      renderComponent(ActionButton, { label: 'Tiếp tục', variant, onPress: () => {} }),
    );
    assert.ok(button.style.minHeight >= 48);
    assert.ok(button.style.minWidth >= 48);
    if (variant === 'secondary') {
      assert.equal(button.style.backgroundColor, '#FFFFFF');
      assert.equal(button.style.borderWidth, 1);
    }
  }
});
test('controlled TextField passes original text unchanged; error takes precedence over helper', () => {
  let value;
  const result = renderComponent(TextField, {
    label: 'Giờ',
    value: '09:00',
    onChangeText: (v) => (value = v),
    errorText: 'Nhập HH:mm',
    helperText: 'Gợi ý',
    required: true,
  });
  const input = result.records.find((r) => r.host === 'TextInput');
  input.onChangeText(' 09:00 ');
  assert.equal(value, ' 09:00 ');
  assert.equal(input.value, '09:00');
  assert.equal(input['aria-invalid'], true);
  assert.equal(input['aria-required'], true);
  assert.match(result.html, /Nhập HH:mm/);
  assert.doesNotMatch(result.html, /Gợi ý/);
});
test('disabled and readOnly TextField do not call onChangeText and expose disabled semantics', () => {
  for (const flags of [{ editable: false }, { readOnly: true }]) {
    let count = 0;
    const r = renderComponent(TextField, {
      label: 'Ngân sách',
      value: '100',
      onChangeText: () => count++,
      ...flags,
    });
    const input = r.records.find((r) => r.host === 'TextInput');
    input.onChangeText('200');
    assert.equal(count, 0);
    assert.equal(input.accessibilityState.disabled, true);
  }
});
test('ChoiceControl is controlled and reports changes only for enabled different choices', () => {
  let selected = 'group';
  const props = {
    label: 'Ngân sách',
    options: [
      { label: 'Cả nhóm', value: 'group' },
      { label: 'Theo người', value: 'person' },
    ],
    selectedValue: selected,
    onSelect: (v) => (selected = v),
  };
  const r = renderComponent(ChoiceControl, props);
  const controls = buttons(r);
  controls[0].onPress();
  assert.equal(selected, 'group');
  controls[1].onPress();
  assert.equal(selected, 'person');
  assert.equal(controls[0].accessibilityState.checked, true);
  const disabled = buttons(renderComponent(ChoiceControl, { ...props, disabled: true }));
  disabled[1].onPress();
  assert.equal(selected, 'person');
});
test('BottomNavigationView keeps five approved tabs and only invokes consumer callback (no router)', () => {
  const calls = [];
  const r = renderComponent(BottomNavigationView, {
    activeRoute: '/',
    onSelect: (v) => calls.push(v),
  });
  assert.deepEqual(
    navigationItems.map((n) => n.label),
    ['Trang chủ', 'Khám phá', 'AI Planner', 'Chuyến đi', 'Cá nhân'],
  );
  const tabs = buttons(r);
  assert.equal(tabs.length, 5);
  tabs[0].onPress();
  assert.equal(calls.length, 0);
  tabs[1].onPress();
  assert.deepEqual(calls, ['/explore']);
  assert.equal(tabs[0].accessibilityState.selected, true);
  buttons(
    renderComponent(BottomNavigationView, {
      activeRoute: '/',
      disabled: true,
      onSelect: (v) => calls.push(v),
    }),
  )[2].onPress();
  assert.equal(calls.length, 1);
});
test('AcknowledgmentRow remains controlled and does not apply or save anything', () => {
  let next;
  const [row] = buttons(
    renderComponent(AcknowledgmentRow, {
      label: 'Tôi đã xem cảnh báo',
      checked: false,
      onChange: (v) => (next = v),
    }),
  );
  row.onPress();
  assert.equal(next, true);
  assert.equal(row.accessibilityState.checked, false);
  next = undefined;
  buttons(
    renderComponent(AcknowledgmentRow, {
      label: 'Đã xem',
      checked: false,
      disabled: true,
      onChange: (v) => (next = v),
    }),
  )[0].onPress();
  assert.equal(next, undefined);
});
test('unknown and error feedback remain labeled, distinct from success; optional recovery invokes callback', () => {
  let count = 0;
  const unknown = renderComponent(FeedbackBanner, {
    severity: 'unknown',
    message: 'Chưa xác định',
  });
  assert.equal(unknown.records[0].style.borderStyle, 'dashed');
  assert.equal(unknown.records[0].style.backgroundColor, '#F6EFE0');
  assert.ok(unknown.records.some(r=>r.host==='Text'&&r.style.color==='#5A4218'));
  assert.match(unknown.html, /Chưa xác định/);
  const error = renderComponent(FeedbackBanner, {
    severity: 'error',
    message: 'Lỗi đọc',
    actionLabel: 'Thử lại',
    onAction: () => count++,
  });
  assert.match(error.html, /Lỗi đọc/);
  buttons(error)[0].onPress();
  assert.equal(count, 1);
});
test('system font fallback requests no unregistered font; ready provider uses registered static faces', () => {
  const before = renderComponent(ActionButton, { label: 'Đà Nẵng – Hội An', onPress: () => {} });
  assert.equal(before.records.find((r) => r.host === 'Text').style.fontFamily, 'system-ui');
  const fonts = {
    displaySemiBold: 'Outfit600Loaded',
    bodyRegular: 'Jakarta400Loaded',
    bodySemiBold: 'Jakarta600Loaded',
    bodyBold: 'Jakarta700Loaded',
  };
  const after = renderComponent(
    ActionButton,
    { label: 'Đà Nẵng – Hội An', onPress: () => {} },
    (children) => React.createElement(ComponentFontProvider, { fonts }, children),
  );
  const text = after.records.find((r) => r.host === 'Text');
  assert.equal(text.style.fontFamily, fonts.bodySemiBold);
  assert.equal(text.style.fontWeight, '400');
});

test('navigation wrapper preserves focus-flow hiding and timeline route ownership', async () => {
  const { setNavigationEnvironment } = await import('./renderHost.mjs');
  const { BottomNavigation } = loadComponent(`${ui}BottomNavigation.tsx`);
  for (const [path, state] of [
    ['/', { draftActive: true }],
    ['/', { saving: true }],
    ['/trip-input', { attempt: { id: 'pending' } }],
    ['/saved-trips', { readStatus: 'loading' }],
  ]) {
    setNavigationEnvironment(path, state);
    assert.equal(buttons(renderComponent(BottomNavigation)).length, 0);
  }
  const env = setNavigationEnvironment('/timeline', { openedFromStorage: true });
  const tabs = buttons(renderComponent(BottomNavigation));
  assert.equal(tabs[3].accessibilityState.selected, true);
  tabs[1].onPress();
  assert.deepEqual(env.calls, ['/explore']);
});
test('review actions respect existing gate and consumer isConfirming; no acknowledgment bypass added', () => {
  const { ReviewConfirmationActions } = loadComponent(`${ui}ReviewConfirmationPanel.tsx`);
  const draft = {
    id: 'd',
    revision: 1,
    baseItineraryId: 'i',
    pendingChanges: [],
    proposedDays: [],
  };
  let count = 0;
  const props = {
    draft,
    checkResult: null,
    onConfirmBatch: () => count++,
    onReject: () => {},
    onBackToEdit: () => {},
  };
  const [blocked] = buttons(renderComponent(ReviewConfirmationActions, props));
  blocked.onPress();
  assert.equal(count, 0);
  assert.equal(blocked.accessibilityState.disabled, true);
  const checkResult = {
    draftId: 'd',
    draftRevision: 1,
    status: 'ready',
    conflicts: [],
    consequences: [],
  };
  const [busy] = buttons(
    renderComponent(ReviewConfirmationActions, { ...props, checkResult, isConfirming: true }),
  );
  busy.onPress();
  assert.equal(count, 0);
  assert.equal(busy.accessibilityState.busy, true);
});
