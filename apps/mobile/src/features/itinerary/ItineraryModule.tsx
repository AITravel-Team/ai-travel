import { v5 } from '../../theme';
import type { ArchivedTripPresentation } from '../../services/storage/tripPresentationCore';
import type { DiscoveryPoi } from '../discovery/discoveryContent';
import { useEffect, useRef, useState } from 'react';
import { BackHandler, Modal, View, Text, Platform, ScrollView } from 'react-native';
import type { Itinerary, Draft, MockCheck } from '../../contracts/types';
import { semanticTheme as t } from '../../theme';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { itineraryReducer } from './itineraryReducer';
import type { ItineraryReducerState, ItineraryReducerAction } from './itineraryReducer';
import { usePreventRemove } from 'expo-router';
import { validateDraft } from './validation';
import { SC03_TimelineView } from './SC03_TimelineView';
import { SC04_DraftEditingView } from './SC04_DraftEditingView';
import { SC05_ReviewConfirmationView } from './SC05_ReviewConfirmationView';
import { ActionButton } from '../../components/ui/ActionButton';

export interface ItineraryModuleProps {
  archivedPresentation?:ArchivedTripPresentation|null;
  validation?: import('@ai-travel/domain').ValidationResult;
  itinerary: Itinerary;
  saving?: boolean;
  onViewSaved?: () => void;
  saveFeedback?: { kind: 'success' | 'error'; message: string } | null;
  onSaveTrip?: (itinerary: Itinerary) => void;
  onOpenMap?: () => void;
  state: ItineraryReducerState;
  dispatch: (action: ItineraryReducerAction) => void;
  catalog?: readonly DiscoveryPoi[];
  checkDraft?: (draft: Draft, expectedDayCount: number) => MockCheck | Promise<MockCheck>;
}

