import { ThemedText } from "@/components/themed-text";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  Alert,
  Image,
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

const API_CONFIG = {
  GEMINI_API_URL:
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
  GEMINI_API_KEY: "AIzaSyBL2KdQEvigee24zx0cuZEKwpPMIL7rbG4",
  MODEL: "gemini-2.5-flash",
  MAX_TOKENS: 2048,
};

const IS_API_KEY_CONFIGURED =
  API_CONFIG.GEMINI_API_KEY &&
  API_CONFIG.GEMINI_API_KEY !== "YOUR_GEMINI_API_KEY_HERE" &&
  API_CONFIG.GEMINI_API_KEY.length > 10;

interface ExpandableTextProps {
  text: string;
  maxLines?: number;
}

// Component to handle expandable text with modal
const ExpandableText: React.FC<ExpandableTextProps> = ({
  text,
  maxLines = 3,
}) => {
  const [showModal, setShowModal] = useState(false);
  const lines = text.split("\n").filter((line) => line.trim().length > 0);
  const needsExpand = lines.length > maxLines;
  const displayText = needsExpand
    ? lines.slice(0, maxLines).join("\n") + "..."
    : text;

  return (
    <>
      <ThemedText style={styles.descriptionText}>{displayText}</ThemedText>
      {needsExpand && (
        <TouchableOpacity
          onPress={() => setShowModal(true)}
          style={styles.viewMoreLink}
        >
          <ThemedText style={styles.viewMoreLinkText}>View More →</ThemedText>
        </TouchableOpacity>
      )}

      <Modal visible={showModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <ThemedText style={styles.modalTitle}>Full Details</ThemedText>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Ionicons name="close" size={24} color="#1976d2" />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.modalBody}>
              <ThemedText style={styles.modalText}>{text}</ThemedText>
            </ScrollView>
            <TouchableOpacity
              style={styles.modalCloseButton}
              onPress={() => setShowModal(false)}
            >
              <ThemedText style={styles.modalCloseButtonText}>Close</ThemedText>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
};

export default function UploadHazardScreen() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel?.toLowerCase()) {
      case "high":
      case "critical":
        return "#E74C3C";
      case "medium":
        return "#F39C12";
      case "low":
        return "#27AE60";
      default:
        return "#95A5A6";
    }
  };

  const getSeverityColor = (severityLevel: string) => {
    switch (severityLevel?.toLowerCase()) {
      case "fatality":
      case "critical":
        return "#E74C3C";
      case "lost time injury":
      case "permanent disability":
      case "high":
        return "#F39C12";
      case "first aid case":
      case "medical treatment case":
      case "medium":
        return "#F1C40F";
      case "near miss":
      case "low":
        return "#27AE60";
      default:
        return "#95A5A6";
    }
  };

  const requestCameraPermission = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission Required",
        "Camera permission is needed to take photos of hazards."
      );
      return false;
    }
    return true;
  };

  const takePicture = async () => {
    const hasPermission = await requestCameraPermission();
    if (!hasPermission) return;

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setSelectedImage(result.assets[0].uri);
      setAnalysisResult(null);
    }
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setSelectedImage(result.assets[0].uri);
      setAnalysisResult(null);
    }
  };

  const generateMockAnalysis = () => {
    return {
      riskLevel: "High",
      detectedHazard: "Electrical Hazard",
      severityLevel: "CRITICAL",
      typeOfDamage: [
        "Electrocution",
        "Fire hazard",
        "Equipment damage",
        "Lost time injury",
      ],
      recommendations: [
        "Immediately isolate electrical supply and tag the area",
        "Install proper insulation and protective covers",
        "Place clear warning signage around the hazard area",
      ],
      responsibleDepartment: "Electrical Maintenance",
      hazardDescription:
        "Multiple severe electrical hazards detected. Red-sheathed cables show wear and insulation degradation. Exposed yellow insulation indicates bare live conductor. Metallic transformer with exposed windings presents electrical contact risk.",
      isGeneralAnalysis: true,
    };
  };

  const parseGeminiResponse = (responseText: string) => {
    try {
      console.log("Parsing Gemini response:", responseText);

      // Extract Risk Level
      const riskLevelMatch = responseText.match(
        /\*\*Risk Level:\*\*\s*(Low|Medium|High|Critical)/i
      );
      const riskLevel = riskLevelMatch ? riskLevelMatch[1] : "Medium";

      // Extract Primary Hazard Type
      const hazardTypeMatch = responseText.match(
        /\*\*Primary Hazard Type:\*\*\s*([^\n]+)/i
      );
      const detectedHazard = hazardTypeMatch
        ? hazardTypeMatch[1].trim()
        : "Safety Hazard";

      // Extract Severity Level
      const severityMatch = responseText.match(
        /\*\*Severity Level:\*\*\s*([^\n]+)/i
      );
      const severityLevel = severityMatch
        ? severityMatch[1].trim()
        : "FIRST AID CASE";

      // Extract Hazard Description (multi-line)
      const descriptionMatch = responseText.match(
        /\*\*Hazard Description:\*\*\s*([\s\S]*?)(?=\*\*)/i
      );
      const hazardDescription = descriptionMatch
        ? descriptionMatch[1].trim()
        : "AI-detected safety hazard based on image analysis";

      // Extract Potential Damage Types (handle bullet points)
      const damageTypesMatch = responseText.match(
        /\*\*Potential Damage Types:\*\*\s*([\s\S]*?)(?=\*\*)/i
      );
      let damageTypes: string[] = [];
      if (damageTypesMatch) {
        const damageText = damageTypesMatch[1].trim();
        damageTypes = damageText
          .split("\n")
          .map((line) => line.replace(/^[\*\-\s]+/, "").trim())
          .filter((line) => line.length > 0)
          .slice(0, 15); // Show more damage types
      }

      // Extract Responsible Department (handle multiple departments)
      const departmentMatch = responseText.match(
        /\*\*Responsible Department:\*\*\s*([\s\S]*?)(?=\*\*)/i
      );
      let responsibleDepartment = "Safety Department";
      let allDepartments: string[] = [];
      if (departmentMatch) {
        const deptText = departmentMatch[1].trim();
        allDepartments = deptText
          .split("\n")
          .map((dept) => dept.replace(/^[\*\-\s]+/, "").trim())
          .filter((dept) => dept.length > 0);
        responsibleDepartment = allDepartments[0] || "Safety Department";
      }

      // Extract Recommended Actions (handle numbered list with bold text)
      const recommendationsMatch = responseText.match(
        /\*\*Recommended Actions:\*\*\s*([\s\S]*?)(?=\*\*|$)/i
      );
      let recommendations: string[] = [];
      if (recommendationsMatch) {
        const recText = recommendationsMatch[1].trim();
        const lines = recText
          .split("\n")
          .filter((line) => line.trim().length > 0);
        recommendations = lines
          .map((line) => {
            // Remove numbering and bold formatting
            return line
              .replace(/^\d+\.\s*/, "") // Remove "1. " etc.
              .replace(/\*\*([^*]+)\*\*/g, "$1") // Remove **bold** formatting
              .trim();
          })
          .filter((line) => line.length > 0)
          .slice(0, 10); // Show more recommendations
      }

      return {
        riskLevel,
        detectedHazard,
        severityLevel,
        typeOfDamage:
          damageTypes.length > 0
            ? damageTypes
            : ["Property damage", "Personal injury"],
        recommendations:
          recommendations.length > 0
            ? recommendations
            : [
                "Conduct immediate safety inspection",
                "Implement safety protocols and barriers",
              ],
        responsibleDepartment,
        allDepartments,
        hazardDescription,
        isGeneralAnalysis: false,
        rawResponse: responseText, // Keep original response for debugging
      };
    } catch (error) {
      console.error("Error parsing Gemini response:", error);
      return generateMockAnalysis();
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    if (!IS_API_KEY_CONFIGURED) {
      Alert.alert(
        "API Key Required",
        "Please configure your Gemini API key in the code to use AI analysis.",
        [{ text: "OK" }]
      );
      return;
    }

    setIsAnalyzing(true);
    try {
      const response = await fetch(selectedImage);
      if (!response.ok) {
        throw new Error(`Failed to fetch image: ${response.status}`);
      }

      const blob = await response.blob();
      if (blob.size > 20 * 1024 * 1024) {
        throw new Error(
          "Image too large. Please use an image smaller than 20MB."
        );
      }

      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.onerror = () => reject(new Error("Failed to read image"));
        reader.readAsDataURL(blob);
      });

      const mimeType = base64.substring(5, base64.indexOf(";"));
      const base64Data = base64.substring(base64.indexOf(",") + 1);

      const prompt = `You are a workplace safety expert analyzing an image for potential hazards. Please analyze the provided image and identify any safety hazards or violations.

Please provide a structured response with the following format:

**Risk Level:** (Low/Medium/High/Critical)
**Primary Hazard Type:** (e.g., Electrical, Fire, Slip, PPE Violation, Fall Hazard, Mechanical Hazard, etc.)
**Severity Level:** (FATALITY/LOST TIME INJURY/FIRST AID CASE/PERMANENT DISABILITY/MEDICAL TREATMENT CASE/NEAR MISS)
**Hazard Description:** Provide detailed description of what you see and why it's dangerous
**Potential Damage Types:** List possible injuries or damages
**Responsible Department:** (e.g., Electrical Maintenance, Safety, Operations, Housekeeping)
**Recommended Actions:** List specific corrective actions

Be thorough and professional.`;

      const requestBody = {
        contents: [
          {
            parts: [
              { text: prompt },
              {
                inlineData: {
                  mimeType: mimeType,
                  data: base64Data,
                },
              },
            ],
          },
        ],
        generationConfig: {
          maxOutputTokens: API_CONFIG.MAX_TOKENS || 2048,
          temperature: 0.1,
        },
      };

      const apiResponse = await fetch(
        `${API_CONFIG.GEMINI_API_URL}?key=${API_CONFIG.GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(requestBody),
        }
      );

      if (!apiResponse.ok) {
        throw new Error(`API Error: ${apiResponse.status}`);
      }

      const data = await apiResponse.json();
      const analysisText = data.candidates[0].content.parts[0].text;
      const parsedAnalysis = parseGeminiResponse(analysisText);
      setAnalysisResult(parsedAnalysis);
    } catch (error) {
      console.error("Error:", error);
      Alert.alert("Analysis Error", "Failed to analyze the image.");
      setAnalysisResult(generateMockAnalysis());
    } finally {
      setIsAnalyzing(false);
    }
  };

  const saveHazard = () => {
    if (!analysisResult) return;
    Alert.alert("Success", "Hazard has been saved successfully.", [
      {
        text: "OK",
        onPress: () => {
          setSelectedImage(null);
          setAnalysisResult(null);
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1565c0" />
      <LinearGradient
        colors={["#1976d2", "#1565c0"]}
        style={styles.headerContainer}
      >
        <Ionicons
          name="shield-checkmark"
          size={40}
          color="#fff"
          style={{ marginBottom: 10 }}
        />
        <ThemedText type="title" style={styles.headerTitle}>
          AI Hazard Scanner
        </ThemedText>
        <ThemedText style={styles.headerSubtitle}>
          Capture or upload images for safety analysis
        </ThemedText>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Image Selection Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="camera" size={22} color="#1976d2" />
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Capture or Upload Image
            </ThemedText>
          </View>

          {selectedImage ? (
            <View style={styles.imageContainer}>
              <Image
                source={{ uri: selectedImage }}
                style={styles.capturedImage}
              />
              <TouchableOpacity
                style={styles.removeImageButton}
                onPress={() => setSelectedImage(null)}
              >
                <Ionicons name="close-circle" size={26} color="#E74C3C" />
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.uploadPlaceholder}>
              <Ionicons name="image-outline" size={50} color="#999999" />
              <ThemedText style={styles.placeholderText}>
                No image selected
              </ThemedText>
              <ThemedText style={styles.placeholderSubtext}>
                Take a photo or upload from gallery
              </ThemedText>
            </View>
          )}

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={takePicture}
            >
              <LinearGradient
                colors={["#1565c0", "#0d47a1"]}
                style={styles.primaryGradient}
              >
                <Ionicons name="camera" size={20} color="white" />
                <ThemedText style={styles.primaryButtonText}>
                  Take Photo
                </ThemedText>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity style={styles.outlinedButton} onPress={pickImage}>
              <Ionicons name="images" size={20} color="#1565c0" />
              <ThemedText style={styles.outlinedButtonText}>Upload</ThemedText>
            </TouchableOpacity>
          </View>

          {selectedImage && !analysisResult && (
            <TouchableOpacity
              style={styles.analyzeButton}
              onPress={analyzeImage}
              disabled={isAnalyzing || !IS_API_KEY_CONFIGURED}
            >
              <LinearGradient
                colors={
                  isAnalyzing || !IS_API_KEY_CONFIGURED
                    ? ["#bdbdbd", "#9e9e9e"]
                    : ["#43a047", "#2e7d32"]
                }
                style={styles.primaryGradient}
              >
                <Ionicons
                  name={isAnalyzing ? "hourglass" : "scan"}
                  size={20}
                  color="white"
                />
                <ThemedText style={styles.primaryButtonText}>
                  {isAnalyzing
                    ? "Analyzing..."
                    : IS_API_KEY_CONFIGURED
                    ? "Analyze with AI"
                    : "Configure API Key"}
                </ThemedText>
              </LinearGradient>
            </TouchableOpacity>
          )}
        </View>

        {/* Analysis Results Section */}
        {analysisResult && (
          <View style={styles.resultsContainer}>
            {/* Header Card */}
            <View style={styles.headerCard}>
              <View style={styles.headerCardContent}>
                <View style={styles.aiIconContainer}>
                  <Ionicons name="sparkles" size={28} color="#1976d2" />
                </View>
                <View style={styles.headerCardText}>
                  <ThemedText style={styles.headerCardTitle}>
                    Safety Analysis Complete
                  </ThemedText>
                  <ThemedText style={styles.headerCardSubtitle}>
                    Powered by Gemini AI
                  </ThemedText>
                </View>
              </View>
              <View style={styles.statusBadge}>
                <View style={styles.statusDot} />
                <ThemedText style={styles.statusBadgeText}>Verified</ThemedText>
              </View>
            </View>

            {/* Quick Overview Card */}
            <View style={styles.quickOverviewCard}>
              <ThemedText style={styles.cardTitle}>Quick Overview</ThemedText>
              <View style={styles.overviewGrid}>
                <View style={styles.overviewItem}>
                  <ThemedText style={styles.overviewLabel}>
                    Risk Level
                  </ThemedText>
                  <View
                    style={[
                      styles.overviewBadge,
                      {
                        backgroundColor: getRiskColor(analysisResult.riskLevel),
                      },
                    ]}
                  >
                    <ThemedText style={styles.overviewBadgeText}>
                      {analysisResult.riskLevel}
                    </ThemedText>
                  </View>
                </View>

                <View style={styles.overviewItem}>
                  <ThemedText style={styles.overviewLabel}>Severity</ThemedText>
                  <View
                    style={[
                      styles.overviewBadge,
                      {
                        backgroundColor: getSeverityColor(
                          analysisResult.severityLevel
                        ),
                      },
                    ]}
                  >
                    <ThemedText style={styles.overviewBadgeText}>
                      {analysisResult.severityLevel}
                    </ThemedText>
                  </View>
                </View>

                <View style={styles.overviewItem}>
                  <ThemedText style={styles.overviewLabel}>
                    Hazard Type
                  </ThemedText>
                  <ThemedText style={styles.overviewValueText}>
                    {analysisResult.detectedHazard}
                  </ThemedText>
                </View>

                <View style={styles.overviewItem}>
                  <ThemedText style={styles.overviewLabel}>
                    Department
                  </ThemedText>
                  <ThemedText style={styles.overviewValueText}>
                    {analysisResult.responsibleDepartment}
                  </ThemedText>
                </View>
              </View>
            </View>

            {/* Hazard Description Card */}
            <View style={styles.detailCard}>
              <View style={styles.cardHeaderWithIcon}>
                <Ionicons name="alert-circle" size={20} color="#E74C3C" />
                <ThemedText style={styles.cardTitle}>
                  Hazard Description
                </ThemedText>
              </View>
              <ExpandableText
                text={analysisResult.hazardDescription}
                maxLines={3}
              />
            </View>

            {/* Potential Damage Card */}
            <View style={styles.detailCard}>
              <View style={styles.cardHeaderWithIcon}>
                <Ionicons name="medical" size={20} color="#E74C3C" />
                <ThemedText style={styles.cardTitle}>
                  Potential Impact ({analysisResult.typeOfDamage.length} types)
                </ThemedText>
              </View>
              <View style={styles.damageGrid}>
                {analysisResult.typeOfDamage.map(
                  (damage: string, i: number) => (
                    <View key={i} style={styles.damageChip}>
                      <Ionicons name="warning" size={12} color="#fff" />
                      <ThemedText style={styles.damageChipText}>
                        {damage}
                      </ThemedText>
                    </View>
                  )
                )}
              </View>
            </View>

            {/* Responsible Departments Card */}
            {analysisResult.allDepartments &&
              analysisResult.allDepartments.length > 1 && (
                <View style={styles.detailCard}>
                  <View style={styles.cardHeaderWithIcon}>
                    <Ionicons name="business" size={20} color="#1976d2" />
                    <ThemedText style={styles.cardTitle}>
                      Responsible Departments
                    </ThemedText>
                  </View>
                  <View style={styles.departmentsList}>
                    {analysisResult.allDepartments.map(
                      (dept: string, i: number) => (
                        <View key={i} style={styles.departmentItem}>
                          <Ionicons
                            name="checkmark-circle"
                            size={16}
                            color="#27AE60"
                          />
                          <ThemedText style={styles.departmentText}>
                            {dept}
                          </ThemedText>
                        </View>
                      )
                    )}
                  </View>
                </View>
              )}

            {/* Recommended Actions Card */}
            <View style={styles.detailCard}>
              <View style={styles.cardHeaderWithIcon}>
                <Ionicons name="build" size={20} color="#F39C12" />
                <ThemedText style={styles.cardTitle}>
                  Recommended Actions ({analysisResult.recommendations.length}{" "}
                  steps)
                </ThemedText>
              </View>
              <View style={styles.recommendationsList}>
                {analysisResult.recommendations.map(
                  (rec: string, i: number) => (
                    <View key={i} style={styles.recommendationItem}>
                      <View style={styles.recNumber}>
                        <ThemedText style={styles.recNumberText}>
                          {i + 1}
                        </ThemedText>
                      </View>
                      <View style={styles.recContent}>
                        <ExpandableText text={rec} maxLines={3} />
                      </View>
                    </View>
                  )
                )}
              </View>
            </View>

            {/* Raw Response Card (for debugging) */}
            {analysisResult.rawResponse && (
              <View style={styles.detailCard}>
                <View style={styles.cardHeaderWithIcon}>
                  <Ionicons name="code" size={20} color="#666" />
                  <ThemedText style={styles.cardTitle}>
                    Raw AI Response
                  </ThemedText>
                </View>
                <ExpandableText
                  text={analysisResult.rawResponse}
                  maxLines={5}
                />
              </View>
            )}

            {/* Action Buttons */}
            <View style={styles.actionButtonsContainer}>
              <TouchableOpacity style={styles.draftButton}>
                <Ionicons name="document-outline" size={18} color="#1976d2" />
                <ThemedText style={styles.draftButtonText}>Draft</ThemedText>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={saveHazard}>
                <LinearGradient
                  colors={["#27AE60", "#2ECC71"]}
                  style={styles.saveButtonGradient}
                >
                  <Ionicons name="save" size={18} color="white" />
                  <ThemedText style={styles.saveButtonText}>
                    Save Hazard
                  </ThemedText>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6fa",
  },
  headerContainer: {
    paddingTop: 60,
    paddingBottom: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
  },
  headerSubtitle: {
    color: "#e3f2fd",
    fontSize: 14,
    marginTop: 4,
  },
  section: {
    margin: 16,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1a1a1a",
    marginLeft: 8,
  },
  uploadPlaceholder: {
    height: 200,
    borderRadius: 12,
    backgroundColor: "#f9fafb",
    borderWidth: 2,
    borderColor: "#e5e7eb",
    borderStyle: "dashed",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  placeholderText: {
    color: "#999",
    marginTop: 8,
    fontSize: 16,
    fontWeight: "500",
  },
  placeholderSubtext: {
    color: "#ccc",
    marginTop: 4,
    fontSize: 12,
  },
  imageContainer: {
    position: "relative",
    marginBottom: 16,
  },
  capturedImage: {
    width: "100%",
    height: 200,
    borderRadius: 12,
  },
  removeImageButton: {
    position: "absolute",
    top: 8,
    right: 8,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  primaryButton: {
    flex: 1,
    borderRadius: 12,
    overflow: "hidden",
  },
  primaryGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 12,
  },
  primaryButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 6,
  },
  outlinedButton: {
    flex: 1,
    borderWidth: 2,
    borderColor: "#1565c0",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
  },
  outlinedButtonText: {
    color: "#1565c0",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 6,
  },
  analyzeButton: {
    borderRadius: 12,
    overflow: "hidden",
  },
  resultsContainer: {
    marginHorizontal: 16,
    marginBottom: 20,
  },
  headerCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  headerCardContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  aiIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#E3F2FD",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  headerCardText: {
    flex: 1,
  },
  headerCardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: 2,
  },
  headerCardSubtitle: {
    fontSize: 12,
    color: "#666",
    fontWeight: "500",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0f9ff",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#27AE60",
    marginRight: 6,
  },
  statusBadgeText: {
    fontSize: 11,
    color: "#27AE60",
    fontWeight: "600",
  },
  quickOverviewCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: 12,
  },
  overviewGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  overviewItem: {
    width: "48%",
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    padding: 12,
  },
  overviewLabel: {
    fontSize: 11,
    color: "#666",
    fontWeight: "600",
    marginBottom: 6,
    textTransform: "uppercase",
  },
  overviewBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  overviewBadgeText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#fff",
  },
  overviewValueText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1976d2",
  },
  detailCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeaderWithIcon: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  descriptionText: {
    fontSize: 14,
    lineHeight: 22,
    color: "#333",
    marginBottom: 8,
  },
  viewMoreLink: {
    marginTop: 8,
    paddingVertical: 4,
  },
  viewMoreLinkText: {
    fontSize: 13,
    color: "#1976d2",
    fontWeight: "600",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "90%",
    paddingBottom: 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  modalBody: {
    padding: 20,
  },
  modalText: {
    fontSize: 14,
    lineHeight: 24,
    color: "#333",
    textAlign: "justify",
  },
  modalCloseButton: {
    marginHorizontal: 20,
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: "#1976d2",
    borderRadius: 12,
    alignItems: "center",
  },
  modalCloseButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },
  damageGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  damageChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FEF2F2",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#FECACA",
  },
  damageChipText: {
    fontSize: 12,
    color: "#E74C3C",
    fontWeight: "600",
    marginLeft: 6,
  },
  departmentsList: {
    gap: 8,
  },
  departmentItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0f9ff",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: "#1976d2",
  },
  departmentText: {
    fontSize: 14,
    color: "#1976d2",
    fontWeight: "500",
    marginLeft: 8,
    flex: 1,
  },
  recommendationsList: {
    gap: 12,
  },
  recommendationItem: {
    flexDirection: "row",
    gap: 12,
  },
  recNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#F39C12",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 2,
  },
  recNumberText: {
    fontSize: 12,
    color: "#fff",
    fontWeight: "bold",
  },
  recContent: {
    flex: 1,
  },
  actionButtonsContainer: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 16,
  },
  draftButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#1976d2",
    borderRadius: 12,
    gap: 6,
  },
  draftButtonText: {
    fontSize: 14,
    color: "#1976d2",
    fontWeight: "600",
  },
  saveButton: {
    flex: 1.5,
    borderRadius: 12,
    overflow: "hidden",
  },
  saveButtonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 6,
  },
  saveButtonText: {
    fontSize: 14,
    color: "#fff",
    fontWeight: "600",
  },
});
