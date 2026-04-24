// Map project categories to display emojis
export function getCategoryEmoji(category: string): string {
  const emojiMap: Record<string, string> = {
    FinTech: "💰",
    AgriTech: "🌾",
    Enterprise: "🏢",
    "Health & Fitness": "💪",
    "E-Commerce": "🛒",
    Communication: "💬",
  };
  return emojiMap[category] || "📱";
}
