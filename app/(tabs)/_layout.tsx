import { Ionicons } from "@expo/vector-icons";
import { Tabs, useRouter } from "expo-router";
import React from "react";
import { Platform, StyleSheet, TouchableOpacity, View } from "react-native";

export default function TabLayout() {
  const router = useRouter(); // 👈 use router for navigation

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#1976d2",
        tabBarInactiveTintColor: "#999999",
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#ffffff",
          borderTopColor: "#e0e0e0",
          borderTopWidth: 1,
          height: 80,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "500",
          marginTop: 4,
        },
      }}
    >
      {/* Dashboard */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Dashboard",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "grid" : "grid-outline"}
              size={24}
              color={color}
            />
          ),
        }}
      />

      {/* Hazards */}
      <Tabs.Screen
        name="hazard-list"
        options={{
          title: "Hazards",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "warning" : "warning-outline"}
              size={24}
              color={color}
            />
          ),
        }}
      />

      {/* Floating Scan Button */}
      <Tabs.Screen
        name="upload"
        options={{
          title: "Scan",
          tabBarLabel: "",
          tabBarIcon: ({ focused }) => (
            <View style={styles.scanButtonContainer}>
              <TouchableOpacity
                style={styles.scanButton}
                activeOpacity={0.7}
                onPress={() => router.push("/upload")} // 👈 navigate manually
              >
                <Ionicons name="scan-outline" size={30} color="#fff" />
              </TouchableOpacity>
            </View>
          ),
        }}
      />

      {/* JHA */}
      <Tabs.Screen
        name="jha"
        options={{
          title: "JHA",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "document-text" : "document-text-outline"}
              size={24}
              color={color}
            />
          ),
        }}
      />

      {/* Profile */}
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "person" : "person-outline"}
              size={24}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  scanButtonContainer: {
    position: "absolute",
    top: Platform.OS === "ios" ? -30 : -25,
    alignItems: "center",
    justifyContent: "center",
  },
  scanButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#0D47A1",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
});
