import {persistTripSnapshot} from '../services/storage/persistTripSnapshot';
import { createInitialState, itineraryReducer } from '../features/itinerary/itineraryReducer';
import type {
  ItineraryReducerState,
  ItineraryReducerAction,
} from '../features/itinerary/itineraryReducer';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useRouter } from 'expo-router';
import type { Itinerary, LocalRecord, TripInput, Draft, MockCheck } from '../contracts/types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createTripPresentationStorage, type ArchivedTripPresentation } from '../services/storage/tripPresentationCore';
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
import { createTest50Itinerary as createMockItinerary } from '../mocks/test50Planner';
import type { SavedItineraryScreenStatus } from '../features/saved-itinerary/SavedItineraryScreen';
import * as Crypto from 'expo-crypto';
import {
  canAccept,
  canonicalJson,
  type ValidationResult,
  type Acknowledgment,
} from '@ai-travel/domain';
import { TravelApi, travelErrorMessage, blockedProposalMessage } from '../services/travelApi';
import { EMPTY_EXPLORE_FILTERS, type ExploreFilterState } from '../features/discovery/exploreModel';
const apiUrl = process.env.EXPO_PUBLIC_PLANNER_TEST50 === 'true' ? '' : process.env.EXPO_PUBLIC_API_URL?.trim() ?? '';
const getApi = () =>
  new TravelApi(apiUrl, (text) =>
    Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, text),
  );
