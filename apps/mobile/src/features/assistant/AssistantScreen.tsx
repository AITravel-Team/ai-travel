import { useEffect, useRef, useState, type ComponentRef } from 'react';
import {
  ActivityIndicator,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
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

  const quickPrompts = subject
    ? [
        `${subject} mở cửa lúc mấy giờ?`,
        `Giá vé tham quan ${subject} khoảng bao nhiêu?`,
        `Nên đi ${subject} vào buổi nào đẹp nhất?`,
        `Xung quanh ${subject} có chỗ ăn uống nào gần?`,
      ]
    : [
        'Ngũ Hành Sơn mở cửa mấy giờ và giá vé bao nhiêu?',
        'Gợi ý lịch trình 1 ngày tham quan ở Hội An',
        'Bảo tàng Điêu khắc Chăm vé vào cổng bao nhiêu?',
        'Chùa Linh Ứng Sơn Trà mở cửa giờ nào?',
      ];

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

  const submitText = (rawText: string) => {
    const text = rawText.trim();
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

  const send = () => submitText(draft);
  const lastIsUnanswered = messages.length > 0 && messages[messages.length - 1]!.role === 'user';

  const composer = signedIn && auth.chatApi && (
    <View
      style={{
        gap: t.spacing.sm,
        borderTopWidth: 1,
        borderTopColor: t.color.border.subtle,
        paddingTop: t.spacing.sm,
      }}
    >
      <TextField
        label="Câu hỏi của bạn"
        value={draft}
        onChangeText={setDraft}
        placeholder={
          subject
            ? `Ví dụ: ${subject} mở cửa lúc mấy giờ?`
            : 'Nhập câu hỏi về Đà Nẵng – Hội An...'
        }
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
      title="Trợ lý AI"
      subtitle={subject ? `Chủ đề: ${subject}` : 'Hỏi đáp thông minh · Đà Nẵng – Hội An'}
      onBack={onBack}
      scrollRef={scrollRef}
      actions={composer || undefined}
    >
      {/* Visual AI Banner */}
      <View
        style={{
          borderRadius: t.radius.readingSurface,
          overflow: 'hidden',
          backgroundColor: t.color.text.primary,
        }}
      >
        <ImageBackground
          source={require('../../assets/r2/chua-cau.png')}
          resizeMode="cover"
          style={{ padding: t.spacing.lg, gap: t.spacing.sm }}
        >
          <View
            pointerEvents="none"
            style={[
              StyleSheet.absoluteFill,
              { backgroundColor: t.color.text.primary, opacity: 0.65 },
            ]}
          />
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View
              style={{
                paddingHorizontal: t.spacing.sm,
                paddingVertical: t.spacing.xs,
                borderRadius: t.radius.readingSurface,
                backgroundColor: t.color.action.accent,
              }}
            >
              <Text style={{ ...type.caption, color: t.color.action.onAccent }}>
                ✦ TRỢ LÝ DU LỊCH AI
              </Text>
            </View>
            <View
              style={{
                paddingHorizontal: t.spacing.sm,
                paddingVertical: t.spacing.xs,
                borderRadius: t.radius.readingSurface,
                backgroundColor: t.color.surface.default,
              }}
            >
              <Text style={{ ...type.caption, color: t.color.text.primary }}>
                {pending ? 'Đang trả lời...' : signedIn ? 'Sẵn sàng' : 'Chưa đăng nhập'}
              </Text>
            </View>
          </View>
          <Text style={{ ...type.section, color: t.color.surface.default }}>
            {subject ? `Khám phá ${subject}` : 'Hỏi đáp tức thì về điểm đến'}
          </Text>
          <Text style={{ ...type.label, color: t.color.border.subtle }}>
            Tra cứu giờ mở cửa, giá vé ước tính và gợi ý trải nghiệm phù hợp.
          </Text>
        </ImageBackground>
      </View>

      {!auth.apiConfigured ? (
        <FeedbackBanner
          severity="info"
          message="Cần kết nối API"
          detail="Trợ lý cần máy chủ AI Travel. Bản đang chạy dữ liệu mẫu nên chưa hỏi được."
        />
      ) : auth.state.status === 'restoring' ? (
        <View
          accessibilityLabel="Đang kiểm tra đăng nhập"
          style={{ alignItems: 'center', padding: t.spacing.lg }}
        >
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

          {messages.length === 0 && (
            <Card>
              <View style={{ gap: t.spacing.sm }}>
                <Text style={{ ...type.bodyStrong, color: t.color.text.primary }}>
                  Gợi ý câu hỏi nhanh
                </Text>
                <Text style={{ ...type.label, color: t.color.text.secondary }}>
                  Chạm vào một chủ đề bên dưới để hỏi ngay hoặc tự nhập câu hỏi ở khung phía dưới.
                </Text>
                <View style={{ gap: t.spacing.sm }}>
                  {quickPrompts.map((prompt) => (
                    <Pressable
                      key={prompt}
                      accessibilityRole="button"
                      accessibilityLabel={prompt}
                      onPress={() => submitText(prompt)}
                      style={({ pressed }) => ({
                        minHeight: t.layout.controlMinHeight,
                        paddingHorizontal: t.spacing.md,
                        paddingVertical: t.spacing.sm,
                        borderRadius: t.radius.control,
                        borderWidth: 1,
                        borderColor: t.color.border.subtle,
                        backgroundColor: pressed
                          ? t.color.surface.selected
                          : t.color.surface.canvas,
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: t.spacing.sm,
                      })}
                    >
                      <Text style={{ ...type.label, color: t.color.text.primary, flex: 1 }}>
                        {prompt}
                      </Text>
                      <Text style={{ ...type.bodyStrong, color: t.color.action.primary }}>
                        ↗
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            </Card>
          )}

          {messages.map((m) => (
            <Bubble key={m.id} message={m} />
          ))}

          {pending && (
            <View
              accessibilityLiveRegion="polite"
              accessibilityLabel="Trợ lý đang trả lời"
              style={{
                alignSelf: 'flex-start',
                flexDirection: 'row',
                gap: t.spacing.sm,
                alignItems: 'center',
                paddingHorizontal: t.spacing.md,
                paddingVertical: t.spacing.sm,
                borderRadius: t.radius.readingSurface,
                backgroundColor: t.color.surface.default,
                borderWidth: 1,
                borderColor: t.color.border.subtle,
              }}
            >
              <ActivityIndicator color={v5.colors.primary} />
              <Text style={{ ...type.caption, color: t.color.text.secondary }}>
                Trợ lý AI đang soạn câu trả lời…
              </Text>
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

          <Text style={{ ...type.caption, color: t.color.text.secondary }}>
            Câu trả lời do AI tạo từ dữ liệu địa điểm của ứng dụng, có thể chưa chính xác. Hãy kiểm
            tra lại giá và giờ mở cửa trước khi đi. Cuộc trò chuyện không được lưu.
          </Text>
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
      }}
    >
      {!user && (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: t.spacing.xs }}>
          <View
            style={{
              width: 24,
              height: 24,
              borderRadius: t.radius.control,
              backgroundColor: t.color.action.accent,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ ...type.caption, color: t.color.action.onAccent }}>✦</Text>
          </View>
          <Text style={{ ...type.caption, color: t.color.text.secondary }}>AI Travel</Text>
        </View>
      )}
      <View
        style={{
          gap: t.spacing.xs,
          paddingHorizontal: t.spacing.md,
          paddingVertical: t.spacing.md,
          borderRadius: t.radius.readingSurface,
          backgroundColor: user ? t.color.action.primary : t.color.surface.default,
          borderWidth: user ? 0 : 1,
          borderColor: t.color.border.subtle,
        }}
      >
        <Text
          selectable
          style={{
            ...type.body,
            color: user ? t.color.surface.default : t.color.text.primary,
          }}
        >
          {message.text}
        </Text>
        {!user && !!message.dataGaps?.length && (
          <View
            style={{
              marginTop: t.spacing.xs,
              paddingHorizontal: t.spacing.sm,
              paddingVertical: t.spacing.xs,
              borderRadius: t.radius.control,
              backgroundColor: t.color.feedback.warning.surface,
            }}
          >
            <Text style={{ ...type.caption, color: t.color.feedback.warning.foreground }}>
              Chưa có dữ liệu: {message.dataGaps.join('; ')}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}
