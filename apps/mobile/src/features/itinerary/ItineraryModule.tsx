import React, { useReducer } from 'react';
import { View, StyleSheet } from 'react-native';
import { itineraryReducer } from './itineraryReducer';
import { MOCK_DANANG_HOIAN_ITINERARY } from './mockData';
import { SC03_TimelineView } from './SC03_TimelineView';
import { SC04_DraftEditingView } from './SC04_DraftEditingView';
import { SC05_ReviewConfirmationView } from './SC05_ReviewConfirmationView';

export const ItineraryModule: React.FC = () => {
  const [state, dispatch] = useReducer(itineraryReducer, {
    committedItinerary: MOCK_DANANG_HOIAN_ITINERARY,
    draftItinerary: null,
    pendingChanges: [],
    checkResult: null,
    activeScreen: 'SC03',
    selectedDayIndex: 1,
  });

  return (
    <View style={styles.container}>
      {state.activeScreen === 'SC03' && (
        <SC03_TimelineView
          itinerary={state.committedItinerary}
          selectedDayIndex={state.selectedDayIndex}
          onSelectDay={(day) => dispatch({ type: 'SELECT_DAY', dayIndex: day })}
          onStartEditing={() => dispatch({ type: 'ENTER_DRAFT_EDITING' })}
        />
      )}

      {state.activeScreen === 'SC04' && state.draftItinerary && (
        <SC04_DraftEditingView
          draftItinerary={state.draftItinerary}
          selectedDayIndex={state.selectedDayIndex}
          pendingCount={state.pendingChanges.length}
          onSelectDay={(day) => dispatch({ type: 'SELECT_DAY', dayIndex: day })}
          onUpdateActivity={(dayIndex, activity) =>
            dispatch({ type: 'UPDATE_DRAFT_ACTIVITY', dayIndex, activity })
          }
          onNavigateToReview={() => dispatch({ type: 'NAVIGATE_TO_REVIEW' })}
          onDiscard={() => dispatch({ type: 'DISCARD_DRAFT' })}
        />
      )}

      {state.activeScreen === 'SC05' && (
        <SC05_ReviewConfirmationView
          pendingChanges={state.pendingChanges}
          checkResult={state.checkResult}
          onConfirmBatch={() => dispatch({ type: 'CONFIRM_BATCH_CHANGES' })}
          onReject={() => dispatch({ type: 'DISCARD_DRAFT' })}
          onBackToEdit={() => dispatch({ type: 'NAVIGATE_BACK_TO_TIMELINE' })}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
});
