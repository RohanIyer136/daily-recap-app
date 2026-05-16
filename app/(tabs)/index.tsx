import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { ActionButton } from "../../components/ActionButton";
import { EmptyState } from "../../components/EmptyState";
import { MemoryCard } from "../../components/MemoryCard";
import { ThemeToggle } from "../../components/ThemeToggle";
import { momentLabels } from "../../data/mockMoments";
import { getThemeColors } from "../../theme/colors";
import { PickedPhoto, pickPhotosFromLibrary } from "../../utils/photoHelpers";

type ThemeMode = "night" | "serene";

export default function HomeScreen() {
  const [theme, setTheme] = useState<ThemeMode>("night");
  const [originalPhotos, setOriginalPhotos] = useState<PickedPhoto[]>([]);
  const [sharedPhotos, setSharedPhotos] = useState<PickedPhoto[]>([]);
  const [isReviewingPost, setIsReviewingPost] = useState(false);

  const colors = getThemeColors(theme);
  const visiblePhotos = isReviewingPost ? sharedPhotos : originalPhotos;

  async function pickTodayPhotos() {
    const picked = await pickPhotosFromLibrary();

    if (!picked) return;

    setOriginalPhotos(picked);
    setSharedPhotos(picked);
    setIsReviewingPost(false);
  }

  function hideFromPost(indexToHide: number) {
    setSharedPhotos((current) =>
      current.filter((_, index) => index !== indexToHide),
    );
  }

  function toggleTheme() {
    setTheme(colors.isNight ? "serene" : "night");
  }

  function togglePostReview() {
    if (!isReviewingPost) {
      setSharedPhotos(originalPhotos);
    }

    setIsReviewingPost(!isReviewingPost);
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{
        padding: 24,
        paddingTop: 70,
        paddingBottom: 50,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 36,
        }}
      >
        <Text style={{ color: colors.muted, fontSize: 16 }}>
          {isReviewingPost ? "Share Preview" : "Today’s Memory"}
        </Text>

        <ThemeToggle
          isNight={colors.isNight}
          colors={colors}
          onToggle={toggleTheme}
        />
      </View>

      <Text
        style={{
          color: colors.text,
          fontSize: 42,
          fontWeight: "800",
          lineHeight: 48,
        }}
      >
        {isReviewingPost ? "Prepare your post" : "Your day is ready ✨"}
      </Text>

      <Text
        style={{
          color: colors.muted,
          fontSize: 18,
          lineHeight: 28,
          marginTop: 26,
          marginBottom: 28,
        }}
      >
        {isReviewingPost
          ? "Edit what others will see. Your private memory stays untouched."
          : "Build a calm recap from your real moments."}
      </Text>

      {!isReviewingPost && (
        <ActionButton
          label="Pick Today’s Photos"
          onPress={pickTodayPhotos}
          backgroundColor={colors.accent}
          textColor={colors.accentText}
          marginBottom={34}
        />
      )}

      <View
        style={{
          backgroundColor: colors.card,
          borderRadius: 32,
          padding: 24,
          shadowColor: "#000",
          shadowOpacity: colors.isNight ? 0 : 0.08,
          shadowRadius: 18,
          elevation: colors.isNight ? 0 : 4,
        }}
      >
        <Text
          style={{
            color: colors.text,
            fontSize: 30,
            fontWeight: "800",
            marginBottom: 8,
          }}
        >
          {isReviewingPost ? "Post Version" : "Rohan’s Day"}
        </Text>

        <Text
          style={{
            color: colors.muted,
            fontSize: 16,
            marginBottom: 28,
          }}
        >
          Thursday · {visiblePhotos.length} memories
        </Text>

        {visiblePhotos.length === 0 && (
          <EmptyState
            title={
              isReviewingPost
                ? "Nothing selected for post"
                : "No memories selected yet"
            }
            subtitle={
              isReviewingPost
                ? "Go back to your private memory and prepare a post again."
                : "Pick a few photos from today to preview your daily recap."
            }
            colors={colors}
          />
        )}

        {visiblePhotos.map((photo, index) => {
          const moment = momentLabels[index] ?? {
            time: "Later",
            icon: "✨",
            title: `Memory ${index + 1}`,
            subtitle: "Another piece of today",
          };

          return (
            <MemoryCard
              key={`${photo.uri}-${index}`}
              photoUri={photo.uri}
              time={moment.time}
              icon={moment.icon}
              title={moment.title}
              subtitle={moment.subtitle}
              colors={colors}
              isReviewingPost={isReviewingPost}
              onHide={() => hideFromPost(index)}
            />
          );
        })}
      </View>

      {originalPhotos.length > 0 && (
        <ActionButton
          label={isReviewingPost ? "Back to Private Memory" : "Prepare Post"}
          onPress={togglePostReview}
          backgroundColor={colors.accent}
          textColor={colors.accentText}
          marginTop={24}
        />
      )}

      {isReviewingPost && sharedPhotos.length > 0 && (
        <ActionButton
          label="Post Recap"
          onPress={() => alert("Post flow coming next 🚀")}
          backgroundColor={colors.cardSoft}
          textColor={colors.text}
          marginTop={14}
        />
      )}
    </ScrollView>
  );
}
