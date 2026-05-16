import { Text, View } from "react-native";

type EmptyStateProps = {
  title: string;
  subtitle: string;
  colors: any;
};

export function EmptyState({ title, subtitle, colors }: EmptyStateProps) {
  return (
    <View
      style={{
        backgroundColor: colors.cardSoft,
        borderRadius: 24,
        padding: 24,
      }}
    >
      <Text
        style={{
          color: colors.text,
          fontSize: 20,
          fontWeight: "700",
          marginBottom: 8,
        }}
      >
        {title}
      </Text>

      <Text
        style={{
          color: colors.muted,
          fontSize: 15,
          lineHeight: 22,
        }}
      >
        {subtitle}
      </Text>
    </View>
  );
}
