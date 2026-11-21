import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import {
  Itinerary,
  Draft,
  MockCheck,
  Day,
  Activity,
  PendingChange,
} from '@/contracts/types';
import { SC03_TimelineView } from './SC03_TimelineView';
import { SC04_DraftEditingView } from './SC04_DraftEditingView';
import { SC05_ReviewConfirmationView } from './SC05_ReviewConfirmationView';

export interface ItineraryModuleProps {
  itinerary?: Itinerary;
  initialDraft?: Draft | null;
  checkResult?: MockCheck | null;
  onSaveTrip?: () => void;
  onConfirmBatch?: (confirmedDraft: Draft) => void;
  onDraftChange?: (draft: Draft) => void;
  initialView?: 'SC03' | 'SC04' | 'SC05';
}

/**
 * Baseline itinerary mẫu phục vụ presentation độc lập khi chưa có state bridge từ M09
 * Tuân thủ D02 (Đà Nẵng - Hội An, 3 ngày) và types.ts (Activity.name)
 */
const DEFAULT_BASELINE_ITINERARY: Itinerary = {
  id: 'itin-sample-01',
  inputSnapshot: {
    region: 'Đà Nẵng - Hội An',
    startDate: '2026-12-01',
    numberOfDays: 3,
    travelerCount: 2,
    budget: {
      rawAmount: '6000000',
      basis: 'group',
      currency: 'VND',
      groupTotalVnd: 6000000,
    },
  },
  days: [
    {
      dayIndex: 1,
      date: '2026-12-01',
      activities: [
        {
          id: 'act-101',
          name: 'Viếng Chùa Linh Ứng - Bán đảo Sơn Trà',
          poiId: 'poi-linh-ung',
          start: '08:30',
          end: '10:30',
          duration: 120,
          travelEstimate: 20,
          priceEstimate: 0,
        },
        {
          id: 'act-102',
          name: 'Tắm biển & dạo Bãi biển Mỹ Khê',
          poiId: 'poi-my-khe',
          start: '15:30',
          end: '17:30',
          duration: 120,
          travelEstimate: 15,
          priceEstimate: 50000,
        },
        {
          id: 'act-103',
          name: 'Dạo Cầu Rồng & phố đêm Bạch Đằng',
          poiId: 'poi-cau-rong',
          start: '19:30',
          end: '21:00',
          duration: 90,
          travelEstimate: 10,
          priceEstimate: 0,
        },
      ],
    },
    {
      dayIndex: 2,
      date: '2026-12-02',
      activities: [
        {
          id: 'act-201',
          name: 'Khám phá Động Huyền Không - Ngũ Hành Sơn',
          poiId: 'poi-ngu-hanh-son',
          start: '09:00',
          end: '11:30',
          duration: 150,
          travelEstimate: 25,
          priceEstimate: 40000,
        },
        {
          id: 'act-202',
          name: 'Phố cổ Hội An & Thả đèn hoa đăng',
          poiId: 'poi-hoi-an',
          start: '16:00',
          end: '20:30',
          duration: 270,
          travelEstimate: 35,
          priceEstimate: 80000,
        },
      ],
    },
    {
      dayIndex: 3,
      date: '2026-12-03',
      activities: [
        {
          id: 'act-301',
          name: 'Chèo thuyền thúng Rừng dừa Bảy Mẫu',
          poiId: 'poi-bay-mau',
          start: '08:30',
          end: '11:00',
          duration: 150,
          travelEstimate: 15,
          priceEstimate: 150000,
        },
      ],
    },
  ],
};

/**
 * Module Container cho Mobile UI Part B
 * Điều phối hiển thị 3 màn hình SC-03 (Timeline), SC-04 (Draft Editing), SC-05 (Review & Confirmation)
 * Không tự tạo shared store riêng; sẵn sàng kết nối state bridge từ M09 và W2-07-GATE.
 */
