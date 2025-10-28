import { ThemedText } from "@/components/themed-text";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

export default function DashboardScreen() {
  const [selectedFilter, setSelectedFilter] = useState("week");

  const stats = [
    { label: "Total Hazards", value: "24", color: "#1565C0", icon: "warning" },
    { label: "High Risk", value: "8", color: "#E74C3C", icon: "alert-circle" },
    { label: "Medium Risk", value: "12", color: "#F39C12", icon: "warning" },
    {
      label: "Low Risk",
      value: "4",
      color: "#27AE60",
      icon: "checkmark-circle",
    },
  ];

  const hazardData = {
    day: [
      { label: "6 AM", value: 2 },
      { label: "9 AM", value: 5 },
      { label: "12 PM", value: 8 },
      { label: "3 PM", value: 6 },
      { label: "6 PM", value: 4 },
      { label: "9 PM", value: 1 },
    ],
    week: [
      { label: "Mon", value: 8 },
      { label: "Tue", value: 12 },
      { label: "Wed", value: 6 },
      { label: "Thu", value: 15 },
      { label: "Fri", value: 9 },
      { label: "Sat", value: 3 },
      { label: "Sun", value: 2 },
    ],
    month: [
      { label: "Week 1", value: 25 },
      { label: "Week 2", value: 32 },
      { label: "Week 3", value: 18 },
      { label: "Week 4", value: 28 },
    ],
  };

  const currentData = hazardData[selectedFilter as keyof typeof hazardData];
  const maxValue = Math.max(...currentData.map((item) => item.value));

  const recentHazards = [
    {
      id: 1,
      title: "Exposed Electrical Wires",
      risk: "High",
      time: "2 hours ago",
    },
    { id: 2, title: "Slippery Surface", risk: "Medium", time: "4 hours ago" },
    { id: 3, title: "Unsecured Ladder", risk: "High", time: "6 hours ago" },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1565C0" />
      <LinearGradient
        colors={["#1565C0", "#1976D2", "#1E88E5"]}
        style={styles.headerGradient}
      >
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.headerLeft}>
              <Ionicons name="shield-checkmark" size={34} color="#fff" />
              <View style={styles.headerTextContainer}>
                <ThemedText type="title" style={styles.headerTitle}>
                  Safety Dashboard
                </ThemedText>
                <ThemedText style={styles.headerSubtitle}>
                  AI-Powered Hazard Management
                </ThemedText>
              </View>
            </View>
            <TouchableOpacity style={styles.notificationButton}>
              <Ionicons name="notifications" size={26} color="#fff" />
              <View style={styles.notificationBadge}>
                <ThemedText style={styles.badgeText}>3</ThemedText>
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.quickStats}>
            {[
              { label: "Total", value: 24 },
              { label: "High Risk", value: 8 },
              { label: "Medium", value: 12 },
            ].map((item, i) => (
              <View
                key={i}
                style={[
                  styles.quickStatItem,
                  i !== 2 && styles.quickStatDivider,
                ]}
              >
                <ThemedText style={styles.quickStatValue}>
                  {item.value}
                </ThemedText>
                <ThemedText style={styles.quickStatLabel}>
                  {item.label}
                </ThemedText>
              </View>
            ))}
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.scrollContainer}
      >
        {/* Modern Hazard Statistics Chart */}
        <View style={styles.chartSection}>
          <View style={styles.chartHeader}>
            <View style={styles.chartTitleContainer}>
              <View style={styles.chartIconContainer}>
                <Ionicons name="analytics" size={20} color="#1976D2" />
              </View>
              <View>
                <ThemedText type="subtitle" style={styles.chartTitle}>
                  Analysis
                </ThemedText>
                <ThemedText style={styles.chartSubtitle}>
                  {selectedFilter === "day"
                    ? "Today's Overview"
                    : selectedFilter === "week"
                    ? "Weekly Trends"
                    : "Monthly Analysis"}
                </ThemedText>
              </View>
            </View>
            <View style={styles.filterContainer}>
              {[
                { key: "week", label: "Week", icon: "calendar" },
                { key: "month", label: "Month", icon: "calendar-outline" },
              ].map((filter) => (
                <TouchableOpacity
                  key={filter.key}
                  style={[
                    styles.filterButton,
                    selectedFilter === filter.key && styles.activeFilterButton,
                  ]}
                  onPress={() => setSelectedFilter(filter.key)}
                >
                  <Ionicons
                    name={filter.icon as any}
                    size={14}
                    color={selectedFilter === filter.key ? "#fff" : "#666"}
                  />
                  <ThemedText
                    style={[
                      styles.filterText,
                      selectedFilter === filter.key && styles.activeFilterText,
                    ]}
                  >
                    {filter.label}
                  </ThemedText>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.chartContainer}>
            {/* Y-axis Labels */}
            <View style={styles.yAxisContainer}>
              {[0, 25, 50, 75, 100].map((value, index) => (
                <View key={index} style={styles.yAxisLine}>
                  <ThemedText style={styles.yAxisLabel}>
                    {Math.round((value / 100) * maxValue)}
                  </ThemedText>
                </View>
              ))}
            </View>

            {/* Modern Bar Chart */}
            <View style={styles.chartBars}>
              {currentData.map((item, index) => (
                <TouchableOpacity key={index} style={styles.barContainer}>
                  <View style={styles.barWrapper}>
                    <View
                      style={[
                        styles.bar,
                        {
                          height: (item.value / maxValue) * 120,
                          backgroundColor:
                            item.value === maxValue
                              ? "#FF6B35"
                              : index % 3 === 0
                              ? "#1976D2"
                              : index % 3 === 1
                              ? "#42A5F5"
                              : "#64B5F6",
                        },
                      ]}
                    />
                    <View style={styles.barValueContainer}>
                      <ThemedText style={styles.barValue}>
                        {item.value}
                      </ThemedText>
                    </View>
                  </View>
                  <ThemedText style={styles.barLabel}>{item.label}</ThemedText>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Recent Hazards - Modern List */}
        <View style={styles.hazardsSection}>
          <View style={styles.hazardsHeader}>
            <View style={styles.hazardsHeaderLeft}>
              <View style={styles.hazardsIconContainer}>
                <Ionicons name="time" size={18} color="#1976D2" />
              </View>
              <ThemedText type="subtitle" style={styles.hazardsTitle}>
                Recent Hazards
              </ThemedText>
            </View>
            <TouchableOpacity style={styles.viewAllButton}>
              <ThemedText style={styles.viewAllText}>View All</ThemedText>
              <Ionicons name="chevron-forward" size={16} color="#1976D2" />
            </TouchableOpacity>
          </View>

          <View style={styles.hazardsList}>
            {recentHazards.map((hazard, index) => (
              <TouchableOpacity key={hazard.id} style={styles.hazardItem}>
                <View style={styles.hazardItemLeft}>
                  <View
                    style={[
                      styles.hazardIndicator,
                      {
                        backgroundColor:
                          hazard.risk === "High"
                            ? "#E74C3C"
                            : hazard.risk === "Medium"
                            ? "#F39C12"
                            : "#27AE60",
                      },
                    ]}
                  />
                  <View style={styles.hazardContent}>
                    <ThemedText style={styles.hazardItemTitle}>
                      {hazard.title}
                    </ThemedText>
                    <ThemedText style={styles.hazardItemTime}>
                      {hazard.time}
                    </ThemedText>
                  </View>
                </View>
                <View
                  style={[
                    styles.hazardRiskTag,
                    {
                      backgroundColor:
                        hazard.risk === "High"
                          ? "#FFEBEE"
                          : hazard.risk === "Medium"
                          ? "#FFF3E0"
                          : "#E8F5E8",
                    },
                  ]}
                >
                  <ThemedText
                    style={[
                      styles.hazardRiskText,
                      {
                        color:
                          hazard.risk === "High"
                            ? "#E74C3C"
                            : hazard.risk === "Medium"
                            ? "#F39C12"
                            : "#27AE60",
                      },
                    ]}
                  >
                    {hazard.risk}
                  </ThemedText>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Quick Actions - Modern Grid */}
        <View style={styles.actionsSection}>
          <View style={styles.actionsHeader}>
            <View style={styles.actionsHeaderLeft}>
              <View style={styles.actionsIconContainer}>
                <Ionicons name="flash" size={18} color="#1976D2" />
              </View>
              <ThemedText type="subtitle" style={styles.actionsTitle}>
                Quick Actions
              </ThemedText>
            </View>
          </View>

          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionCard}>
              <LinearGradient
                colors={["#1976D2", "#42A5F5"]}
                style={styles.actionCardGradient}
              >
                <View style={styles.actionCardIcon}>
                  <Ionicons name="scan" size={24} color="#fff" />
                </View>
                <ThemedText style={styles.actionCardTitle}>
                  Scan Hazard
                </ThemedText>
                <ThemedText style={styles.actionCardSubtitle}>
                  AI Detection
                </ThemedText>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard}>
              <LinearGradient
                colors={["#FF6B35", "#FF8A65"]}
                style={styles.actionCardGradient}
              >
                <View style={styles.actionCardIcon}>
                  <Ionicons name="bar-chart" size={24} color="#fff" />
                </View>
                <ThemedText style={styles.actionCardTitle}>
                  Analytics
                </ThemedText>
                <ThemedText style={styles.actionCardSubtitle}>
                  View Reports
                </ThemedText>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard}>
              <LinearGradient
                colors={["#27AE60", "#2ECC71"]}
                style={styles.actionCardGradient}
              >
                <View style={styles.actionCardIcon}>
                  <Ionicons name="list" size={24} color="#fff" />
                </View>
                <ThemedText style={styles.actionCardTitle}>
                  Hazard List
                </ThemedText>
                <ThemedText style={styles.actionCardSubtitle}>
                  View All
                </ThemedText>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard}>
              <LinearGradient
                colors={["#9C27B0", "#BA68C8"]}
                style={styles.actionCardGradient}
              >
                <View style={styles.actionCardIcon}>
                  <Ionicons name="settings" size={24} color="#fff" />
                </View>
                <ThemedText style={styles.actionCardTitle}>Settings</ThemedText>
                <ThemedText style={styles.actionCardSubtitle}>
                  Configure
                </ThemedText>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f6fa" },
  headerGradient: { paddingTop: 60, paddingBottom: 24 },
  header: { paddingHorizontal: 20 },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  headerLeft: { flexDirection: "row", alignItems: "center", flex: 1 },
  headerTextContainer: { marginLeft: 10 },
  headerTitle: { fontSize: 26, fontWeight: "bold", color: "#fff" },
  headerSubtitle: { fontSize: 13, color: "#E3F2FD" },
  notificationButton: { padding: 8, position: "relative" },
  notificationBadge: {
    position: "absolute",
    top: 2,
    right: 4,
    backgroundColor: "#E53935",
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: { color: "#fff", fontSize: 11, fontWeight: "bold" },
  quickStats: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 16,
    paddingVertical: 14,
    justifyContent: "space-around",
    marginBottom: 20,
  },
  quickStatItem: { alignItems: "center", flex: 1 },
  quickStatDivider: {
    borderRightWidth: 1,
    borderRightColor: "rgba(255,255,255,0.3)",
  },
  quickStatValue: { color: "#fff", fontSize: 22, fontWeight: "bold" },
  quickStatLabel: { color: "#E3F2FD", fontSize: 12 },
  scrollContainer: {
    flex: 1,
    marginTop: -20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: "#F5F6FA",
  },
  chartSection: {
    margin: 20,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 14,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
    // elevation: 8,
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },
  chartHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
    alignItems: "flex-start",
  },
  chartTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  chartIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#E3F2FD",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  chartTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: 2,
  },
  chartSubtitle: {
    fontSize: 10,
    color: "#666",
    fontWeight: "500",
  },
  filterContainer: {
    flexDirection: "row",
    backgroundColor: "#F8F9FA",
    borderRadius: 12,
    padding: 4,
    borderWidth: 1,
    borderColor: "#E9ECEF",
  },
  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginHorizontal: 2,
  },
  activeFilterButton: {
    backgroundColor: "#1976D2",
    shadowColor: "#1976D2",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  filterText: {
    fontSize: 10,
    color: "#666",
    fontWeight: "600",
    marginLeft: 4,
  },
  activeFilterText: {
    color: "#fff",
    fontWeight: "700",
  },
  chartContainer: {
    height: 200,
    flexDirection: "row",
    marginBottom: 20,
  },
  yAxisContainer: {
    width: 40,
    justifyContent: "space-between",
    paddingRight: 8,
  },
  yAxisLine: {
    height: 40,
    justifyContent: "center",
    alignItems: "flex-end",
  },
  yAxisLabel: {
    fontSize: 10,
    color: "#999",
    fontWeight: "500",
  },
  chartBars: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    paddingHorizontal: 4,
  },
  barContainer: {
    flex: 1,
    alignItems: "center",
    marginHorizontal: 2,
  },
  barWrapper: {
    alignItems: "center",
    justifyContent: "flex-end",
    height: 140,
    position: "relative",
    width: "100%",
  },
  bar: {
    width: 24,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: "#1976D2",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  barValueContainer: {
    position: "absolute",
    top: -20,
    backgroundColor: "#fff",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E9ECEF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  barValue: {
    fontSize: 10,
    color: "#1976D2",
    fontWeight: "700",
  },
  barLabel: {
    fontSize: 11,
    color: "#666",
    fontWeight: "600",
    marginTop: 6,
    textAlign: "center",
  },
  chartSummary: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
  },
  summaryItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  summaryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  summaryText: {
    fontSize: 13,
    color: "#666",
    fontWeight: "600",
  },
  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  statCard: {
    width: "48%",
    borderRadius: 14,
    overflow: "hidden",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    elevation: 2,
  },
  statGradient: { padding: 16 },
  statHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
    alignItems: "center",
  },
  statValue: { fontSize: 22, fontWeight: "bold" },
  statLabel: { fontSize: 14, color: "#666" },
  // Modern Hazards Section
  hazardsSection: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  hazardsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  hazardsHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  hazardsIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#E3F2FD",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  hazardsTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1A1A1A",
  },
  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: "#F8F9FA",
  },
  viewAllText: {
    fontSize: 13,
    color: "#1976D2",
    fontWeight: "600",
    marginRight: 4,
  },
  hazardsList: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 2,
  },
  hazardItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  hazardItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  hazardIndicator: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginRight: 12,
  },
  hazardContent: {
    flex: 1,
  },
  hazardItemTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 2,
  },
  hazardItemTime: {
    fontSize: 12,
    color: "#666",
  },
  hazardRiskTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  hazardRiskText: {
    fontSize: 11,
    fontWeight: "600",
  },

  // Modern Actions Section
  actionsSection: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  actionsHeader: {
    marginBottom: 16,
  },
  actionsHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionsIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#E3F2FD",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  actionsTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1A1A1A",
  },
  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  actionCard: {
    width: "48%",
    marginBottom: 12,
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 4,
  },
  actionCardGradient: {
    padding: 16,
    alignItems: "center",
    minHeight: 100,
    justifyContent: "center",
  },
  actionCardIcon: {
    marginBottom: 8,
  },
  actionCardTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 2,
    textAlign: "center",
  },
  actionCardSubtitle: {
    fontSize: 11,
    color: "rgba(255, 255, 255, 0.8)",
    textAlign: "center",
  },
});
