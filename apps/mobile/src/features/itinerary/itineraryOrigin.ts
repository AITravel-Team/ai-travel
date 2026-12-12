// Only infer origins encoded by the current server or verified local presentation metadata.
export type ArchivedOrigin = 'gemini' | 'groq' | 'algorithm';

export function itineraryOrigin(
  id: string,
  hasServerValidation = false,
  archivedOrigin?: ArchivedOrigin,
) {
  if (archivedOrigin === 'algorithm' || id.startsWith('fallback-sample-'))
    return 'Thuật toán dự phòng · Không phải kết quả AI';
  if (archivedOrigin === 'groq' || id.startsWith('groq-')) return 'Đề xuất bởi Groq';
  if (archivedOrigin === 'gemini' || hasServerValidation) return 'Đề xuất bởi Gemini';
  return 'Lịch trình đã lưu · Chưa có thông tin nguồn tạo';
}
