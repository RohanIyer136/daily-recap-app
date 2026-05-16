import { Tabs } from "expo-router";
import React from "react";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#8B5CF6",
        tabBarInactiveTintColor: "#8A8178",
        tabBarStyle: {
          backgroundColor: "#05000D",
          borderTopColor: "#21102F",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Today",
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: "Memories",
        }}
      />
    </Tabs>
  );
}
