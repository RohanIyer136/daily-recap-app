import { Text, View } from "react-native";

export default function ExploreScreen() {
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
      <Text style={{ color: "#FFFFFF", fontSize: 28, fontWeight: "800" }}>
        Memories
      </Text>

      <Text
        style={{
          color: "#B9A7D8",
          fontSize: 16,
          marginTop: 12,
          textAlign: "center",
          lineHeight: 24,
        }}
      >
        Your saved recaps will live here soon.
      </Text>
    </View>
  );
}
