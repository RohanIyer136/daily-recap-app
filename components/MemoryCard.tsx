import { Image, Pressable, Text, View } from "react-native";

type MemoryCardProps = {
  photoUri: string;
  time: string;
  icon: string;
  title: string;
  subtitle: string;
  colors: any;
  isReviewingPost: boolean;
  onHide?: () => void;
};

export function MemoryCard({
  photoUri,
  time,
  icon,
  title,
  subtitle,
  colors,
  isReviewingPost,
  onHide,
}: MemoryCardProps) {
  return (
    <View style={{ marginBottom: 30 }}>
      <View
        style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}
      >
        <View
          style={{
            width: 42,
            height: 42,
            borderRadius: 21,
            backgroundColor: colors.iconBubble,
            alignItems: "center",
            justifyContent: "center",
            marginRight: 12,
          }}
        >
          <Text style={{ fontSize: 20 }}>{icon}</Text>
        </View>

        <View>
          <Text style={{ color: colors.muted, fontSize: 14 }}>{time}</Text>
          <Text
            style={{
              color: colors.text,
              fontSize: 21,
              fontWeight: "800",
              marginTop: 2,
            }}
          >
            {title}
          </Text>
        </View>
      </View>

      <Text
        style={{
          color: colors.muted,
          fontSize: 15,
          lineHeight: 22,
          marginBottom: 12,
        }}
      >
        {subtitle}
      </Text>

      <Image
        source={{ uri: photoUri }}
        style={{
          width: "100%",
          height: 250,
          borderRadius: 26,
          backgroundColor: colors.cardSoft,
        }}
        resizeMode="cover"
      />

      {isReviewingPost && (
        <Pressable
          onPress={onHide}
          style={{
            backgroundColor: colors.danger,
            paddingVertical: 13,
            borderRadius: 16,
            alignItems: "center",
            marginTop: 12,
          }}
        >
          <Text style={{ color: colors.dangerText, fontWeight: "800" }}>
            Hide from Post
          </Text>
        </Pressable>
      )}
    </View>
  );
}
