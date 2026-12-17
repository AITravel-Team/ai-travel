import {savedSelectionId} from './savedSelection';
import { itineraryOrigin, type ArchivedOrigin } from '../itinerary/itineraryOrigin';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import type { Itinerary, LocalRecord } from '../../contracts/types';
import { semanticTheme as t, v5 } from '../../theme';
import { PrototypeLayout } from '../../components/ui/PrototypeLayout';
import { HeritageMedia } from '../../components/ui/HeritageMedia';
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
  unreadableCount?: number;
  originsById?: Record<string, ArchivedOrigin | undefined>;
}
export function SavedItineraryScreen({
  status,
  records,
  onRetryRead,
  onOpen,
  onNewTrip,
  preferredId,
  savedMessage,
  unreadableCount = 0,
  originsById,
}: SavedItineraryScreenProps) {
  const typography = useComponentTypography();
  const offline = useOfflineStatus();
  const [selectedId, setSelectedId] = useState(preferredId || '');
  useEffect(() => {
    setSelectedId(current=>savedSelectionId(records.map(record=>record.itinerary.id),current,preferredId));
  }, [records, preferredId]);
  const current =
    records.find((r) => r.itinerary.id === selectedId)?.itinerary || records[0]?.itinerary;
  const error = status === 'read-error' || status === 'unsupported-version';
  const empty = status === 'ready' && !current && unreadableCount === 0;
  return (
    <PrototypeLayout
      title={
        status === 'loading'
          ? 'Đang đọc lịch trình'
          : error
            ? 'Không đọc được dữ liệu'
            : empty
              ? 'Chuyến đi đầu tiên đang chờ bạn'
              : offline
                ? 'Chuyến đi luôn ở trong tầm tay.'
                : 'Chuyến đi của bạn'
      }
      subtitle={
        error
          ? 'Dữ liệu hiện có vẫn được giữ nguyên.'
          : empty
            ? 'Chưa có lịch trình được lưu trên thiết bị.'
            : current ? `${records.length} lịch trình trên thiết bị · Mở lại ngoại tuyến` : 'Lưu trên thiết bị · Mở lại không cần đăng nhập'
      }
      badge="Đà Nẵng – Hội An"
      actions={error?<><ActionButton label="Thử đọc lại" onPress={onRetryRead}/>{onNewTrip&&<ActionButton label="Tạo chuyến đi mới" variant="secondary" onPress={onNewTrip}/>}</>:status==='loading'?<ActionButton label="Đang đọc…" busy onPress={()=>{}}/>:undefined}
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
          {offline && (
            <FeedbackBanner
              severity="info"
              message="Bạn đang không có mạng"
              detail="Đọc lịch đã lưu trên thiết bị. Không bao gồm sinh lịch bằng AI offline."
            />
          )}
          {unreadableCount > 0 && <>
            <FeedbackBanner severity="warning" message={`${unreadableCount} bản lưu chưa đọc được`} detail="Các chuyến hợp lệ vẫn có thể mở. Dữ liệu lỗi được giữ nguyên; chưa thể ghi cập nhật vào danh sách này." />
            <ActionButton label="Thử đọc lại các bản lưu" variant="outline" onPress={onRetryRead} />
          </>}
          {savedMessage && (
            <FeedbackBanner
              severity="success"
              message="Đã lưu trên thiết bị"
              detail="Bạn có thể mở lại lịch trình này khi không có mạng."
            />
          )}

          {empty ? (
            <View style={{gap:v5.space.lg}}>
              <HeritageMedia photo="oldTown" height={176}/>
              <Text style={{...typography.body,color:v5.colors.secondary}}>
                Chọn ngày đi, số người và ngân sách nhóm. Sau khi xem lịch trình, chọn lưu để đọc lại ngay cả khi mất mạng.
              </Text>
            </View>
          ) : (
            current && (
              <>
                {current.id.startsWith('fallback-sample-') && (
                  <FeedbackBanner severity="warning" message="Lịch trình dự phòng từ thuật toán" detail="Không phải kết quả AI. Hãy xác nhận giờ, chi phí và khả năng di chuyển trước khi đi." />
                )}
                {records.length > 1 && (
                  <ChoiceControl
                    label="Chọn chuyến đi"
                    layout="stack"
                    options={records.map((r, index) => ({
                      value: r.itinerary.id,
                      label: `Chuyến ${index + 1} · ${r.itinerary.inputSnapshot.startDate} · ${r.itinerary.inputSnapshot.numberOfDays} ngày`,
                    }))}
                    selectedValue={current.id}
                    onSelect={setSelectedId}
                  />
                )}
                <View style={{gap:v5.space.md,padding:v5.space.md,borderRadius:v5.radius.card,backgroundColor:v5.colors.surface}}>
                  <HeritageMedia photo="oldTown" height={144}/>
                  <View style={{gap:v5.space.sm}}>
                    <Text accessibilityRole="header" style={{...typography.section,color:v5.colors.primary}}>{current.inputSnapshot.region}</Text>
                    <Text style={{...typography.caption,color:t.color.text.secondary}}>{tripDateRange(current)} · {current.days.length} ngày · {current.inputSnapshot.travelerCount} người</Text>
                    <Text style={{...typography.caption,color:t.color.text.secondary}}>{itineraryOrigin(current.id,false,originsById?.[current.id])}</Text>
                    <Text style={{...typography.caption,color:t.color.text.secondary}}>Ngân sách cả nhóm · {current.inputSnapshot.budget.groupTotalVnd.toLocaleString('vi-VN')} VND</Text>
                  </View>
                </View>
                <ActionButton label="Mở lịch trình" accessibilityLabel={`Mở lịch trình ${current.inputSnapshot.startDate}`} onPress={()=>onOpen(current)}/>
              </>
            )
          )}
        </>
      )}
      {!error&&status==='ready'&&onNewTrip&&<ActionButton label="Tạo chuyến đi mới" variant={current?'secondary':'primary'} onPress={onNewTrip}/>}
    </PrototypeLayout>
  );
}
