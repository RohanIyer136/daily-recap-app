import { Pressable, Text } from "react-native";

type ThemeMode = "night" | "serene";

type ThemeToggleProps = {
  mode: ThemeMode;
  onChange: (mode: ThemeMode) => void;
  colors: {
    chip: string;
    text: string;
  };
};

export function ThemeToggle({ mode, onChange, colors }: ThemeToggleProps) {
  const isNight = mode === "night";
  const nextMode = isNight ? "serene" : "night";
  const label = isNight ? "🌙 Night" : "☀️ Serene";

  return (
    <Pressable
      onPress={() => onChange(nextMode)}
      style={{
        backgroundColor: colors.chip,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 24,
      }}
    >
      <Text style={{ color: colors.text, fontWeight: "700" }}>{label}</Text>
    </Pressable>
  );
}
