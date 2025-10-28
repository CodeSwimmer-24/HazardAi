import { ThemedText } from "@/components/themed-text";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function HazardListScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  const hazards = [
    {
      id: 1,
      title: "Exposed Electrical Wires",
      location: "Building A - Floor 2 - Room 205",
      risk: "High",
      severity: "Critical",
      status: "Open",
      date: "2024-01-15",
      description:
        "Electrical wires exposed in the hallway, potential electrocution hazard",
      detectedHazard: "Electrical Hazard",
      typeOfDamage: [
        "Fatal",
        "Lost time injury",
        "Property damage",
        "Dangerous occurrence",
      ],
      recommendations: [
        "Immediately secure the electrical wires",
        "Place warning signs for wet surface",
        "Contact maintenance team",
        "Conduct electrical safety training",
        "Implement lockout/tagout procedures",
      ],
      responsibleDepartment: "Electrical Maintenance",
      safetySupervisor: "John Smith (Safety Officer)",
      image: null,
    },
    {
      id: 2,
      title: "Slippery Surface",
      location: "Building B - Entrance - Main Lobby",
      risk: "Medium",
      severity: "High",
      status: "In Progress",
      date: "2024-01-14",
      description: "Wet floor near the main entrance, slip hazard",
      detectedHazard: "Slip Hazard",
      typeOfDamage: ["Lost time injury", "First aid case", "Near miss"],
      recommendations: [
        "Place warning signs immediately",
        "Clean and dry the surface",
        "Identify source of moisture",
        "Implement regular cleaning schedule",
      ],
      responsibleDepartment: "Facilities Management",
      safetySupervisor: "Sarah Johnson (Facilities Manager)",
      image: null,
    },
    {
      id: 3,
      title: "Unsecured Ladder",
      location: "Building C - Maintenance - Storage Room",
      risk: "High",
      severity: "Critical",
      status: "Open",
      date: "2024-01-13",
      description: "Ladder not properly secured, fall hazard",
      detectedHazard: "Fall Hazard",
      typeOfDamage: [
        "Fatal",
        "Lost time injury",
        "Permanent disability",
        "Dangerous occurrence",
      ],
      recommendations: [
        "Secure ladder immediately",
        "Implement ladder safety protocols",
        "Train staff on proper ladder usage",
        "Regular safety inspections",
      ],
      responsibleDepartment: "Maintenance",
      safetySupervisor: "Mike Wilson (Maintenance Supervisor)",
      image: null,
    },
    {
      id: 4,
      title: "Blocked Emergency Exit",
      location: "Building A - Floor 1 - Emergency Exit",
      risk: "High",
      severity: "Critical",
      status: "Resolved",
      date: "2024-01-12",
      description: "Emergency exit blocked by storage boxes",
      detectedHazard: "Fire Safety Hazard",
      typeOfDamage: ["Fatal", "Lost time injury", "Property damage"],
      recommendations: [
        "Remove blocking items immediately",
        "Implement clear exit policy",
        "Regular emergency exit inspections",
        "Staff training on emergency procedures",
      ],
      responsibleDepartment: "Safety & Security",
      safetySupervisor: "Lisa Brown (Safety Coordinator)",
      image: null,
    },
    {
      id: 5,
      title: "Chemical Spill",
      location: "Building B - Lab - Chemistry Lab",
      risk: "Medium",
      severity: "High",
      status: "In Progress",
      date: "2024-01-11",
      description: "Small chemical spill in laboratory area",
      detectedHazard: "Chemical Hazard",
      typeOfDamage: ["Lost time injury", "First aid case", "Property damage"],
      recommendations: [
        "Evacuate area immediately",
        "Contact hazmat team",
        "Proper cleanup procedures",
        "Review chemical handling protocols",
      ],
      responsibleDepartment: "Laboratory Safety",
      safetySupervisor: "Dr. Robert Green (Lab Safety Officer)",
      image: null,
    },
  ];

  const filters = ["All", "High", "Medium", "Low", "Open", "Resolved"];

  const filteredHazards = hazards.filter((hazard) => {
    const matchesSearch =
      hazard.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hazard.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      selectedFilter === "All" ||
      hazard.risk === selectedFilter ||
      hazard.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "High":
        return "#FF6B6B";
      case "Medium":
        return "#FFB74D";
      case "Low":
        return "#81C784";
      default:
        return "#BDBDBD";
    }
  };

  const getRiskBackgroundColor = (risk: string) => {
    switch (risk) {
      case "High":
        return "#FFEBEE";
      case "Medium":
        return "#FFF3E0";
      case "Low":
        return "#E8F5E8";
      default:
        return "#F5F5F5";
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Critical":
        return "#E53E3E";
      case "High":
        return "#DD6B20";
      case "Medium":
        return "#D69E2E";
      case "Low":
        return "#38A169";
      default:
        return "#718096";
    }
  };

  const getSeverityBackgroundColor = (severity: string) => {
    switch (severity) {
      case "Critical":
        return "#FED7D7";
      case "High":
        return "#FED7CC";
      case "Medium":
        return "#FEF5E7";
      case "Low":
        return "#C6F6D5";
      default:
        return "#F7FAFC";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Open":
        return "#E53E3E";
      case "In Progress":
        return "#DD6B20";
      case "Resolved":
        return "#38A169";
      default:
        return "#718096";
    }
  };

  const getStatusBackgroundColor = (status: string) => {
    switch (status) {
      case "Open":
        return "#FED7D7";
      case "In Progress":
        return "#FED7CC";
      case "Resolved":
        return "#C6F6D5";
      default:
        return "#F7FAFC";
    }
  };

  const handleHazardPress = (hazard: any) => {
    // Navigate to hazard details page
    router.push({
      pathname: "/hazard-details",
      params: { hazardId: hazard.id },
    });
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
            <View style={styles.headerLeft}>
              <View style={styles.headerIconContainer}>
                <Ionicons name="list" size={28} color="#fff" />
              </View>
              <View>
                <ThemedText type="title" style={styles.headerTitle}>
                  Hazard Management
                </ThemedText>
                <ThemedText style={styles.headerSubtitle}>
                  Track and manage safety hazards
                </ThemedText>
              </View>
            </View>
            <TouchableOpacity style={styles.headerActionButton}>
              <Ionicons name="add" size={24} color="#fff" />
            </TouchableOpacity>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <ThemedText style={styles.statValue}>{hazards.length}</ThemedText>
              <ThemedText style={styles.statLabel}>Total</ThemedText>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <ThemedText style={styles.statValue}>
                {hazards.filter((h) => h.status === "Open").length}
              </ThemedText>
              <ThemedText style={styles.statLabel}>Open</ThemedText>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <ThemedText style={styles.statValue}>
                {hazards.filter((h) => h.risk === "High").length}
              </ThemedText>
              <ThemedText style={styles.statLabel}>High Risk</ThemedText>
            </View>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Search and Filters */}
        <View style={styles.searchSection}>
          <View style={styles.searchContainer}>
            <View style={styles.searchInputContainer}>
              <Ionicons name="search" size={20} color="#666" />
              <TextInput
                style={styles.searchInput}
                placeholder="Search hazards, locations, departments..."
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholderTextColor="#999"
              />
            </View>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filtersScroll}
          >
            <View style={styles.filterContainer}>
              {filters.map((filter) => (
                <TouchableOpacity
                  key={filter}
                  style={[
                    styles.filterButton,
                    selectedFilter === filter && styles.filterButtonActive,
                  ]}
                  onPress={() => setSelectedFilter(filter)}
                >
                  <ThemedText
                    style={[
                      styles.filterText,
                      selectedFilter === filter && styles.filterTextActive,
                    ]}
                  >
                    {filter}
                  </ThemedText>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Hazards List */}
        <View style={styles.hazardsList}>
          {filteredHazards.map((hazard) => (
            <TouchableOpacity
              key={hazard.id}
              style={styles.hazardCard}
              onPress={() => handleHazardPress(hazard)}
            >
              <View style={styles.hazardCardHeader}>
                <View style={styles.hazardCardLeft}>
                  <View
                    style={[
                      styles.hazardIndicator,
                      { backgroundColor: getRiskColor(hazard.risk) },
                    ]}
                  />
                  <View style={styles.hazardInfo}>
                    <ThemedText style={styles.hazardTitle}>
                      {hazard.title}
                    </ThemedText>
                    <ThemedText style={styles.hazardLocation}>
                      {hazard.location}
                    </ThemedText>
                  </View>
                </View>
                <View style={styles.hazardBadges}>
                  <View
                    style={[
                      styles.riskBadge,
                      {
                        backgroundColor: getRiskBackgroundColor(hazard.risk),
                        borderColor: getRiskColor(hazard.risk),
                        borderWidth: 1,
                      },
                    ]}
                  >
                    <ThemedText
                      style={[
                        styles.badgeText,
                        { color: getRiskColor(hazard.risk) },
                      ]}
                    >
                      {hazard.risk}
                    </ThemedText>
                  </View>
                  <View
                    style={[
                      styles.severityBadge,
                      {
                        backgroundColor: getSeverityBackgroundColor(
                          hazard.severity
                        ),
                        borderColor: getSeverityColor(hazard.severity),
                        borderWidth: 1,
                      },
                    ]}
                  >
                    <ThemedText
                      style={[
                        styles.badgeText,
                        { color: getSeverityColor(hazard.severity) },
                      ]}
                    >
                      {hazard.severity}
                    </ThemedText>
                  </View>
                </View>
              </View>

              <ThemedText style={styles.hazardDescription} numberOfLines={2}>
                {hazard.description}
              </ThemedText>

              <View style={styles.hazardCardFooter}>
                <View style={styles.hazardMeta}>
                  <View style={styles.hazardMetaItem}>
                    <Ionicons name="business" size={14} color="#666" />
                    <ThemedText style={styles.hazardMetaText}>
                      {hazard.responsibleDepartment}
                    </ThemedText>
                  </View>
                  <View style={styles.hazardMetaItem}>
                    <Ionicons name="person" size={14} color="#666" />
                    <ThemedText style={styles.hazardMetaText}>
                      {hazard.safetySupervisor.split(" ")[0]}{" "}
                      {hazard.safetySupervisor.split(" ")[1]}
                    </ThemedText>
                  </View>
                </View>
                <View style={styles.hazardActions}>
                  <View
                    style={[
                      styles.statusBadge,
                      {
                        backgroundColor: getStatusBackgroundColor(
                          hazard.status
                        ),
                        borderColor: getStatusColor(hazard.status),
                        borderWidth: 1,
                      },
                    ]}
                  >
                    <ThemedText
                      style={[
                        styles.badgeText,
                        { color: getStatusColor(hazard.status) },
                      ]}
                    >
                      {hazard.status}
                    </ThemedText>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color="#1976D2" />
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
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
    paddingBottom: 20,
  },
  header: {
    paddingHorizontal: 20,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  headerIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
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
  statsRow: {
    flexDirection: "row",
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    borderRadius: 12,
    padding: 16,
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#E3F2FD",
  },
  statDivider: {
    width: 1,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    marginHorizontal: 16,
  },
  scrollContainer: {
    flex: 1,
    marginTop: -20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: "#F5F6FA",
  },
  searchSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  searchContainer: {
    marginBottom: 16,
  },
  searchInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 7,
    paddingHorizontal: 12,
    paddingVertical: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: "#333",
  },
  filtersScroll: {
    marginBottom: 8,
  },
  filterContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#fff",
    marginRight: 8,
    borderWidth: 1,
    borderColor: "#E9ECEF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  filterButtonActive: {
    backgroundColor: "#1976D2",
    borderColor: "#1976D2",
  },
  filterText: {
    fontSize: 13,
    color: "#666",
    fontWeight: "600",
  },
  filterTextActive: {
    color: "white",
  },
  hazardsList: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  hazardCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },
  hazardCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  hazardCardLeft: {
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
  hazardInfo: {
    flex: 1,
  },
  hazardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: 4,
  },
  hazardLocation: {
    fontSize: 13,
    color: "#666",
  },
  hazardBadges: {
    flexDirection: "row",
    gap: 6,
  },
  riskBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  severityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "700",
  },
  hazardDescription: {
    fontSize: 14,
    color: "#555",
    lineHeight: 20,
    marginBottom: 12,
  },
  hazardCardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  hazardMeta: {
    flex: 1,
  },
  hazardMetaItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  hazardMetaText: {
    fontSize: 12,
    color: "#666",
    marginLeft: 6,
    fontWeight: "500",
  },
  hazardActions: {
    flexDirection: "row",
    alignItems: "center",
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 8,
  },
});