const presentationStorage=createTripPresentationStorage(AsyncStorage,text=>Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256,text));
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
  const router = useRouter();
  const isLive = !!apiUrl;
  const [proposal, setProposal] = useState<{
    itinerary: Itinerary;
    validation: ValidationResult;
  } | null>(null);
  const [proposalAck, setProposalAck] = useState<Acknowledgment | null>(null);
  const network = useRef<AbortController | null>(null);
  const [values, setValues] = useState<TripInputFormValues>(empty);
  const [canonical, setCanonical] = useState<number | undefined>();
  const [attempt, setAttempt] = useState<MockGenerationAttempt | null>(null);
  const [itineraryState, setItineraryState] = useState<ItineraryReducerState | null>(null);
  const itinerary = itineraryState?.currentItinerary ?? null;
  const receipt = itineraryState?.serverReceipt;
  const [archivedPresentation,setArchivedPresentation]=useState<ArchivedTripPresentation|null>(null);
  const [exploreFilters, setExploreFilters] = useState<ExploreFilterState>(EMPTY_EXPLORE_FILTERS);
  function dispatchItinerary(action: ItineraryReducerAction) {
    setItineraryState((current) => {
      if (!current) return current;
      if (isLive && action.type === 'CONFIRM_BATCH') {
        const check = current.checkResult;
        if (
          !check?.serverValidation ||
          check.serverValidation.baseItineraryId !== current.currentItinerary.id
        )
          return current;
      }
      return itineraryReducer(current, action);
    });
  }
  const [records, setRecords] = useState<LocalRecord[]>([]);
  const [readStatus, setReadStatus] = useState<SavedItineraryScreenStatus>('loading');
  const [unreadableSavedCount, setUnreadableSavedCount] = useState(0);
  const [savedOrigins, setSavedOrigins] = useState<Record<string, ArchivedTripPresentation['origin']>>({});
  const [saving, setSaving] = useState(false);
  const [openedFromStorage, setOpenedFromStorage] = useState(false);
  useEffect(()=>{
    let active=true;setArchivedPresentation(null);
    if(openedFromStorage&&itinerary)void presentationStorage.read(itinerary).then(value=>{if(active)setArchivedPresentation(value);});
    return ()=>{active=false;};
  },[itinerary,openedFromStorage]);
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
      network.current?.abort();
    },
    [],
  );
  function run(next: MockGenerationAttempt) {
    if (isLive) {
      void runLive(next);
      return;
    }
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
  async function runLive(next: MockGenerationAttempt) {
    network.current?.abort();
    const controller = new AbortController();
    network.current = controller;
    activeRequest.current = next.requestId;
    setAttempt(next);
    setProposal(null);
    setProposalAck(null);
    try {
      const result = await getApi().propose(next.requestId, next.input, controller.signal);
      if (controller.signal.aborted || activeRequest.current !== next.requestId) return;
      if (result.outcome !== 'proposal') {
        const message =
          result.outcome === 'refusal'
            ? result.reason
              : blockedProposalMessage(result.validation);
        if (result.outcome === 'blocked' && result.validation.status === 'unknown') {
          const pending = markMockGenerationUnknown(next, next.requestId);
          setAttempt({ ...pending, generation: { ...pending.generation, error: message } });
        } else setAttempt(failMockGeneration(next, next.requestId, message));
        return;
      }
      setProposal({ itinerary: result.itinerary, validation: result.validation });
      setAttempt(null);
      router.replace('/timeline');
    } catch (e) {
      if (!controller.signal.aborted && activeRequest.current === next.requestId)
        setAttempt(failMockGeneration(next, next.requestId, travelErrorMessage(e)));
    }
  }
  function acknowledgeProposal() {
    if (proposal?.validation.status === 'soft-warning') setProposalAck({ ...proposal.validation });
  }
  async function acceptProposal(saveNow = false) {
    const pending = proposal;
    const pendingRequest = activeRequest.current;
    if (!pending || draftActive || !canAccept(pending.validation, pending.validation, proposalAck))
      return;
    if ((await getApi().hash(pending.itinerary)) !== pending.validation.snapshotHash) return;
    if (!pendingRequest || activeRequest.current !== pendingRequest) return;
    setProposal(null);
    setProposalAck(null);
    showTimeline(pending.itinerary, false, { validation: pending.validation, ack: proposalAck });
    if (
      saveNow &&
      (await save(pending.itinerary, { validation: pending.validation, ack: proposalAck }))
    )
      router.replace('/saved-trips');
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
    network.current?.abort();
    setProposal(null);
    setProposalAck(null);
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
  async function checkLiveDraft(draft: Draft): Promise<MockCheck> {
    if (!itinerary) throw new Error('NO_CURRENT_ITINERARY');
    const api = getApi();
    const version = receipt ? receipt.validation.datasetVersion : await api.datasetVersion();
    const snapshot = JSON.parse(
      JSON.stringify({ ...itinerary, days: draft.proposedDays }),
    ) as Itinerary;
    const validation = await api.check(requestId(), snapshot, {
      targetKind: 'draft',
      targetId: draft.id,
      revision: draft.revision,
      datasetVersion: version,
      baseItineraryId: itinerary.id,
    });
    return {
      draftId: draft.id,
      draftRevision: draft.revision,
      serverValidation: validation,
      checkedDaysJson: canonicalJson(snapshot.days),
      status:
        validation.status === 'hard'
          ? 'conflict'
          : validation.status === 'soft-warning'
            ? 'ready'
            : validation.status,
      conflicts: validation.conflicts.map((c) => ({
        ...c,
        severity: c.severity === 'soft' ? 'soft' : 'hard',
        message:
          c.code === 'BUDGET_EXCEEDED'
            ? 'Dự toán cao hơn ngân sách.'
            : c.code === 'OUTSIDE_OPENING_HOURS'
              ? 'Thời gian hoạt động nằm ngoài giờ mở cửa.'
              : c.code === 'TIME_OVERLAP'
                ? 'Các hoạt động bị chồng thời gian.'
                : c.code === 'FOREIGN_POI_ID'
                  ? 'Địa điểm thay thế không thuộc danh mục hợp lệ.'
                  : c.code === 'DURATION_SHORT' || c.code === 'INSUFFICIENT_DURATION'
                    ? 'Thời lượng tham quan ngắn hơn dữ liệu yêu cầu.'
                    : c.code === 'TRAVEL_BUFFER_TOO_SHORT'
                      ? 'Thời gian di chuyển và dự phòng 10 phút tới chặng tiếp theo chưa đủ.'
                      : 'Cần kiểm tra lại dữ liệu hoặc thời gian của hoạt động.',
      })),
      consequences: [
        ...validation.requiredChecks.map((c) =>
          c.status === 'unknown'
            ? 'Một kiểm tra bắt buộc chưa đủ dữ liệu. Không thể xác nhận.'
            : 'Một kiểm tra bắt buộc gặp lỗi. Hãy thử lại.',
        ),
        'Kết quả dựa trên phiên bản dữ liệu được phát hành; thời gian di chuyển thực tế chưa được xác minh đầy đủ.',
      ],
    };
  }
  function showTimeline(
    value: Itinerary,
    fromStorage = false,
    acceptedReceipt?: ItineraryReducerState['serverReceipt'],
  ) {
    setOpenedFromStorage(fromStorage);
    activeRequest.current = null;
    setItineraryState({
      ...createInitialState(value),
      ...(acceptedReceipt ? { serverReceipt: acceptedReceipt } : {}),
    });
    setAttempt(null);
    setFeedback(null);
    router.replace('/timeline');
  }
  async function manageSaved(record: LocalRecord, change: Parameters<typeof tripStorage.manage>[1]) {
    if (saveLock.current) throw new Error('BUSY');
    saveLock.current = true;
    try {
      const next = await tripStorage.manage(record, change, itinerary?.id);
      setRecords(next);
      setFeedback(null);
      if (change.kind === 'delete') {
        const id = record.itinerary.id;
        setSavedOrigins((old) => {
          const updated = { ...old };
          delete updated[id];
          return updated;
        });
        try {
          const prefix = '@ai_travel_trip_presentation_v1/' + encodeURIComponent(id);
          const keys = (await AsyncStorage.getAllKeys()).filter((k) => k === prefix || k.startsWith(prefix + '/'));
          if (keys.length) await AsyncStorage.multiRemove(keys);
        } catch {
          return 'Đã xóa chuyến đi nhưng chưa dọn được dữ liệu dự toán trên thiết bị.';
        }
      }
      return change.kind === 'rename' ? 'Đã đổi tên chuyến đi.' : 'Đã xóa chuyến đi.';
    } finally {
      saveLock.current = false;
    }
  }

  async function loadSaved() {
    setReadStatus('loading');
    try {
      const result = await tripStorage.listRecoverable();
      const entries = await Promise.all(
        result.records.map(async (r) => {
          const archived = await presentationStorage.read(r.itinerary);
          return archived ? ([r.itinerary.id, archived.origin] as const) : null;
        }),
      );
      const origins: Record<string, ArchivedTripPresentation['origin']> = {};
      for (const item of entries) if (item) origins[item[0]] = item[1];
      setRecords(result.records);
      setUnreadableSavedCount(result.unreadableCount);
      setSavedOrigins(origins);
      setReadStatus('ready');
    } catch (e) {
      setRecords([]);
      setUnreadableSavedCount(0);
      setSavedOrigins({});
      setReadStatus(
        e instanceof Error && e.message.includes('schemaVersion=')
          ? 'unsupported-version'
          : 'read-error',
      );
    }
  }
  async function save(value: Itinerary, acceptedReceipt = receipt) {
    if (saveLock.current) return false;
    saveLock.current = true;
    setSaving(true);
    setFeedback(null);
    try {
      const snapshot: Itinerary = JSON.parse(JSON.stringify(value));
      if(draftActive){setFeedback({kind:'error',message:'Hãy xác nhận hoặc hủy bản nháp trước khi lưu lịch hiện tại.'});return false;}
      if (isLive && acceptedReceipt) {
        if (
          draftActive ||
          !canAccept(acceptedReceipt.validation, acceptedReceipt.validation, acceptedReceipt.ack) ||
          (await getApi().hash(snapshot)) !== acceptedReceipt.validation.snapshotHash
        ) {
          setFeedback({
            kind: 'error',
            message:
              'Lịch trình hoặc kết quả kiểm tra đã thay đổi. Hãy kiểm tra lại trước khi lưu.',
          });
          return false;
        }
      } else if (isLive && !openedFromStorage) return false;
      await persistTripSnapshot(snapshot,acceptedReceipt?.validation,tripStorage,presentationStorage);
      setFeedback({ kind: 'success', message: 'Đã lưu lịch trình trên thiết bị.' });
      return true;
    } catch (e) {
      const incompatible = e instanceof Error && e.message.includes('schemaVersion=');
      setFeedback({
        kind: 'error',
        message: incompatible
          ? 'Không thể lưu: dữ liệu cũ không tương thích được giữ nguyên, chưa bị xóa hay ghi đè.'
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
    isLive,
    proposal,
    proposalAck,
    acknowledgeProposal,
    acceptProposal,
    checkLiveDraft,
    currentValidation: receipt?.validation,
    archivedPresentation,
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
    unreadableSavedCount,
    savedOrigins,
    manageSaved,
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
    exploreFilters,
    setExploreFilters,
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
