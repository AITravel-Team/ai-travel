import { useState } from 'react';
import { Linking, Text, View } from 'react-native';
import { budgetState, type CostLedger } from '@ai-travel/domain';
import { semanticTheme as t } from '../../theme';
import { useComponentTypography } from './ComponentTypography';
import { TextAction } from './TextAction';
export function BudgetEvidence({ ledger, budget }: { ledger: CostLedger; budget: number }) {
  const [expanded, setExpanded] = useState(false),
    type = useComponentTypography();
  const state = budgetState(ledger, budget);
  const label =
    state === 'within'
      ? ledger.coverage.excluded.length
        ? 'Phần chi phí đã tính nằm trong ngân sách'
        : 'Dự toán nằm trong ngân sách'
      : state === 'risk'
        ? 'Khoảng dự toán có thể vượt ngân sách'
        : state === 'over'
          ? 'Khoảng dự toán vượt ngân sách'
          : 'Chưa đủ dữ liệu để đối chiếu tổng ngân sách';
  const sources = [...new Set(ledger.lines.map((l) => l.source))];
  return (
    <View style={{ gap: t.spacing.sm }}>
      <Text
        style={{
          ...type.bodyStrong,
          color: state === 'within' ? t.color.text.primary : t.color.feedback.warning.foreground,
        }}
      >
        {label}
      </Text>
      <TextAction
        label={expanded ? 'Ẩn phạm vi và nguồn dự toán' : 'Xem phạm vi và nguồn dự toán'}
        onPress={() => setExpanded((v) => !v)}
      />
      {expanded && (
        <View style={{ gap: t.spacing.sm }}>
          <Text style={{ ...type.caption, color: t.color.text.secondary }}>
            Dự toán là tham khảo từ dữ liệu được cung cấp, không phải báo giá hoặc bảo đảm giá thực
            tế.
          </Text>
          {(['included', 'excluded', 'unknown'] as const).map((key) =>
            ledger.coverage[key].length ? (
              <Text key={key} style={{ ...type.caption, color: t.color.text.secondary }}>
                {key === 'included' ? 'Đã tính' : key === 'excluded' ? 'Chưa bao gồm' : 'Chưa rõ'}:{' '}
                {ledger.coverage[key].join('; ')}
              </Text>
            ) : null,
          )}
          {ledger.lines.map((line, index) => (
            <Text
              key={`${line.activityId}-${line.itemId}-${index}`}
              style={{ ...type.caption, color: t.color.text.secondary }}
            >
              {line.lowVnd.toLocaleString('vi-VN')}–{line.highVnd.toLocaleString('vi-VN')} VND ·{' '}
              {line.quantity}{' '}
              {line.basis === 'person' ? 'người' : line.basis === 'group' ? 'nhóm' : 'đơn vị'} · Đối
              soát {line.checkedAt.slice(0, 10)}
            </Text>
          ))}
          {sources.map((source, index) => (
            <TextAction
              key={source}
              label={`Mở nguồn dự toán ${index + 1}`}
              onPress={() => {
                if (/^https:\/\//.test(source)) void Linking.openURL(source).catch(() => {});
              }}
            />
          ))}
        </View>
      )}
    </View>
  );
}
