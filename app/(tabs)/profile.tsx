import { ThemedText } from "@/components/themed-text";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

export default function ProfileScreen() {
  const router = useRouter();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);

  const userInfo = {
    name: "John Doe",
    email: "john@company.com",
    role: "Safety Manager",
    department: "Health & Safety",
    employeeId: "EMP-001",
    joinDate: "2023-01-15",
    phone: "+1 7272977850",
    location: "JAMASHEDPUR, IND",
    avatar: null,
  };

  const stats = [
    {
      label: "Hazards Reported",
      value: "24",
      icon: "warning" as const,
      color: "#FF6B6B",
      bgColor: "#FFEBEE",
      change: "+12%",
      changeType: "positive",
    },
    {
      label: "JHA Created",
      value: "12",
      icon: "document-text" as const,
      color: "#3498DB",
      bgColor: "#EBF3FD",
      change: "+8%",
      changeType: "positive",
    },
    {
      label: "Safety Score",
      value: "95%",
      icon: "star" as const,
      color: "#F39C12",
      bgColor: "#FEF5E7",
      change: "+2%",
      changeType: "positive",
    },
    {
      label: "Days Active",
      value: "45",
      icon: "calendar" as const,
      color: "#27AE60",
      bgColor: "#E8F5E8",
      change: "Current",
      changeType: "neutral",
    },
  ];

  const achievements = [
    {
      title: "Safety Champion",
      description: "Top performer this month",
      icon: "trophy" as const,
      color: "#FFD700",
    },
    {
      title: "Perfect Attendance",
      description: "30 days streak",
      icon: "checkmark-circle" as const,
      color: "#27AE60",
    },
    {
      title: "Team Leader",
      description: "Led 5 safety initiatives",
      icon: "people" as const,
      color: "#3498DB",
    },
  ];

  const menuItems = [
    {
      title: "Edit Profile",
      icon: "person-circle" as const,
      action: () =>
        Alert.alert("Edit Profile", "Profile editing feature coming soon!"),
      hasArrow: true,
    },
    {
      title: "Account Settings",
      icon: "settings" as const,
      action: () => Alert.alert("Settings", "Settings feature coming soon!"),
      hasArrow: true,
    },
    {
      title: "Notifications",
      icon: "notifications" as const,
      action: () => setNotificationsEnabled(!notificationsEnabled),
      hasToggle: true,
      toggleValue: notificationsEnabled,
    },
    {
      title: "Dark Mode",
      icon: "moon" as const,
      action: () => setDarkModeEnabled(!darkModeEnabled),
      hasToggle: true,
      toggleValue: darkModeEnabled,
    },
    {
      title: "Privacy & Security",
      icon: "shield-checkmark" as const,
      action: () => Alert.alert("Privacy", "Privacy settings coming soon!"),
      hasArrow: true,
    },
    {
      title: "Help & Support",
      icon: "help-circle" as const,
      action: () => Alert.alert("Help", "Help & Support feature coming soon!"),
      hasArrow: true,
    },
    {
      title: "About",
      icon: "information-circle" as const,
      action: () => Alert.alert("About", "AI Hazard Detection App v1.0.0"),
      hasArrow: true,
    },
  ];

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => router.push("/welcome"),
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1565C0" />

      {/* Professional Header */}
      <LinearGradient
        colors={["#1565C0", "#1976D2", "#1E88E5"]}
        style={styles.headerGradient}
      >
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.headerCenter}>
              <ThemedText type="title" style={styles.headerTitle}>
                Profile
              </ThemedText>
              <ThemedText style={styles.headerSubtitle}>
                Manage your account and preferences
              </ThemedText>
            </View>
            <TouchableOpacity style={styles.headerActionButton}>
              <Ionicons name="settings" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Overview */}
        <View style={styles.profileSection}>
          <View style={styles.profileHeader}>
            <View style={styles.avatarContainer}>
              <Ionicons name="person" size={40} color="#1565C0" />
            </View>
            <View style={styles.profileInfo}>
              <ThemedText style={styles.userName}>{userInfo.name}</ThemedText>
              <ThemedText style={styles.userRole}>{userInfo.role}</ThemedText>
              <ThemedText style={styles.userDepartment}>
                {userInfo.department}
              </ThemedText>
            </View>
            <TouchableOpacity style={styles.editButton}>
              <Ionicons name="create" size={20} color="#1565C0" />
            </TouchableOpacity>
          </View>

          <View style={styles.userDetails}>
            <View style={styles.detailRow}>
              <View style={styles.detailItem}>
                <Ionicons name="mail" size={16} color="#666" />
                <ThemedText style={styles.detailValue}>
                  {userInfo.email}
                </ThemedText>
              </View>
            </View>
            <View style={styles.detailRow}>
              <View style={styles.detailItem}>
                <Ionicons name="call" size={16} color="#666" />
                <ThemedText style={styles.detailValue}>
                  {userInfo.phone}
                </ThemedText>
              </View>
              <View style={styles.detailItem}>
                <Ionicons name="location" size={16} color="#666" />
                <ThemedText style={styles.detailValue}>
                  {userInfo.location}
                </ThemedText>
              </View>
            </View>
            <View style={styles.detailRow}>
              <View style={styles.detailItem}>
                <Ionicons name="card" size={16} color="#666" />
                <ThemedText style={styles.detailValue}>
                  {userInfo.employeeId}
                </ThemedText>
              </View>
              <View style={styles.detailItem}>
                <Ionicons name="calendar" size={16} color="#666" />
                <ThemedText style={styles.detailValue}>
                  {userInfo.joinDate}
                </ThemedText>
              </View>
            </View>
          </View>
        </View>

        {/* Statistics */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconContainer}>
              <Ionicons name="analytics" size={20} color="#1976D2" />
            </View>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Performance Statistics
            </ThemedText>
          </View>
          <View style={styles.statsContainer}>
            {stats.map((stat, index) => (
              <View key={index} style={styles.statCard}>
                <View
                  style={[
                    styles.statIconContainer,
                    { backgroundColor: stat.bgColor },
                  ]}
                >
                  <Ionicons name={stat.icon} size={20} color={stat.color} />
                </View>
                <ThemedText style={styles.statValue}>{stat.value}</ThemedText>
                <ThemedText style={styles.statLabel}>{stat.label}</ThemedText>
                <View style={styles.statChange}>
                  <Ionicons
                    name={
                      stat.changeType === "positive" ? "trending-up" : "remove"
                    }
                    size={12}
                    color={stat.changeType === "positive" ? "#27AE60" : "#666"}
                  />
                  <ThemedText
                    style={[
                      styles.changeText,
                      {
                        color:
                          stat.changeType === "positive" ? "#27AE60" : "#666",
                      },
                    ]}
                  >
                    {stat.change}
                  </ThemedText>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconContainer}>
              <Ionicons name="trophy" size={20} color="#FFD700" />
            </View>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Achievements
            </ThemedText>
          </View>
          <View style={styles.achievementsContainer}>
            {achievements.map((achievement, index) => (
              <View key={index} style={styles.achievementCard}>
                <View style={styles.achievementIcon}>
                  <Ionicons
                    name={achievement.icon}
                    size={24}
                    color={achievement.color}
                  />
                </View>
                <View style={styles.achievementContent}>
                  <ThemedText style={styles.achievementTitle}>
                    {achievement.title}
                  </ThemedText>
                  <ThemedText style={styles.achievementDescription}>
                    {achievement.description}
                  </ThemedText>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconContainer}>
              <Ionicons name="settings" size={20} color="#1976D2" />
            </View>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Account Settings
            </ThemedText>
          </View>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={item.action}
            >
              <View style={styles.menuItemLeft}>
                <View style={styles.menuItemIcon}>
                  <Ionicons name={item.icon} size={20} color="#1976D2" />
                </View>
                <ThemedText style={styles.menuItemText}>
                  {item.title}
                </ThemedText>
              </View>
              {item.hasToggle ? (
                <View
                  style={[
                    styles.toggle,
                    item.toggleValue && styles.toggleActive,
                  ]}
                >
                  <View
                    style={[
                      styles.toggleThumb,
                      item.toggleValue && styles.toggleThumbActive,
                    ]}
                  />
                </View>
              ) : item.hasArrow ? (
                <Ionicons name="chevron-forward" size={16} color="#1976D2" />
              ) : null}
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconContainer}>
              <Ionicons name="flash" size={20} color="#1976D2" />
            </View>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Quick Actions
            </ThemedText>
          </View>
          <View style={styles.actionsContainer}>
            <TouchableOpacity style={styles.actionButton}>
              <LinearGradient
                colors={["#1976D2", "#42A5F5"]}
                style={styles.actionButtonGradient}
              >
                <Ionicons name="bar-chart" size={20} color="#fff" />
                <ThemedText style={styles.actionText}>View Reports</ThemedText>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <LinearGradient
                colors={["#27AE60", "#2ECC71"]}
                style={styles.actionButtonGradient}
              >
                <Ionicons name="download" size={20} color="#fff" />
                <ThemedText style={styles.actionText}>Export Data</ThemedText>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LinearGradient
            colors={["#E74C3C", "#C0392B"]}
            style={styles.logoutButtonGradient}
          >
            <Ionicons name="log-out" size={20} color="#fff" />
            <ThemedText style={styles.logoutText}>Logout</ThemedText>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F6FA",
  },
  headerGradient: {
    paddingTop: 60,
    paddingBottom: 50,
  },
  header: {
    paddingHorizontal: 20,
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerCenter: {
    flex: 1,
    alignItems: "center",
    marginHorizontal: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#E3F2FD",
  },
  headerActionButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  scrollContainer: {
    flex: 1,
    marginTop: -20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: "#F5F6FA",
  },
  profileSection: {
    margin: 20,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  profileHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  avatarContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#E3F2FD",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: 4,
  },
  userRole: {
    fontSize: 16,
    color: "#1976D2",
    fontWeight: "600",
    marginBottom: 2,
  },
  userDepartment: {
    fontSize: 14,
    color: "#666",
  },
  editButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#E3F2FD",
    justifyContent: "center",
    alignItems: "center",
  },
  userDetails: {
    borderTopWidth: 1,
    borderTopColor: "#E9ECEF",
    paddingTop: 16,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  detailValue: {
    marginLeft: 8,
    fontSize: 14,
    color: "#333",
    fontWeight: "500",
  },
  section: {
    margin: 20,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#E3F2FD",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1A1A1A",
  },
  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  statCard: {
    width: "48%",
    backgroundColor: "#F8F9FA",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E9ECEF",
  },
  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
    marginBottom: 4,
  },
  statChange: {
    flexDirection: "row",
    alignItems: "center",
  },
  changeText: {
    fontSize: 11,
    fontWeight: "600",
    marginLeft: 2,
  },
  achievementsContainer: {
    marginTop: 8,
  },
  achievementCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F9FA",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E9ECEF",
  },
  achievementIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#FFF3E0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A1A1A",
    marginBottom: 2,
  },
  achievementDescription: {
    fontSize: 14,
    color: "#666",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E9ECEF",
  },
  menuItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  menuItemIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#E3F2FD",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  menuItemText: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  toggle: {
    width: 44,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#E9ECEF",
    justifyContent: "center",
    paddingHorizontal: 2,
  },
  toggleActive: {
    backgroundColor: "#1976D2",
  },
  toggleThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "white",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  toggleThumbActive: {
    transform: [{ translateX: 20 }],
  },
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  actionButton: {
    flex: 1,
    borderRadius: 12,
    overflow: "hidden",
    marginHorizontal: 4,
  },
  actionButtonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 12,
  },
  actionText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 8,
  },
  logoutButton: {
    margin: 20,
    marginBottom: 40,
    borderRadius: 12,
    overflow: "hidden",
  },
  logoutButtonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    marginLeft: 8,
  },
});
