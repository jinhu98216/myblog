/**
 * Calculate estimated reading time for mixed Chinese/English text
 */
export function calculateReadingTime(text: string): number {
  // Count CJK characters
  const cjkChars = (text.match(/[\u4e00-\u9fff\u3040-\u309f\u30a0-\u30ff]/g) || []).length
  // Count English words
  const englishWords = text.replace(/[\u4e00-\u9fff\u3040-\u309f\u30a0-\u30ff]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length > 0).length

  // Chinese: ~300 chars/min, English: ~200 words/min
  const minutes = cjkChars / 300 + englishWords / 200
  return Math.max(1, Math.ceil(minutes))
}