export function ItineraryModule({
  onSaveTrip,
  onOpenMap,
  state,
  dispatch,
  saving = false,
  onViewSaved,
  saveFeedback,
  checkDraft,
  validation,
  archivedPresentation,
  catalog,
}: ItineraryModuleProps) {
  usePreventRemove(!!state.draft, () => {
    if (stateRef.current.draft) setDiscard(true);
  });

  const type = useComponentTypography();
  const [view, setView] = useState<'SC03' | 'SC04' | 'SC05'>('SC03');
  const [day, setDay] = useState(1);
  const [discard, setDiscard] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const confirmLock = useRef(false);
  const checkEpoch = useRef(0);
  const stateRef = useRef(state);
  stateRef.current = state;
  const runCheck = checkDraft ?? ((d: Draft, expectedDayCount: number) => validateDraft(d, expectedDayCount, catalog));
  useEffect(
    () => () => {
      checkEpoch.current++;
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  // Đồng bộ lại view khi draft đóng hoặc reset từ bên ngoài để tránh màn hình trống
  useEffect(() => {
    confirmLock.current = false;
    if (!state.draft && view !== 'SC03') {
      setView('SC03');
      setDiscard(false);
    }
  }, [state.draft, state.draft?.revision, view]);

  useEffect(() => {
    if (Platform.OS === 'web') return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (state.draft) {
        if (view === 'SC05') {
          dispatch({ type: 'KEEP_EDITING' });
          setView('SC04');
        } else setDiscard(true);
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [state.draft, view, dispatch]);

  function review() {
    const epoch = ++checkEpoch.current;
    const draft = state.draft;
    if (!draft) return;
    setView('SC05');
    dispatch({
      type: 'SET_CHECK_RESULT',
      checkResult: {
        draftId: draft.id,
        draftRevision: draft.revision,
        status: 'checking',
        conflicts: [],
        consequences: [],
      },
    });
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(async () => {
      let result: MockCheck;
      try {
        result = await runCheck(
          draft,
          stateRef.current.currentItinerary.inputSnapshot.numberOfDays,
        );
      } catch {
        result = {
          draftId: draft.id,
          draftRevision: draft.revision,
          status: 'error',
          conflicts: [],
          consequences: ['Chưa thể kiểm tra. Hãy thử lại khi có kết nối.'],
        };
      }
      const current = stateRef.current.draft;
      if (
        checkEpoch.current === epoch &&
        current?.id === draft.id &&
        current.revision === draft.revision
      )
        dispatch({
          type: 'SET_CHECK_RESULT',
          checkResult: result,
        });
    }, 350);
  }

  function confirm() {
    if (confirmLock.current) return;
    confirmLock.current = true;
    // Chỉ dispatch; điều hướng về SC03 dựa trên state.draft thực tế sau khi reducer/provider cập nhật.
    dispatch({ type: 'CONFIRM_BATCH' });
    queueMicrotask(() => {
      confirmLock.current = false;
    });
  }

  return (
    <View style={{ flex: 1 }}>
      {view === 'SC04' && state.draft ? (
        <SC04_DraftEditingView
          draft={state.draft}
          selectedDayIndex={day}
          onSelectDay={setDay}
          catalog={catalog}
          travelerCount={state.currentItinerary.inputSnapshot.travelerCount}
          onUpdateActivity={(dayIndex, activity) =>
            dispatch({ type: 'UPDATE_ACTIVITY', dayIndex, activity })
          }
          onReplacePoi={(dayIndex, activityId, replacement) =>
            dispatch({ type: 'REPLACE_POI', dayIndex, activityId, replacement })
          }
          onNavigateToReview={review}
          onDiscard={() => setDiscard(true)}
        />
      ) : view === 'SC05' && state.draft ? (
        <SC05_ReviewConfirmationView
          draft={state.draft}
          checkResult={state.checkResult}
          onAcknowledge={() => {
            const check = state.checkResult;
            if (check?.serverValidation?.status === 'soft-warning')
              dispatch({
                type: 'SET_CHECK_RESULT',
                checkResult: { ...check, acknowledgment: { ...check.serverValidation } },
              });
          }}
          onConfirmBatch={confirm}
          onReject={() => setDiscard(true)}
          onBackToEdit={() => {
            dispatch({ type: 'KEEP_EDITING' });
            setView('SC04');
          }}
        />
      ) : (
        <SC03_TimelineView
          onOpenMap={onOpenMap}
          archivedPresentation={archivedPresentation}
          validation={validation}
          itinerary={state.currentItinerary}
          saving={saving}
          onViewSaved={onViewSaved}
          saveFeedback={saveFeedback}
          selectedDayIndex={day}
          onSelectDay={setDay}
          onSaveTrip={() => onSaveTrip?.(state.currentItinerary)}
          onStartEditing={() => {
            dispatch({
              type: 'START_EDITING',
              draftId: `draft-${Date.now()}-${Math.random().toString(36).slice(2)}`,
            });
            setView('SC04');
          }}
        />
      )}

      <Modal
        visible={discard && !!state.draft}
        transparent
        animationType="fade"
        onRequestClose={() => setDiscard(false)}
      >
        <ScrollView
          style={{ flex: 1, backgroundColor: v5.colors.overlay }}
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: 'center',
            padding: t.spacing.screenInset,
          }}
          keyboardShouldPersistTaps="handled"
        >
          <View
            style={{
              padding: t.spacing.xl,
              gap: t.spacing.md,
              backgroundColor: t.color.surface.default,
              borderRadius: v5.radius.hero,
              borderWidth: 1,
              borderColor: t.color.border.subtle,
              width: '100%',
              maxWidth: 440,
              alignSelf: 'center',
            }}
          >
            <Text
              accessibilityRole="header"
              style={{ ...type.section, color: v5.colors.brand }}
            >
              Bỏ các thay đổi?
            </Text>
            <Text style={{ ...type.body, color: t.color.text.secondary }}>
              Các chỉnh sửa trong bản nháp sẽ bị bỏ. Lịch trình hiện tại vẫn được giữ nguyên.
            </Text>
            <ActionButton
              label="Tiếp tục sửa"
              variant="secondary"
              onPress={() => setDiscard(false)}
            />
            <ActionButton
              label="Bỏ thay đổi"
              variant="danger"
              onPress={() => {
                if (timer.current) clearTimeout(timer.current);
                dispatch({ type: 'DISCARD_DRAFT' });
                setView('SC03');
                setDiscard(false);
              }}
            />
          </View>
        </ScrollView>
      </Modal>
    </View>
  );
}
