import {savedSelectionId} from './savedSelection';
import { itineraryOrigin, type ArchivedOrigin } from '../itinerary/itineraryOrigin';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { useEffect, useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import type { Itinerary, LocalRecord } from '../../contracts/types';
import { semanticTheme as t } from '../../theme';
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
  onManage?: (record: LocalRecord, change: {kind:"rename"; title:string} | {kind:"delete"}) => Promise<string>;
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
  onManage,
}: SavedItineraryScreenProps) {
  const typography = useComponentTypography();
  const offline = useOfflineStatus();
  const [selectedId, setSelectedId] = useState(preferredId || '');
  useEffect(() => {
    setSelectedId(current=>savedSelectionId(records.map(record=>record.itinerary.id),current,preferredId));
  }, [records, preferredId]);
  const current =
    records.find((r) => r.itinerary.id === selectedId)?.itinerary || records[0]?.itinerary;
  const record = records.find(r => r.itinerary.id === current?.id);
  const [edit, setEdit] = useState<{record:LocalRecord; kind:'rename'|'delete'; title:string} | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [failure, setFailure] = useState('');
  const active = current?.id === preferredId;
  function cancel() {
    setEdit(null);
    setFailure('');
    setNotice('');
  }
  async function submit() {
    if (!edit || !onManage || edit.record !== record || busy) return;
    setBusy(true);
    try {
      const message = await onManage(edit.record, edit.kind === 'rename'
        ? {kind:'rename', title:edit.title} : {kind:'delete'});
      cancel();
      setNotice(message);
    } catch (e) {
      const reason = e instanceof Error ? e.message : '';
      setFailure(reason === 'INVALID_TITLE' ? 'Nhập tên từ 1 đến 80 ký tự.'
        : reason === 'STALE_RECORD' ? 'Chuyến đi đã thay đổi. Hãy tải lại danh sách.'
        : reason === 'ACTIVE_TRIP' ? 'Không thể xóa chuyến đang mở.'
        : 'Không thể ghi thay đổi trên thiết bị. Hãy thử lại.');
    } finally {
      setBusy(false);
    }
  }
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
            : 'Lưu trên thiết bị · Mở lại không cần đăng nhập'
      }
      badge="Đà Nẵng – Hội An"
      actions={error?<><ActionButton label="Thử đọc lại" onPress={onRetryRead}/>{onNewTrip&&<ActionButton disabled={busy} label="Tạo chuyến đi mới" variant="secondary" onPress={onNewTrip}/>}</>:status==='loading'?<ActionButton label="Đang đọc…" busy onPress={()=>{}}/>:undefined}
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

          {!!notice && <Text accessibilityLiveRegion="polite" style={{...typography.body,color:t.color.text.primary}}>{notice}</Text>}
          {empty ? (
            <FeedbackBanner
              severity="info"
              message="Bắt đầu từ một chuyến đi"
              detail="Tạo lịch trình và lưu để mở lại sau."
            />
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
                      label: `${r.title || "Chuyến " + (index + 1)} · ${r.itinerary.inputSnapshot.startDate} · ${r.itinerary.inputSnapshot.numberOfDays} ngày`,
                    }))}
                    selectedValue={current.id}
                    onSelect={id => { if (!busy) { cancel(); setSelectedId(id); } }}
                  />
                )}
                <View style={{flexDirection:'row',gap:16,borderBottomWidth:1,borderColor:t.color.border.subtle,paddingBottom:16}}>
                  <View style={{width:96}}><HeritageMedia photo="oldTown" height={110}/></View>
                  <View style={{flex:1,gap:8}}>
                    <Text accessibilityRole="header" style={{...typography.section,fontSize:24,color:t.color.text.primary}}>{record?.title || current.inputSnapshot.region}</Text>
                    {record?.title && <Text style={{...typography.caption,color:t.color.text.secondary}}>{current.inputSnapshot.region}</Text>}
                    <Text style={{...typography.caption,color:t.color.text.secondary}}>{tripDateRange(current)} · {current.days.length} ngày · {current.inputSnapshot.travelerCount} người</Text>
                    <Text style={{...typography.caption,color:t.color.text.secondary}}>{itineraryOrigin(current.id,false,originsById?.[current.id])}</Text>
                    <Text style={{...typography.caption,color:t.color.text.secondary}}>Ngân sách cả nhóm · {current.inputSnapshot.budget.groupTotalVnd.toLocaleString('vi-VN')} VND</Text>
                  </View>
                </View>
                {record && onManage && !unreadableCount && (
                  edit?.record === record ? (
                    <View style={{gap:t.spacing.sm}}>
                      {edit.kind === 'rename' ? <>
                        <Text style={{...typography.label,color:t.color.text.primary}}>Tên chuyến đi · 1–80 ký tự</Text>
                        <TextInput autoFocus editable={!busy} accessibilityLabel="Tên chuyến đi" value={edit.title}
                          style={{...typography.body,color:t.color.text.primary,borderWidth:1,borderColor:t.color.border.control,padding:t.spacing.sm,minHeight:t.layout.controlMinHeight}}
                          onChangeText={title => {setFailure(''); setEdit({...edit,title});}} />
                      </> : <Text accessibilityRole="alert" style={{...typography.bodyStrong,color:t.color.text.primary}}>
                        Xóa “{record.title || current.inputSnapshot.region}” ngày {current.inputSnapshot.startDate} khỏi thiết bị? Bạn không thể hoàn tác.
                      </Text>}
                      {!!failure && <Text accessibilityRole="alert" style={{...typography.body,color:t.color.text.primary}}>{failure}</Text>}
                      <ActionButton busy={busy} label={edit.kind === 'rename' ? 'Lưu tên' : 'Xác nhận xóa'}
                        variant={edit.kind === 'delete' ? 'danger' : 'primary'} onPress={() => void submit()} />
                      <ActionButton disabled={busy} label="Hủy" variant="outline" onPress={cancel}/>
                      {!!failure && <ActionButton label="Tải lại danh sách" onPress={() => {cancel();onRetryRead();}} variant="outline"/>}
                    </View>
                  ) : <>
                    <ActionButton label="Đổi tên" variant="outline" onPress={() => {cancel();setEdit({record,kind:'rename',title:record.title || current.inputSnapshot.region});}}/>
                    {active ? <Text style={{...typography.caption,color:t.color.text.secondary}}>Chuyến đang mở được bảo vệ. Mở chuyến khác trước khi xóa.</Text>
                      : <ActionButton label="Xóa chuyến đi" variant="outline" onPress={() => {cancel();setEdit({record,kind:'delete',title:''});}}/>}
                  </>
                )}
                <ActionButton disabled={busy} label="Mở lịch trình" accessibilityLabel={`Mở lịch trình ${current.inputSnapshot.startDate}`} onPress={()=>onOpen(current)}/>
              </>
            )
          )}
        </>
      )}
      {!error&&status==='ready'&&onNewTrip&&<ActionButton disabled={busy} label="Tạo chuyến đi mới" variant={current?'secondary':'primary'} onPress={onNewTrip}/>}
    </PrototypeLayout>
  );
}
