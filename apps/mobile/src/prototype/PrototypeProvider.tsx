import { createInitialState, itineraryReducer } from '../features/itinerary/itineraryReducer';
import type {
  ItineraryReducerState,
  ItineraryReducerAction,
} from '../features/itinerary/itineraryReducer';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { router } from 'expo-router';
import type { Itinerary, LocalRecord, TripInput } from '../contracts/types';
import { tripStorage } from '../services/storage/tripStorage';
import type {
  TripInputFormValues,
  BudgetBasisSelection,
} from '../features/trip-input/validateTripInput';
import {
  startMockGeneration,
  succeedMockGeneration,
  failMockGeneration,
  markMockGenerationUnknown,
} from '../features/generation/mockGenerationState';
import type { MockGenerationAttempt } from '../features/generation/mockGenerationState';
import { createMockItinerary } from '../mocks/fixtures';
import type { SavedItineraryScreenStatus } from '../features/saved-itinerary/SavedItineraryScreen';
const empty: TripInputFormValues = {
  region: '',
  startDate: '',
  numberOfDays: '',
  travelerCount: '',
  budgetAmount: '',
  budgetBasis: '',
};
export function destinationToday() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}
export function requestId() {
  return `request-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
function usePrototypeState() {
  const [values, setValues] = useState<TripInputFormValues>(empty);
  const [canonical, setCanonical] = useState<number | undefined>();
  const [attempt, setAttempt] = useState<MockGenerationAttempt | null>(null);
  const [itineraryState, setItineraryState] = useState<ItineraryReducerState | null>(null);
  const itinerary = itineraryState?.currentItinerary ?? null;
  function dispatchItinerary(action: ItineraryReducerAction) {
    setItineraryState((current) => (current ? itineraryReducer(current, action) : current));
  }
  const [records, setRecords] = useState<LocalRecord[]>([]);
  const [readStatus, setReadStatus] = useState<SavedItineraryScreenStatus>('loading');
  const [saving, setSaving] = useState(false);
  const [openedFromStorage, setOpenedFromStorage] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'error'; message: string } | null>(
    null,
  );
  const [scenario, setScenario] = useState<'success' | 'error' | 'unknown'>('success');
  const draftActive = !!itineraryState?.draft;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeRequest = useRef<string | null>(null);
  const outcome = useRef(scenario);
  outcome.current = scenario;
  const saveLock = useRef(false);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
      activeRequest.current = null;
    },
    [],
  );
  function run(next: MockGenerationAttempt) {
    activeRequest.current = next.requestId;
    setAttempt(next);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      if (activeRequest.current !== next.requestId) return;
      setAttempt((current) => {
        if (!current || current.requestId !== next.requestId) return current;
        return outcome.current === 'error'
          ? failMockGeneration(current, next.requestId, 'Lỗi mô phỏng')
          : outcome.current === 'unknown'
            ? markMockGenerationUnknown(current, next.requestId)
            : succeedMockGeneration(
                current,
                next.requestId,
                createMockItinerary(next.input, `trip-${next.requestId}`),
              );
      });
    }, 700);
  }
  function generate(input: TripInput) {
    setFeedback(null);
    run(
      startMockGeneration(
        requestId(),
        scenario === 'error' ? 'FX-02' : scenario === 'unknown' ? 'FX-03' : 'FX-01',
        input,
      ),
    );
  }
  function backToForm(input: TripInput) {
    activeRequest.current = null;
    if (timer.current) clearTimeout(timer.current);
    setValues({
      region: input.region,
      startDate: input.startDate,
      numberOfDays: String(input.numberOfDays),
      travelerCount: String(input.travelerCount),
      budgetAmount: input.budget.rawAmount,
      budgetBasis: input.budget.basis,
      optionalPreferences: input.optionalPreferences?.join(', '),
      transport: input.transport,
    });
    setCanonical(input.budget.groupTotalVnd);
    setAttempt(null);
  }
  function showTimeline(value: Itinerary, fromStorage = false) {
    setOpenedFromStorage(fromStorage);
    activeRequest.current = null;
    setItineraryState(createInitialState(value));
    setAttempt(null);
    setFeedback(null);
    router.replace('/timeline');
  }
  async function loadSaved() {
    setReadStatus('loading');
    try {
      setRecords(await tripStorage.list());
      setReadStatus('ready');
    } catch (e) {
      setReadStatus(
        e instanceof Error && e.message.includes('schemaVersion=')
          ? 'unsupported-version'
          : 'read-error',
      );
    }
  }
   async function save(value: Itinerary) {
    if (saveLock.current) return false;
    saveLock.current = true;
    setSaving(true);
    setFeedback(null);
    try {
      await tripStorage.save(value);
      setFeedback({ kind: 'success', message: 'Đã lưu lịch trình trên thiết bị.' });
      return true;
    } catch (e) {
      const incompatible = e instanceof Error && e.message.includes('schemaVersion=');
      setFeedback({
        kind: 'error',
        message: incompatible
          ? 'Không thể lưu: thiết bị đang có dữ liệu cũ không tương thích. Dữ liệu cũ được giữ nguyên, chưa bị xóa hay ghi đè.'
          : 'Lưu chưa thành công. Dữ liệu hiện tại được giữ nguyên; hãy thử lại.',
      });
      return false;
    } finally {
      saveLock.current = false;
      setSaving(false);
    }
  }
  function basis(selection: BudgetBasisSelection) {
    setCanonical(selection.groupTotalVnd);
  }
  return {
    values,
    setValues,
    canonical,
    setCanonical,
    attempt,
    generate,
    run,
    backToForm,
    itinerary,
    showTimeline,
    records,
    readStatus,
    loadSaved,
    save,
    saving,
    openedFromStorage,
    feedback,
    scenario,
    setScenario,
    basis,
    draftActive,
    itineraryState,
    dispatchItinerary,
  };
}
type State = ReturnType<typeof usePrototypeState>;
const Context = createContext<State | null>(null);
export function PrototypeProvider({ children }: { children: ReactNode }) {
  const state = usePrototypeState();
  return <Context.Provider value={state}>{children}</Context.Provider>;
}
export function usePrototype() {
  const value = useContext(Context);
  if (!value) throw new Error('PrototypeProvider missing');
  return value;
}