export const ItineraryModule: React.FC<ItineraryModuleProps> = ({
  itinerary: externalItinerary,
  initialDraft,
  checkResult: externalCheckResult,
  onSaveTrip,
  onConfirmBatch,
  onDraftChange,
  initialView = 'SC03',
}) => {
  // Lịch trình hiện hành (committed)
  const [currentItinerary, setCurrentItinerary] = useState<Itinerary>(
    externalItinerary || DEFAULT_BASELINE_ITINERARY
  );

  // Màn hình đang hiển thị
  const [activeView, setActiveView] = useState<'SC03' | 'SC04' | 'SC05'>(initialView);

  // Bản nháp (draft) tách biệt hoàn toàn với lịch hiện hành (D09/D13)
  const [draft, setDraft] = useState<Draft | null>(initialDraft || null);
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(1);

  // Bắt đầu chỉnh sửa draft từ SC-03
  const handleStartEditing = () => {
    const newDraft: Draft = {
      id: `draft-${Date.now()}`,
      revision: 1,
      baseItineraryId: currentItinerary.id,
      pendingChanges: [],
      proposedDays: JSON.parse(JSON.stringify(currentItinerary.days)),
    };
    setDraft(newDraft);
    if (onDraftChange) onDraftChange(newDraft);
    setActiveView('SC04');
  };

  // Cập nhật một activity trong draft tại SC-04
  const handleUpdateDraftActivity = (dayIndex: number, updatedActivity: Activity) => {
    if (!draft) return;

    // Tìm activity gốc trong committedItinerary để kiểm tra diff
    const originalDay = currentItinerary.days.find((d) => d.dayIndex === dayIndex);
    const originalActivity = originalDay?.activities.find((a) => a.id === updatedActivity.id);

    // Cập nhật proposedDays
    const updatedDays: Day[] = draft.proposedDays.map((d) => {
      if (d.dayIndex !== dayIndex) return d;
      return {
        ...d,
        activities: d.activities.map((a) => (a.id === updatedActivity.id ? updatedActivity : a)),
      };
    });

    // So sánh xem có thực sự thay đổi không (tránh pending change rác)
    const isActuallyChanged =
      originalActivity &&
      (originalActivity.name !== updatedActivity.name ||
        originalActivity.start !== updatedActivity.start ||
        originalActivity.end !== updatedActivity.end);

    let nextPendingChanges: PendingChange[] = draft.pendingChanges.filter(
      (c) => c.targetId !== updatedActivity.id
    );

    if (isActuallyChanged && originalActivity) {
      nextPendingChanges.push({
        targetId: updatedActivity.id,
        before: {
          name: originalActivity.name,
          start: originalActivity.start,
          end: originalActivity.end,
        },
        after: {
          name: updatedActivity.name,
          start: updatedActivity.start,
          end: updatedActivity.end,
        },
      });
    }

    const nextDraft: Draft = {
      ...draft,
      revision: draft.revision + 1,
      proposedDays: updatedDays,
      pendingChanges: nextPendingChanges,
    };

    setDraft(nextDraft);
    if (onDraftChange) onDraftChange(nextDraft);
  };

  // Hủy bỏ draft: xóa nháp, giữ nguyên lịch cũ 100% (D09/D13)
  const handleDiscardDraft = () => {
    setDraft(null);
    setActiveView('SC03');
  };

  // Xác nhận áp dụng toàn bộ (Batch Confirm) tại SC-05
  const handleConfirmBatch = () => {
    if (!draft) return;

    if (onConfirmBatch) {
      onConfirmBatch(draft);
    } else {
      // Cập nhật committedItinerary nội bộ nếu chạy standalone
      setCurrentItinerary({
        ...currentItinerary,
        days: draft.proposedDays,
      });
    }

    setDraft(null);
    setActiveView('SC03');
  };

  // Sinh kết quả mock check mặc định cho presentation nếu bên ngoài chưa truyền vào
  const resolvedCheckResult: MockCheck | null =
    externalCheckResult ||
    (draft
      ? {
          draftId: draft.id,
          draftRevision: draft.revision,
          status: 'ready',
          conflicts: [],
          consequences: draft.pendingChanges.map(
            (c) =>
              `Cập nhật hoạt động: ${(c.after as { name?: string })?.name || 'Hoạt động'} (${
                (c.after as { start?: string })?.start || ''
              } - ${(c.after as { end?: string })?.end || ''})`
          ),
        }
      : null);

  return (
    <View style={styles.container}>
      {activeView === 'SC03' && (
        <SC03_TimelineView
          itinerary={currentItinerary}
          selectedDayIndex={selectedDayIndex}
          onSelectDay={setSelectedDayIndex}
          onStartEditing={handleStartEditing}
          onSaveTrip={onSaveTrip}
        />
      )}

      {activeView === 'SC04' && draft && (
        <SC04_DraftEditingView
          draft={draft}
          selectedDayIndex={selectedDayIndex}
          onSelectDay={setSelectedDayIndex}
          onUpdateActivity={handleUpdateDraftActivity}
          onNavigateToReview={() => setActiveView('SC05')}
          onDiscard={handleDiscardDraft}
        />
      )}

      {activeView === 'SC05' && draft && (
        <SC05_ReviewConfirmationView
          draft={draft}
          checkResult={resolvedCheckResult}
          onConfirmBatch={handleConfirmBatch}
          onReject={handleDiscardDraft}
          onBackToEdit={() => setActiveView('SC04')}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
});
