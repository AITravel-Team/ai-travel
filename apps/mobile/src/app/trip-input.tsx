import { useEffect } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { HeritagePlannerScreen as TripInputScreen } from '../features/trip-input/HeritagePlannerScreen';
import { GenerationScreen } from '../features/generation/GenerationScreen';
import { usePrototype, destinationToday, requestId } from '../prototype/PrototypeProvider';
export default function TripInputRoute() {
  const p = usePrototype();
  const { qaScenario } = useLocalSearchParams<{ qaScenario?: string }>();
  useEffect(() => {
    if (__DEV__ && ['success', 'error', 'unknown'].includes(qaScenario || ''))
      p.setScenario(qaScenario as 'success' | 'error' | 'unknown');
    else p.setScenario('success');
  }, [qaScenario]);
  return p.attempt ? (
    <GenerationScreen
      isLive={p.isLive}
      attempt={p.attempt}
      createRequestId={requestId}
      onRetry={p.run}
      onBackToForm={p.backToForm}
      onContinue={p.showTimeline}
    />
  ) : (
    <TripInputScreen
      isLive={p.isLive}
      values={p.values}
      todayAtDestination={destinationToday()}
      canonicalGroupTotalVnd={p.canonical}
      onValuesChange={p.setValues}
      onBudgetBasisChange={p.basis}
      onBudgetAmountEdited={() => p.setCanonical(undefined)}
      onGenerate={p.generate}
    />
  );
}
