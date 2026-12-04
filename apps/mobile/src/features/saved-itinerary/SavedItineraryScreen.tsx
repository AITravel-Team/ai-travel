import { useEffect, useState } from 'react';
import { Text } from 'react-native';
import type { Itinerary, LocalRecord } from '../../contracts/types';
import { semanticTheme as t } from '../../theme';
import { PrototypeLayout } from '../../components/ui/PrototypeLayout';
import { TravelMedia } from '../../components/ui/TravelMedia';
import { useOfflineStatus } from '../../prototype/useOfflineStatus';
import { ActionButton } from '../../components/ui/ActionButton';
import { ChoiceControl } from '../../components/ui/ChoiceControl';
import { FeedbackBanner } from '../../components/ui/FeedbackBanner';
import { tripDateRange } from '../itinerary/SC03_TimelineView';
export type SavedItineraryScreenStatus = 'loading' | 'ready' | 'read-error' | 'unsupported-version';
export interface SavedItineraryScreenProps {
  status: SavedItineraryScreenStatus;
  records: LocalRecord[];
  onRetryRead: () => void;
  onOpen: (i: Itinerary) => void;
  onNewTrip?: () => void;
  preferredId?: string;
  savedMessage?: string;
}
export function SavedItineraryScreen({
  status,
  records,
  onRetryRead,
  onOpen,
  onNewTrip,
  preferredId,
  savedMessage,
}: SavedItineraryScreenProps) {
  const offline = useOfflineStatus();
  const [selectedId, setSelectedId] = useState(preferredId || '');
  useEffect(() => {
    if (!records.some((r) => r.itinerary.id === selectedId))
      setSelectedId(records[0]?.itinerary.id || '');
  }, [records, selectedId]);
  const current =
    records.find((r) => r.itinerary.id === selectedId)?.itinerary || records[0]?.itinerary;
  const error = status === 'read-error' || status === 'unsupported-version';
  const empty = status === 'ready' && !current;
  return (
    <PrototypeLayout
      title={
        status === 'loading'
          ? 'Đang đọc lịch trình'
          : error
            ? 'Không đọc được dữ liệu'
            : empty
              ? 'Chuyến đi đầu tiên đang chờ bạn'
              : offline ? 'Chuyến đi luôn ở trong tầm tay.' : 'Chuyến đi đã lưu'
      }
      subtitle={
        error
          ? 'Dữ liệu hiện có vẫn được giữ nguyên.'
          : empty
            ? 'Chưa có lịch trình được lưu trên thiết bị.'
            : 'Lưu trên thiết bị · Mở lại không cần đăng nhập'
      }
      badge="Đà Nẵng – Hội An"
      actions={
        error ? (
          <>
            <ActionButton label="Thử đọc lại" onPress={onRetryRead} />
            {onNewTrip && (
              <ActionButton label="Tạo chuyến đi mới" variant="secondary" onPress={onNewTrip} />
            )}
          </>
        ) : status === 'loading' ? (
          <ActionButton label="Đang đọc…" busy onPress={() => {}} />
        ) : (
          <>
            {current && (
              <ActionButton
                label="Mở lịch trình"
                accessibilityLabel={`Mở lịch trình ${current.inputSnapshot.startDate}`}
                onPress={() => onOpen(current)}
              />
            )}
            {onNewTrip && (
              <ActionButton
                label="Tạo chuyến đi mới"
                variant={current ? 'secondary' : 'primary'}
                onPress={onNewTrip}
              />
            )}
          </>
        )
      }
    >
      {status === 'loading' ? (
        <FeedbackBanner severity="info" message="Đang đọc lịch trình đã lưu…" />
      ) : error ? (
        <FeedbackBanner
          severity="error"
          message={
            status === 'unsupported-version'
              ? 'Dữ liệu lịch trình không tương thích'
              : 'Không đọc được lịch trình đã lưu'
          }
          detail="Dữ liệu hiện có được giữ nguyên; ứng dụng không tự xóa hoặc chuyển đổi dữ liệu. Bạn có thể thử đọc lại."
        />
      ) : (
        <>
          {offline && <FeedbackBanner severity="info" message="Bạn đang không có mạng" detail="Đọc lịch đã lưu trên thiết bị. Không bao gồm sinh lịch bằng AI offline." />}
          {savedMessage && <FeedbackBanner severity="success" message="Đã lưu trên thiết bị" detail="Bạn có thể mở lại lịch trình này khi không có mạng." />}
          <TravelMedia destination="my-khe" caption="Đà Nẵng · Một hành trình từ biển đến phố cổ" />
          {empty ? (
            <FeedbackBanner
              severity="info"
              message="Bắt đầu từ một chuyến đi"
              detail="Tạo lịch trình mẫu và lưu để mở lại sau."
            />
          ) : (
            current && (
              <>
                {records.length > 1 && (
                  <ChoiceControl
                    label="Chọn chuyến đi"
                    options={records.map((r,index) => ({
                      value: r.itinerary.id,
                      label: `Chuyến ${index+1} · ${r.itinerary.inputSnapshot.startDate} · ${r.itinerary.inputSnapshot.numberOfDays} ngày`,
                    }))}
                    selectedValue={current.id}
                    onSelect={setSelectedId}
                  />
                )}
                <Text style={{ ...t.typography.bodyStrong, color: t.color.text.primary }}>
                  {tripDateRange(current)}/{current.inputSnapshot.startDate.slice(0, 4)} ·{' '}
                  {current.days.length} ngày · {current.inputSnapshot.travelerCount} người
                </Text>
                <Text accessibilityRole="header" style={{ ...t.typography.section, color: t.color.text.primary }}>{current.inputSnapshot.region}</Text>
                <Text style={{ ...t.typography.bodyStrong, color: t.color.action.primary }}>
                  Ngân sách cả nhóm ·{' '}
                  {current.inputSnapshot.budget.groupTotalVnd.toLocaleString('vi-VN')} VND
                </Text>
              </>
            )
          )}
        </>
      )}
    </PrototypeLayout>
  );
}
