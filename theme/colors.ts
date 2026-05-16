export function getThemeColors(theme: "night" | "serene") {
  const isNight = theme === "night";

  return {
    isNight,

    background: isNight ? "#05000D" : "#F7F3EE",

    card: isNight ? "#150520" : "#FFFFFF",

    cardSoft: isNight ? "#21102F" : "#EFE7DE",

    text: isNight ? "#FFFFFF" : "#1F1A17",

    muted: isNight ? "#B9A7D8" : "#7A6F67",

    accent: isNight ? "#8B5CF6" : "#1F1A17",

    accentText: "#FFFFFF",

    chip: isNight ? "#2B1046" : "#E9DFD4",

    iconBubble: isNight ? "#2B1046" : "#EFE7DE",

    danger: isNight ? "#3A1229" : "#F3D8D8",

    dangerText: isNight ? "#FFB4C8" : "#8B1E2D",
  };
}
