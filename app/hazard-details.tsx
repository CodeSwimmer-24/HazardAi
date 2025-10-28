import { ThemedText } from "@/components/themed-text";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

export default function HazardDetailsScreen() {
  const router = useRouter();
  const { hazardId } = useLocalSearchParams();

  // Mock data - in real app, this would be fetched based on hazardId
  const hazard = {
    id: 1,
    title: "Exposed Electrical Wires",
    location: "Building A - Floor 2 - Room 205",
    risk: "High",
    severity: "Critical",
    status: "Open",
    date: "2024-01-15",
    description: "Electrical wires exposed in the hallway, potential electrocution hazard",
    detectedHazard: "Electrical Hazard",
    typeOfDamage: ["Fatal", "Lost time injury", "Property damage", "Dangerous occurrence"],
    recommendations: [
      "Immediately secure the electrical wires",
      "Place warning signs for wet surface",
      "Contact maintenance team",
      "Conduct electrical safety training",
      "Implement lockout/tagout procedures"
    ],
    responsibleDepartment: "Electrical Maintenance",
    safetySupervisor: "John Smith (Safety Officer)",
    image: null,
  };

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
        return "#E74C3C";
      case "In Progress":
        return "#F39C12";
      case "Resolved":
        return "#27AE60";
      default:
        return "#7f8c8d";
    }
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
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <View style={styles.headerCenter}>
              <ThemedText type="title" style={styles.headerTitle}>
                Hazard Details
              </ThemedText>
              <ThemedText style={styles.headerSubtitle}>
                Complete hazard information
              </ThemedText>
            </View>
            <TouchableOpacity style={styles.headerActionButton}>
              <Ionicons name="share" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Hazard Overview */}
        <View style={styles.overviewSection}>
          <View style={styles.hazardHeader}>
            <View style={styles.hazardHeaderLeft}>
              <View style={[
                styles.hazardIndicator,
                { backgroundColor: getRiskColor(hazard.risk) }
              ]} />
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
              <View style={[
                styles.riskBadge,
                { 
                  backgroundColor: getRiskBackgroundColor(hazard.risk),
                  borderColor: getRiskColor(hazard.risk),
                  borderWidth: 1,
                }
              ]}>
                <ThemedText style={[
                  styles.badgeText,
                  { color: getRiskColor(hazard.risk) }
                ]}>{hazard.risk}</ThemedText>
              </View>
              <View style={[
                styles.severityBadge,
                { 
                  backgroundColor: getSeverityBackgroundColor(hazard.severity),
                  borderColor: getSeverityColor(hazard.severity),
                  borderWidth: 1,
                }
              ]}>
                <ThemedText style={[
                  styles.badgeText,
                  { color: getSeverityColor(hazard.severity) }
                ]}>{hazard.severity}</ThemedText>
              </View>
            </View>
          </View>

          <ThemedText style={styles.hazardDescription}>
            {hazard.description}
          </ThemedText>
        </View>

        {/* AI Analysis Results */}
        <View style={styles.analysisSection}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconContainer}>
              <Ionicons name="analytics" size={20} color="#1976D2" />
            </View>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              AI Analysis Results
            </ThemedText>
          </View>

          <View style={styles.analysisGrid}>
            <View style={styles.analysisItem}>
              <ThemedText style={styles.analysisLabel}>Detected Hazard</ThemedText>
              <ThemedText style={styles.analysisValue}>{hazard.detectedHazard}</ThemedText>
            </View>
            <View style={styles.analysisItem}>
              <ThemedText style={styles.analysisLabel}>Severity Level</ThemedText>
              <View style={[
                styles.severityBadge,
                { 
                  backgroundColor: getSeverityBackgroundColor(hazard.severity),
                  borderColor: getSeverityColor(hazard.severity),
                  borderWidth: 1,
                }
              ]}>
                <ThemedText style={[
                  styles.badgeText,
                  { color: getSeverityColor(hazard.severity) }
                ]}>{hazard.severity}</ThemedText>
              </View>
            </View>
          </View>

          <View style={styles.damageSection}>
            <ThemedText style={styles.damageTitle}>Type of Damage</ThemedText>
            <View style={styles.damageContainer}>
              {hazard.typeOfDamage.map((damage, index) => (
                <View key={index} style={styles.damageItem}>
                  <Ionicons name="warning" size={16} color="#E74C3C" />
                  <ThemedText style={styles.damageText}>{damage}</ThemedText>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Recommendations */}
        <View style={styles.recommendationsSection}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconContainer}>
              <Ionicons name="checkmark-circle" size={20} color="#27AE60" />
            </View>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Recommendations
            </ThemedText>
          </View>

          <View style={styles.recommendationsList}>
            {hazard.recommendations.map((rec, index) => (
              <View key={index} style={styles.recommendationItem}>
                <View style={styles.recommendationNumber}>
                  <ThemedText style={styles.recommendationNumberText}>
                    {index + 1}
                  </ThemedText>
                </View>
                <ThemedText style={styles.recommendationText}>{rec}</ThemedText>
              </View>
            ))}
          </View>
        </View>

        {/* Responsibility & Location */}
        <View style={styles.responsibilitySection}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconContainer}>
              <Ionicons name="people" size={20} color="#1976D2" />
            </View>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Responsibility & Location
            </ThemedText>
          </View>

          <View style={styles.responsibilityGrid}>
            <View style={styles.responsibilityItem}>
              <View style={styles.responsibilityIcon}>
                <Ionicons name="business" size={20} color="#1976D2" />
              </View>
              <View style={styles.responsibilityContent}>
                <ThemedText style={styles.responsibilityLabel}>Department</ThemedText>
                <ThemedText style={styles.responsibilityValue}>
                  {hazard.responsibleDepartment}
                </ThemedText>
              </View>
            </View>

            <View style={styles.responsibilityItem}>
              <View style={styles.responsibilityIcon}>
                <Ionicons name="person" size={20} color="#1976D2" />
              </View>
              <View style={styles.responsibilityContent}>
                <ThemedText style={styles.responsibilityLabel}>Safety Supervisor</ThemedText>
                <ThemedText style={styles.responsibilityValue}>
                  {hazard.safetySupervisor}
                </ThemedText>
              </View>
            </View>

            <View style={styles.responsibilityItem}>
              <View style={styles.responsibilityIcon}>
                <Ionicons name="location" size={20} color="#1976D2" />
              </View>
              <View style={styles.responsibilityContent}>
                <ThemedText style={styles.responsibilityLabel}>Location</ThemedText>
                <ThemedText style={styles.responsibilityValue}>
                  {hazard.location}
                </ThemedText>
              </View>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionSection}>
          <TouchableOpacity style={styles.primaryActionButton}>
            <LinearGradient
              colors={["#1976D2", "#42A5F5"]}
              style={styles.actionButtonGradient}
            >
              <Ionicons name="checkmark" size={20} color="#fff" />
              <ThemedText style={styles.actionButtonText}>Mark as Resolved</ThemedText>
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.secondaryActions}>
            <TouchableOpacity style={styles.secondaryActionButton}>
              <Ionicons name="create" size={20} color="#1976D2" />
              <ThemedText style={styles.secondaryActionText}>Edit</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryActionButton}>
              <Ionicons name="share" size={20} color="#1976D2" />
              <ThemedText style={styles.secondaryActionText}>Share</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryActionButton}>
              <Ionicons name="download" size={20} color="#1976D2" />
              <ThemedText style={styles.secondaryActionText}>Export</ThemedText>
            </TouchableOpacity>
          </View>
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
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  headerCenter: {
    flex: 1,
    alignItems: "center",
    marginHorizontal: 16,
  },
  headerTitle: {
    fontSize: 20,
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
  overviewSection: {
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
  hazardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  hazardHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  hazardIndicator: {
    width: 4,
    height: 50,
    borderRadius: 2,
    marginRight: 12,
  },
  hazardInfo: {
    flex: 1,
  },
  hazardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: 4,
  },
  hazardLocation: {
    fontSize: 14,
    color: "#666",
  },
  hazardBadges: {
    flexDirection: "row",
    gap: 8,
  },
  riskBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  severityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "700",
  },
  hazardDescription: {
    fontSize: 15,
    color: "#555",
    lineHeight: 22,
  },
  analysisSection: {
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
    fontSize: 16,
    fontWeight: "700",
    color: "#1A1A1A",
  },
  analysisGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  analysisItem: {
    flex: 1,
    marginHorizontal: 8,
  },
  analysisLabel: {
    fontSize: 12,
    color: "#666",
    marginBottom: 4,
    fontWeight: "600",
  },
  analysisValue: {
    fontSize: 14,
    color: "#333",
    fontWeight: "600",
  },
  damageSection: {
    marginTop: 16,
  },
  damageTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: 12,
  },
  damageContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  damageItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF3E0",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: "#E74C3C",
  },
  damageText: {
    marginLeft: 6,
    fontSize: 12,
    color: "#E74C3C",
    fontWeight: "600",
  },
  recommendationsSection: {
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
  recommendationsList: {
    marginTop: 8,
  },
  recommendationItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  recommendationNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#27AE60",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    marginTop: 2,
  },
  recommendationNumberText: {
    color: "white",
    fontSize: 12,
    fontWeight: "700",
  },
  recommendationText: {
    flex: 1,
    fontSize: 14,
    color: "#555",
    lineHeight: 20,
  },
  responsibilitySection: {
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
  responsibilityGrid: {
    marginTop: 8,
  },
  responsibilityItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  responsibilityIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#E3F2FD",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  responsibilityContent: {
    flex: 1,
  },
  responsibilityLabel: {
    fontSize: 12,
    color: "#666",
    marginBottom: 2,
    fontWeight: "600",
  },
  responsibilityValue: {
    fontSize: 14,
    color: "#333",
    fontWeight: "600",
  },
  actionSection: {
    margin: 20,
    marginBottom: 40,
  },
  primaryActionButton: {
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 16,
  },
  actionButtonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  actionButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    marginLeft: 8,
  },
  secondaryActions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  secondaryActionButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E9ECEF",
    flex: 1,
    marginHorizontal: 4,
    justifyContent: "center",
  },
  secondaryActionText: {
    color: "#1976D2",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 6,
  },
});
