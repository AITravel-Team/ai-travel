import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { PrototypeLayout } from '../../components/ui/PrototypeLayout';
import { ActionButton } from '../../components/ui/ActionButton';
import { TextField } from '../../components/ui/TextField';
import { FeedbackBanner } from '../../components/ui/FeedbackBanner';
import { Card } from '../../components/ui/V5Primitives';
import { SectionHeading } from '../../components/ui/TravelMedia';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { semanticTheme as t, v5 } from '../../theme';
import { useAuth } from '../../prototype/AuthProvider';
import { requestId } from '../../prototype/PrototypeProvider';
import { ApiRequestError } from '../../services/apiRequest';
import { CHAT_MAX_CHARS, chatErrorMessage, type ChatTurn } from '../../services/chatApi';

interface Message extends ChatTurn {
  id: string;
  dataGaps?: string[];
}

export interface AssistantScreenProps {
  poiId?: string;
  poiName?: string;
  onBack: () => void;
  onLogin: () => void;
}

/** Chat history lives only in this component; it is never persisted or sent to storage. */
export function AssistantScreen(props: AssistantScreenProps) {
  const auth = useAuth();
  const token = auth.state.status === 'signedIn' ? auth.state.token : null;
  // Remount on account change so one account never sees another account's conversation.
  return <AssistantConversation key={token ?? 'guest'} {...props} />;
}

