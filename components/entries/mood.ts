export const MOOD_EMOJIS = ["😞", "😕", "😐", "🙂", "😄"] as const;

export function moodEmoji(moodScore: number | null): string | null {
  if (moodScore === null || moodScore < 1 || moodScore > MOOD_EMOJIS.length) {
    return null;
  }
  return MOOD_EMOJIS[moodScore - 1];
}
