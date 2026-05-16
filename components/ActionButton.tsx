import { Pressable, Text } from "react-native";

type ActionButtonProps = {
  label: string;
  onPress: () => void;
  backgroundColor: string;
  textColor: string;
  marginTop?: number;
  marginBottom?: number;
};

export function ActionButton({
  label,
  onPress,
  backgroundColor,
  textColor,
  marginTop = 0,
  marginBottom = 0,
}: ActionButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor,
        paddingVertical: 18,
        borderRadius: 22,
        alignItems: "center",
        marginTop,
        marginBottom,
      }}
    >
      <Text style={{ color: textColor, fontSize: 18, fontWeight: "800" }}>
        {label}
      </Text>
    </Pressable>
  );
}