function AssistantConversation({ poiId, poiName, onBack, onLogin }: AssistantScreenProps) {
  const auth = useAuth();
  const type = useComponentTypography();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const controller = useRef<AbortController | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<{ message: string; retryable: boolean } | null>(null);
  const signedIn = auth.state.status === 'signedIn' ? auth.state : null;
  const subject = poiName ?? (poiId ? 'địa điểm này' : null);

  useEffect(() => () => controller.current?.abort(), []);
  useEffect(() => {
    const timer = setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 50);
    return () => clearTimeout(timer);
  }, [messages.length, pending, error]);

  const ask = async (history: Message[]) => {
    if (!signedIn || !auth.chatApi || pending) return;
    const abort = new AbortController();
    controller.current = abort;
    setPending(true);
    setError(null);
    try {
      const answer = await auth.chatApi.send(
        signedIn.token,
        requestId(),
        history.map(({ role, text }) => ({ role, text })),
        poiId,
        abort.signal,
      );
      if (abort.signal.aborted) return;
      setMessages([
        ...history,
        { id: requestId(), role: 'model', text: answer.answer, dataGaps: answer.dataGaps },
      ]);
    } catch (e) {
      if (e instanceof ApiRequestError && e.code === 'REQUEST_CANCELLED') {
        setError({ message: chatErrorMessage(e), retryable: true });
        return;
      }
      if (e instanceof ApiRequestError && e.code === 'SESSION_INVALID') {
        await auth.sessionExpired();
        return;
      }
      setError({
        message: chatErrorMessage(e),
        retryable: !(e instanceof ApiRequestError && e.code === 'AI_DISABLED_OR_UNCONFIGURED'),
      });
    } finally {
      if (controller.current === abort) controller.current = null;
      setPending(false);
    }
  };

  const send = () => {
    const text = draft.trim();
    if (!text || pending) return;
    if (text.length > CHAT_MAX_CHARS) {
      setError({ message: chatErrorMessage(new ApiRequestError('INPUT_INVALID')), retryable: false });
      return;
    }
    const history = [...messages, { id: requestId(), role: 'user' as const, text }];
    setMessages(history);
    setDraft('');
    void ask(history);
  };
  const lastIsUnanswered = messages.length > 0 && messages[messages.length - 1]!.role === 'user';

  const composer = signedIn && auth.chatApi && (
    <View style={{ gap: t.spacing.sm }}>
      <TextField
        label="Câu hỏi của bạn"
        value={draft}
        onChangeText={setDraft}
        placeholder={subject ? `Ví dụ: ${subject} mở cửa lúc mấy giờ?` : 'Ví dụ: Gợi ý điểm tham quan ở Hội An'}
        multiline
        maxLength={CHAT_MAX_CHARS}
        editable={!pending}
        returnKeyType="send"
        blurOnSubmit
        onSubmitEditing={send}
      />
      {pending ? (
        <ActionButton
          variant="secondary"
          label="Dừng trả lời"
          onPress={() => controller.current?.abort()}
        />
      ) : (
        <ActionButton variant="ai" label="Gửi câu hỏi" disabled={!draft.trim()} onPress={send} />
      )}
    </View>
  );

  return (
    <PrototypeLayout
      title={'Trợ lý\ndu lịch.'}
      subtitle={subject ? `Đang hỏi về: ${subject}` : 'Hỏi về các địa điểm ở Đà Nẵng và Hội An'}
      onBack={onBack}
      scrollRef={scrollRef}
      actions={composer || undefined}
    >
      {!auth.apiConfigured ? (
        <FeedbackBanner
          severity="info"
          message="Cần kết nối API"
          detail="Trợ lý cần máy chủ AI Travel. Bản đang chạy dữ liệu mẫu nên chưa hỏi được."
        />
      ) : auth.state.status === 'restoring' ? (
        <View accessibilityLabel="Đang kiểm tra đăng nhập" style={{ alignItems: 'center', padding: t.spacing.lg }}>
          <ActivityIndicator color={v5.colors.primary} />
        </View>
      ) : !signedIn ? (
        <Card>
          <SectionHeading
            title="Đăng nhập để hỏi trợ lý"
            subtitle="Trợ lý dùng AI có giới hạn lượt hỏi theo tài khoản. Lịch trình trên máy vẫn giữ nguyên."
          />
          <ActionButton label="Đăng nhập hoặc tạo tài khoản" onPress={onLogin} />
        </Card>
      ) : (
        <>
          {!signedIn.verified && (
            <FeedbackBanner
              severity="warning"
              message="Chưa xác minh phiên đăng nhập"
              detail="Không kết nối được máy chủ lúc mở ứng dụng. Trợ lý cần mạng để trả lời."
            />
          )}
          <Text style={{ ...type.caption, color: t.color.text.secondary }}>
            Câu trả lời do AI tạo từ dữ liệu địa điểm của ứng dụng, có thể chưa chính xác. Hãy kiểm tra
            lại giá và giờ mở cửa trước khi đi. Cuộc trò chuyện không được lưu.
          </Text>
          {messages.length === 0 && (
            <Card>
              <SectionHeading
                title="Bạn muốn biết điều gì?"
                subtitle={
                  subject
                    ? `Hỏi về giá vé, giờ mở cửa, thời gian tham quan hoặc kinh nghiệm khi ghé ${subject}.`
                    : 'Hỏi về giá vé, giờ mở cửa hoặc gợi ý điểm đến trong danh mục của ứng dụng.'
                }
              />
            </Card>
          )}
          {messages.map((m) => (
            <Bubble key={m.id} message={m} />
          ))}
          {pending && (
            <View
              accessibilityLiveRegion="polite"
              accessibilityLabel="Trợ lý đang trả lời"
              style={{ flexDirection: 'row', gap: t.spacing.sm, alignItems: 'center' }}
            >
              <ActivityIndicator color={v5.colors.primary} />
              <Text style={{ ...type.caption, color: t.color.text.secondary }}>Trợ lý đang trả lời…</Text>
            </View>
          )}
          {error && (
            <FeedbackBanner
              severity="error"
              message={error.message}
              actionLabel={error.retryable && lastIsUnanswered ? 'Thử lại' : undefined}
              onAction={error.retryable && lastIsUnanswered ? () => void ask(messages) : undefined}
            />
          )}
        </>
      )}
    </PrototypeLayout>
  );
}

function Bubble({ message }: { message: Message }) {
  const type = useComponentTypography();
  const user = message.role === 'user';
  return (
    <View
      accessibilityLabel={(user ? 'Bạn hỏi: ' : 'Trợ lý trả lời: ') + message.text}
      style={{
        alignSelf: user ? 'flex-end' : 'flex-start',
        maxWidth: '88%',
        gap: t.spacing.xs,
        paddingHorizontal: v5.space.lg,
        paddingVertical: t.spacing.md,
        borderRadius: v5.radius.card,
        backgroundColor: user ? v5.colors.primary : v5.colors.surface,
        borderWidth: user ? 0 : 1,
        borderColor: v5.colors.divider,
      }}
    >
      <Text selectable style={{ ...type.body, color: user ? v5.colors.surface : v5.colors.text }}>
        {message.text}
      </Text>
      {!user && !!message.dataGaps?.length && (
        <Text style={{ ...type.caption, color: v5.colors.warning }}>
          Chưa có dữ liệu: {message.dataGaps.join('; ')}
        </Text>
      )}
    </View>
  );
}
