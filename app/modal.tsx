import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function ModalScreen() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#05000D",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <Text
        style={{
          color: "#FFFFFF",
          fontSize: 32,
          fontWeight: "800",
          marginBottom: 16,
        }}
      >
        Memory Modal
      </Text>

      <Text
        style={{
          color: "#B9A7D8",
          fontSize: 16,
          textAlign: "center",
          lineHeight: 24,
          marginBottom: 30,
        }}
      >
        Future memory previews and post settings will appear here.
      </Text>

      <Link
        href="/"
        dismissTo
        style={{
          backgroundColor: "#8B5CF6",
          paddingHorizontal: 22,
          paddingVertical: 14,
          borderRadius: 20,
        }}
      >
        <Text
          style={{
            color: "#FFFFFF",
            fontWeight: "800",
            fontSize: 16,
          }}
        >
          Back Home
        </Text>
      </Link>
    </View>
  );
}
