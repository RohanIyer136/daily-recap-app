import { Pressable, Text } from "react-native";

type ThemeToggleProps = {
  isNight: boolean;
  colors: {
    chip: string;
    text: string;
  };
  onToggle: () => void;
};

export function ThemeToggle({ isNight, colors, onToggle }: ThemeToggleProps) {
  return (
    <Pressable
      onPress={onToggle}
      style={{
        backgroundColor: colors.chip,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 24,
      }}
    >
      <Text style={{ color: colors.text, fontWeight: "700" }}>
        {isNight ? "🌙 Night" : "☀️ Serene"}
      </Text>
    </Pressable>
  );
}
