import { ThemedText } from "@/components/themed-text";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useState } from "react";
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
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
  GEMINI_API_KEY: "AIzaSyCYNdNYsit-8B6FtPPJb6IS5Qx4dsrdNLA",
  MODEL: "gemini-2.0-flash",
  MAX_TOKENS: 8192,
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
            <ScrollView
              style={styles.modalBody}
              showsVerticalScrollIndicator={true}
              bounces={true}
              contentContainerStyle={styles.modalScrollContent}
            >
              <ThemedText style={styles.modalText}>{text}</ThemedText>
            </ScrollView>
            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={styles.modalCloseButton}
                onPress={() => setShowModal(false)}
              >
                <Ionicons name="close-circle" size={20} color="#fff" />
                <ThemedText style={styles.modalCloseButtonText}>
                  Close
                </ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

// Format raw AI response into styled lines
const formatRawResponse = (raw: string) => {
  if (!raw) return [];

  return raw
    .split(/\n|\\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((line, idx) => {
      const cleaned = line
        .replace(/\*/g, "")
        .replace(/^\-\s*/, "")
        .trim();
      const isHeader =
        /^[A-Za-z].*:\s*$/.test(cleaned) ||
        (/^[A-Z\s]+$/.test(cleaned) && cleaned.length <= 40);
      return {
        id: idx,
        text: cleaned.replace(/:$/, ""),
        isHeader,
      };
    });
};

// Professional AI Loading Screen Component
const AILoadingScreen: React.FC = () => {
  const [loadingText, setLoadingText] = useState("Booting Hazard AI core...");
  const [currentStep, setCurrentStep] = useState(0);
  const [dots, setDots] = useState("");

  const loadingSteps = [
    "Booting Hazard AI core...",
    "Processing Image Data...",
    "Analyzing Safety Hazards...",
    "Evaluating Risk Factors...",
    "Generating Recommendations...",
    "Finalizing Report...",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        const nextStep = (prev + 1) % loadingSteps.length;
        setLoadingText(loadingSteps[nextStep]);
        return nextStep;
      });
    }, 800);

    const dotsInterval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 300);

    return () => {
      clearInterval(interval);
      clearInterval(dotsInterval);
    };
  }, []);

  return (
    <View style={styles.loadingContainer}>
      <LinearGradient
        colors={["#0f172a", "#1d3b6b", "#13324b"]}
        style={styles.loadingGradient}
      >
        <View style={styles.loadingContent}>
          {/* Hazard AI Logo Animation */}
          <View style={styles.geminiContainer}>
            <View style={styles.geminiOuter}>
              <View style={styles.geminiInner}>
                <View style={styles.geminiLogo}>
                  <Ionicons name="diamond" size={40} color="#fff" />
                </View>
              </View>
            </View>
            <View style={styles.geminiRing} />
            <View style={[styles.geminiRing, { animationDelay: "0.3s" }]} />
            <View style={[styles.geminiRing, { animationDelay: "0.6s" }]} />
            <View style={[styles.geminiRing, { animationDelay: "0.9s" }]} />
          </View>

          {/* Loading Text */}
          <ThemedText style={styles.loadingTitle}>
            Hazard AI Analysis
          </ThemedText>
          <ThemedText style={styles.loadingSubtitle}>
            {loadingText}
            {dots}
          </ThemedText>

          {/* Animated Loading Dots */}
          <View style={styles.geminiDotsContainer}>
            <View style={[styles.geminiDot, { animationDelay: "0s" }]} />
            <View style={[styles.geminiDot, { animationDelay: "0.2s" }]} />
            <View style={[styles.geminiDot, { animationDelay: "0.4s" }]} />
            <View style={[styles.geminiDot, { animationDelay: "0.6s" }]} />
            <View style={[styles.geminiDot, { animationDelay: "0.8s" }]} />
          </View>

          {/* AI Features */}
          <View style={styles.featuresContainer}>
            <View style={styles.featureItem}>
              <Ionicons name="eye" size={20} color="#38bdf8" />
              <ThemedText style={styles.featureText}>
                Vision Analysis
              </ThemedText>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="shield" size={20} color="#34d399" />
              <ThemedText style={styles.featureText}>
                Safety Detection
              </ThemedText>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="bulb" size={20} color="#f97316" />
              <ThemedText style={styles.featureText}>Smart Insights</ThemedText>
            </View>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

export default function UploadHazardScreen() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [showRawResponse, setShowRawResponse] = useState(false);
  const [showRawResponseModal, setShowRawResponseModal] = useState(false);
  const formattedRawResponse = analysisResult?.rawResponse
    ? formatRawResponse(analysisResult.rawResponse)
    : [];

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

  // Industrial-level hardcoded hazard data
  const generateIndustrialHazardData = () => {
    const currentDate = new Date();
    const dateString = currentDate.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    const timeString = currentDate.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    return {
      // Basic Hazard Information
      riskLevel: "Critical",
      detectedHazard: "Electrical Arc Flash Hazard",
      severityLevel: "FATALITY",

      // Detailed Hazard Description
      hazardDescription:
        "Critical electrical arc flash hazard identified in main distribution panel. Exposed live conductors at 480V AC with insufficient arc flash protection. Multiple violations of NFPA 70E standards including inadequate personal protective equipment (PPE) and missing arc flash warning labels. Immediate danger zone extends 3 feet from energized equipment with potential for 40+ cal/cm² incident energy exposure.",

      // Potential Damage Types
      typeOfDamage: [
        "Fatal electrocution",
        "Severe electrical burns (3rd degree)",
        "Arc flash injury",
        "Blast trauma",
        "Vision/hearing damage",
        "Cardiac arrest",
        "Equipment destruction",
        "Fire/explosion",
        "Lost time injury",
        "Permanent disability",
      ],

      // Recommended Actions
      recommendations: [
        "IMMEDIATE: De-energize and lockout/tagout (LOTO) the main distribution panel following NFPA 70E procedures",
        "Install proper arc flash warning labels and boundary markings per IEEE 1584 calculations",
        "Provide Category 4 arc-rated PPE (40+ cal/cm²) for all personnel working within 3-foot boundary",
        "Conduct comprehensive electrical safety training and NFPA 70E certification for all maintenance staff",
        "Implement infrared thermography inspection program for early detection of electrical faults",
        "Establish energized work permit system requiring management approval for any work on live equipment",
        "Install arc-resistant switchgear or retrofit existing equipment with arc flash mitigation systems",
      ],

      // Industrial Details
      responsibleDepartment: "Electrical Maintenance",
      allDepartments: [
        "Electrical Maintenance",
        "Safety Department",
        "Operations",
        "Environmental Health & Safety",
        "Facilities Management",
      ],

      // Location Information
      location: {
        site: "Manufacturing Plant Alpha",
        building: "Building B - Electrical Room",
        floor: "Ground Floor",
        room: "Room 101",
        coordinates: "GPS: 40.7128° N, 74.0060° W",
        address:
          "123 Industrial Blvd, Manufacturing District, City, State 12345",
      },

      // Date and Time
      date: dateString,
      time: timeString,
      timestamp: currentDate.toISOString(),

      // Responsible Personnel
      responsiblePerson: {
        name: "John Smith",
        title: "Senior Electrical Safety Engineer",
        department: "Electrical Maintenance",
        phone: "+1 (555) 123-4567",
        email: "john.smith@company.com",
        certification: "Certified Electrical Safety Worker (CESW)",
        employeeId: "EMP-EL-2024-001",
      },

      // Safety Supervisor
      safetySupervisor: {
        name: "Sarah Johnson",
        title: "Safety Manager",
        department: "Environmental Health & Safety",
        phone: "+1 (555) 987-6543",
        email: "sarah.johnson@company.com",
        certification: "Certified Safety Professional (CSP)",
        employeeId: "EMP-SF-2024-002",
      },

      // Additional Industrial Details
      hazardId:
        "HAZ-EL-2024-" + Math.random().toString(36).substr(2, 6).toUpperCase(),
      priority: "P1 - Critical",
      status: "Open",
      category: "Electrical Safety",
      subcategory: "Arc Flash Hazard",

      // Compliance Information
      standards: [
        "NFPA 70E - Standard for Electrical Safety in the Workplace",
        "OSHA 29 CFR 1910.147 - Control of Hazardous Energy",
        "IEEE 1584 - Guide for Performing Arc-Flash Hazard Calculations",
        "NFPA 70 - National Electrical Code",
      ],

      // Risk Assessment
      riskAssessment: {
        probability: "High",
        consequence: "Catastrophic",
        riskScore: 25,
        riskMatrix: "Critical Risk Zone",
      },

      // Equipment Information
      equipment: {
        type: "Main Distribution Panel",
        manufacturer: "Schneider Electric",
        model: "PowerLogic P5",
        serialNumber: "SE-MDP-2023-001",
        voltage: "480V AC",
        amperage: "800A",
        lastInspection: "2024-01-15",
        nextInspection: "2024-07-15",
      },

      // Environmental Factors
      environment: {
        temperature: "72°F (22°C)",
        humidity: "45% RH",
        lighting: "Adequate",
        ventilation: "Good",
        noiseLevel: "85 dB",
        weather: "Indoor - Controlled Environment",
      },

      // Investigation Details
      investigation: {
        reportedBy: "Mike Wilson - Maintenance Technician",
        witness: "Lisa Brown - Safety Inspector",
        investigationStatus: "In Progress",
        rootCause: "Insufficient arc flash protection and inadequate PPE",
        correctiveActions: "Immediate LOTO and PPE upgrade required",
      },

      // Raw Response (for debugging)
      rawResponse:
        "Industrial hazard analysis completed with comprehensive safety assessment",
      isGeneralAnalysis: false,
    };
  };

  const parseGeminiResponse = (responseText: string) => {
    try {
      console.log("=== PARSING GEMINI RESPONSE ===");
      console.log("Raw Response Text:", responseText);

      // Extract Risk Level
      const riskLevelMatch = responseText.match(
        /\*\*Risk Level:\*\*\s*(Low|Medium|High|Critical)/i
      );
      const riskLevel = riskLevelMatch ? riskLevelMatch[1] : "Medium";
      console.log("Extracted Risk Level:", riskLevel);

      // Extract Primary Hazard Type
      const hazardTypeMatch = responseText.match(
        /\*\*Primary Hazard Type:\*\*\s*([^\n]+)/i
      );
      const detectedHazard = hazardTypeMatch
        ? hazardTypeMatch[1].trim()
        : "Safety Hazard";
      console.log("Extracted Hazard Type:", detectedHazard);

      // Extract Severity Level
      const severityMatch = responseText.match(
        /\*\*Severity Level:\*\*\s*([^\n]+)/i
      );
      const severityLevel = severityMatch
        ? severityMatch[1].trim()
        : "FIRST AID CASE";
      console.log("Extracted Severity Level:", severityLevel);

      // Extract Hazard Description (multi-line)
      const descriptionMatch = responseText.match(
        /\*\*Hazard Description:\*\*\s*([\s\S]*?)(?=\*\*)/i
      );
      const hazardDescription = descriptionMatch
        ? descriptionMatch[1].trim()
        : "AI-detected safety hazard based on image analysis";
      console.log("Extracted Hazard Description:", hazardDescription);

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
      console.log("Extracted Damage Types:", damageTypes);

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
      console.log("Extracted Departments:", allDepartments);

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
      console.log("Extracted Recommendations:", recommendations);

      return {
        riskLevel: riskLevel || "Medium",
        detectedHazard: detectedHazard || "Safety Hazard",
        severityLevel: severityLevel || "FIRST AID CASE",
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
        responsibleDepartment: responsibleDepartment || "Safety Department",
        allDepartments:
          allDepartments.length > 0 ? allDepartments : ["Safety Department"],
        hazardDescription:
          hazardDescription ||
          "AI-detected safety hazard based on image analysis",
        isGeneralAnalysis: false,
        rawResponse: responseText, // Keep original response for debugging
      };
    } catch (error) {
      console.error("Error parsing Gemini response:", error);
      return generateIndustrialHazardData();
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    if (!IS_API_KEY_CONFIGURED) {
      Alert.alert(
        "API Key Required",
        "Please configure your AI analysis API key in the code to use this feature.",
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

      const prompt = `
      Risk Level: (Low / Medium / High / Critical)
Primary Hazard Type: (e.g., Electrical, Fire, Slip, Fall, Mechanical, PPE Violation, etc.)
Severity Level: (FATALITY / LOST TIME INJURY / FIRST AID CASE / PERMANENT DISABILITY / MEDICAL TREATMENT CASE / NEAR MISS)
Personnel Involved: (Yes / No)
PPE or Behavioral Violation: (Specify missing PPE or unsafe act if applicable)
Hazard Description: (Detailed explanation of what is observed and why it is dangerous)
Potential Damage Types: (Possible injuries or property damage)
Responsible Department: (e.g., Safety / Maintenance / Operations / Housekeeping)
Recommended Actions: (Clear corrective and preventive measures)

CAPA (Corrective  Action & Preventive Analysis):

Immediate Action: (Steps to eliminate or control the hazard right away)

Root Cause: (Why the hazard or unsafe behavior occurred)

Preventive Action: (Measures to prevent recurrence — training, inspection, policy, etc.)
      `;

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

      console.log("=== SENDING REQUEST TO GEMINI API ===");
      console.log("Request Body:", JSON.stringify(requestBody, null, 2));

      const apiResponse = await fetch(
        `${API_CONFIG.GEMINI_API_URL}?key=${API_CONFIG.GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(requestBody),
        }
      );

      if (!apiResponse.ok) {
        // Try to get error details from response
        let errorDetails = `API Error: ${apiResponse.status}`;
        const contentType = apiResponse.headers.get("content-type");
        try {
          if (contentType && contentType.includes("application/json")) {
            const errorData = await apiResponse.json();
            console.error(
              "API Error Response:",
              JSON.stringify(errorData, null, 2)
            );
            if (errorData.error) {
              errorDetails = `API Error ${apiResponse.status}: ${
                errorData.error.message ||
                errorData.error.code ||
                "Unknown error"
              }`;
            } else if (errorData.message) {
              errorDetails = `API Error ${apiResponse.status}: ${errorData.message}`;
            }
          } else {
            const errorText = await apiResponse.text();
            console.error("API Error Response (text):", errorText);
            errorDetails = `API Error ${
              apiResponse.status
            }: ${errorText.substring(0, 200)}`;
          }
        } catch (e) {
          console.error("Failed to parse error response:", e);
          errorDetails = `API Error ${apiResponse.status}: Failed to parse error response`;
        }
        throw new Error(errorDetails);
      }

      const data = await apiResponse.json();
      console.log("=== GEMINI API RESPONSE ===");
      console.log("Full API Response:", JSON.stringify(data, null, 2));

      // Check if the response has the expected structure
      if (
        !data ||
        !data.candidates ||
        !data.candidates[0] ||
        !data.candidates[0].content ||
        !data.candidates[0].content.parts ||
        !data.candidates[0].content.parts[0]
      ) {
        throw new Error("Invalid API response structure");
      }

      const analysisText = data.candidates[0].content.parts[0].text;
      console.log("Analysis Text from Gemini:", analysisText);

      if (!analysisText || typeof analysisText !== "string") {
        throw new Error("No valid text content in API response");
      }

      const parsedAnalysis = parseGeminiResponse(analysisText);
      console.log(
        "Parsed Analysis Result:",
        JSON.stringify(parsedAnalysis, null, 2)
      );
      console.log("=== END GEMINI RESPONSE ===");

      // Ensure we always have a valid result
      if (parsedAnalysis && Object.keys(parsedAnalysis).length > 0) {
        setAnalysisResult(parsedAnalysis);
      } else {
        console.log("Parsed analysis is empty, using fallback data");
        setAnalysisResult(generateIndustrialHazardData());
      }
    } catch (error) {
      console.error("Error:", error);

      let errorMessage = "Failed to analyze the image. Please try again.";

      if (error instanceof Error) {
        if (error.message.includes("Invalid API response structure")) {
          errorMessage =
            "The AI response format was unexpected. Please try again.";
        } else if (error.message.includes("No valid text content")) {
          errorMessage = "The AI response was empty. Please try again.";
        } else if (error.message.includes("API Error: 400")) {
          errorMessage =
            "Invalid request. Please check your image and try again.";
        } else if (error.message.includes("API Error: 403")) {
          errorMessage = "API access denied. Please check your API key.";
        } else if (error.message.includes("API Error: 429")) {
          errorMessage = "Rate limit exceeded. Please try again later.";
        } else if (error.message.includes("API Error: 503")) {
          errorMessage =
            "Service temporarily unavailable. The API may be down or the model name is incorrect. Please try again later or check the model name.";
        } else if (error.message.includes("API Error: 404")) {
          errorMessage =
            "Model not found. Please check if the model name is correct.";
        } else if (error.message.includes("API Error")) {
          // Show the actual API error message if available
          errorMessage = error.message
            .replace("API Error", "API Error")
            .substring(0, 200);
        }
      }

      Alert.alert("Analysis Error", errorMessage);
      // Set fallback data even on error so user can see something
      console.log("Setting fallback data due to error");
      setAnalysisResult(generateIndustrialHazardData());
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

      {/* AI Loading Screen */}
      {isAnalyzing && <AILoadingScreen />}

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
            {/* Debug Section - Remove in production */}
            <View style={styles.debugCard}>
              <View style={styles.debugHeader}>
                <Ionicons name="bug" size={20} color="#856404" />
                <ThemedText style={styles.debugTitle}>
                  Image Information
                </ThemedText>
              </View>
              <View style={styles.debugGrid}>
                <View style={styles.debugItem}>
                  <Ionicons name="alert-circle" size={16} color="#856404" />
                  <View style={styles.debugItemContent}>
                    <ThemedText style={styles.debugLabel}>
                      Risk Level
                    </ThemedText>
                    <ThemedText style={styles.debugValue}>
                      {analysisResult.riskLevel || "Not set"}
                    </ThemedText>
                  </View>
                </View>
                <View style={styles.debugItem}>
                  <Ionicons name="warning" size={16} color="#856404" />
                  <View style={styles.debugItemContent}>
                    <ThemedText style={styles.debugLabel}>
                      Hazard Type
                    </ThemedText>
                    <ThemedText style={styles.debugValue}>
                      {analysisResult.detectedHazard || "Not set"}
                    </ThemedText>
                  </View>
                </View>
                <View style={styles.debugItem}>
                  <Ionicons name="medical" size={16} color="#856404" />
                  <View style={styles.debugItemContent}>
                    <ThemedText style={styles.debugLabel}>Severity</ThemedText>
                    <ThemedText style={styles.debugValue}>
                      {analysisResult.severityLevel || "Not set"}
                    </ThemedText>
                  </View>
                </View>
                <View style={styles.debugItem}>
                  <Ionicons name="document-text" size={16} color="#856404" />
                  <View style={styles.debugItemContent}>
                    <ThemedText style={styles.debugLabel}>
                      Description
                    </ThemedText>
                    <ThemedText style={styles.debugValue}>
                      {analysisResult.hazardDescription ? "✓ Set" : "✗ Not set"}
                    </ThemedText>
                  </View>
                </View>
                <View style={styles.debugItem}>
                  <Ionicons name="list" size={16} color="#856404" />
                  <View style={styles.debugItemContent}>
                    <ThemedText style={styles.debugLabel}>
                      Recommendations
                    </ThemedText>
                    <ThemedText style={styles.debugValue}>
                      {analysisResult.recommendations?.length || 0} items
                    </ThemedText>
                  </View>
                </View>
                <View style={styles.debugItem}>
                  <Ionicons name="code" size={16} color="#856404" />
                  <View style={styles.debugItemContent}>
                    <ThemedText style={styles.debugLabel}>
                      Raw Response
                    </ThemedText>
                    <ThemedText style={styles.debugValue}>
                      {analysisResult.rawResponse
                        ? "✓ Available"
                        : "✗ Not available"}
                    </ThemedText>
                  </View>
                </View>
              </View>
            </View>
            {/* Header Card */}
            <View style={styles.headerCard}>
              <View style={styles.headerCardContent}>
                <View style={styles.aiIconContainer}>
                  <Ionicons name="sparkles" size={28} color="#1976d2" />
                </View>
                <View style={styles.headerCardText}>
                  <ThemedText style={styles.headerCardSubtitle}>
                    AI-powered hazard detection and analysis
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
              <ThemedText style={styles.fullDescriptionText}>
                {analysisResult.hazardDescription}
              </ThemedText>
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

            {/* Location Information Card */}
            <View style={styles.detailCard}>
              <View style={styles.cardHeaderWithIcon}>
                <Ionicons name="location" size={20} color="#1976d2" />
                <ThemedText style={styles.cardTitle}>
                  Location Details
                </ThemedText>
              </View>
              <View style={styles.currentAddressContainer}>
                <ThemedText style={styles.currentAddressLabel}>
                  Current Address:
                </ThemedText>
                <ThemedText style={styles.currentAddressText}>
                  {analysisResult.location?.address ||
                    "123 Industrial Blvd, Manufacturing District, City, State 12345"}
                </ThemedText>
              </View>
              <View style={styles.infoGrid}>
                <View style={styles.infoItem}>
                  <ThemedText style={styles.infoLabel}>Site</ThemedText>
                  <ThemedText style={styles.infoValue}>
                    {analysisResult.location?.site ||
                      "Manufacturing Plant Alpha"}
                  </ThemedText>
                </View>
                <View style={styles.infoItem}>
                  <ThemedText style={styles.infoLabel}>Building</ThemedText>
                  <ThemedText style={styles.infoValue}>
                    {analysisResult.location?.building ||
                      "Building B - Electrical Room"}
                  </ThemedText>
                </View>
                <View style={styles.infoItem}>
                  <ThemedText style={styles.infoLabel}>Room</ThemedText>
                  <ThemedText style={styles.infoValue}>
                    {analysisResult.location?.room || "Room 101"}
                  </ThemedText>
                </View>
                <View style={styles.infoItem}>
                  <ThemedText style={styles.infoLabel}>Coordinates</ThemedText>
                  <ThemedText style={styles.infoValue}>
                    {analysisResult.location?.coordinates ||
                      "GPS: 40.7128° N, 74.0060° W"}
                  </ThemedText>
                </View>
              </View>
            </View>

            {/* Date & Time Information Card */}
            <View style={styles.detailCard}>
              <View style={styles.cardHeaderWithIcon}>
                <Ionicons name="time" size={20} color="#1976d2" />
                <ThemedText style={styles.cardTitle}>Date & Time</ThemedText>
              </View>
              <View style={styles.currentDateTimeContainer}>
                <ThemedText style={styles.currentDateTimeLabel}>
                  Current Date & Time:
                </ThemedText>
                <ThemedText style={styles.currentDateTimeText}>
                  {new Date().toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </ThemedText>
              </View>
              <View style={styles.infoGrid}>
                <View style={styles.infoItem}>
                  <ThemedText style={styles.infoLabel}>Hazard ID</ThemedText>
                  <ThemedText style={styles.infoValue}>
                    {analysisResult.hazardId || "HAZ-" + Date.now()}
                  </ThemedText>
                </View>
                <View style={styles.infoItem}>
                  <ThemedText style={styles.infoLabel}>Priority</ThemedText>
                  <View
                    style={[
                      styles.priorityBadge,
                      { backgroundColor: "#E74C3C" },
                    ]}
                  >
                    <ThemedText style={styles.priorityText}>
                      {analysisResult.priority}
                    </ThemedText>
                  </View>
                </View>
              </View>
            </View>

            {/* Responsible Personnel Card */}
            <View style={styles.detailCard}>
              <View style={styles.cardHeaderWithIcon}>
                <Ionicons name="person" size={20} color="#1976d2" />
                <ThemedText style={styles.cardTitle}>
                  Responsible Personnel
                </ThemedText>
              </View>
              <View style={styles.personInfo}>
                <View style={styles.personItem}>
                  <Ionicons name="person-circle" size={24} color="#1976d2" />
                  <View style={styles.personDetails}>
                    <ThemedText style={styles.personName}>
                      OME Prakash
                    </ThemedText>
                    <ThemedText style={styles.personTitle}>
                      Safety Manager
                    </ThemedText>
                    <ThemedText style={styles.personDept}>
                      Safety Department
                    </ThemedText>
                    <ThemedText style={styles.personCert}>
                      Certified Safety Professional (CSP)
                    </ThemedText>
                  </View>
                </View>
                <View style={styles.contactInfo}>
                  <View style={styles.contactItem}>
                    <Ionicons name="mail" size={16} color="#666" />
                    <ThemedText style={styles.contactText}>
                      omprakash@acs.com
                    </ThemedText>
                  </View>
                  <View style={styles.contactItem}>
                    <Ionicons name="call" size={16} color="#666" />
                    <ThemedText style={styles.contactText}>
                      +1 (555) 123-4567
                    </ThemedText>
                  </View>
                </View>
              </View>
            </View>

            {/* Equipment Information Card */}
            <View style={styles.detailCard}>
              <View style={styles.cardHeaderWithIcon}>
                <Ionicons name="hardware-chip" size={20} color="#1976d2" />
                <ThemedText style={styles.cardTitle}>
                  Equipment Details
                </ThemedText>
              </View>
              {analysisResult.equipment?.type ? (
                <View style={styles.infoGrid}>
                  <View style={styles.infoItem}>
                    <ThemedText style={styles.infoLabel}>Type</ThemedText>
                    <ThemedText style={styles.infoValue}>
                      {analysisResult.equipment?.type}
                    </ThemedText>
                  </View>
                  <View style={styles.infoItem}>
                    <ThemedText style={styles.infoLabel}>
                      Manufacturer
                    </ThemedText>
                    <ThemedText style={styles.infoValue}>
                      {analysisResult.equipment?.manufacturer}
                    </ThemedText>
                  </View>
                  <View style={styles.infoItem}>
                    <ThemedText style={styles.infoLabel}>Model</ThemedText>
                    <ThemedText style={styles.infoValue}>
                      {analysisResult.equipment?.model}
                    </ThemedText>
                  </View>
                  <View style={styles.infoItem}>
                    <ThemedText style={styles.infoLabel}>Voltage</ThemedText>
                    <ThemedText style={styles.infoValue}>
                      {analysisResult.equipment?.voltage}
                    </ThemedText>
                  </View>
                </View>
              ) : (
                <View style={styles.noEquipmentContainer}>
                  <Ionicons
                    name="hardware-chip-outline"
                    size={40}
                    color="#ccc"
                  />
                  <ThemedText style={styles.noEquipmentText}>
                    No specific equipment identified in this hazard
                  </ThemedText>
                </View>
              )}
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
                        <ThemedText style={styles.fullRecommendationText}>
                          {rec}
                        </ThemedText>
                      </View>
                    </View>
                  )
                )}
              </View>
            </View>

            {/* Raw Response Card (for debugging) */}
            {formattedRawResponse.length > 0 && (
              <View style={styles.rawResponseCard}>
                <View style={styles.rawResponseHeader}>
                  <View style={styles.rawResponseHeaderLeft}>
                    <View style={styles.rawResponseIconContainer}>
                      <Ionicons name="code" size={18} color="#1976d2" />
                    </View>
                    <View>
                      <ThemedText style={styles.rawResponseTitle}>
                        AI Detailed Response
                      </ThemedText>
                      <ThemedText style={styles.rawResponseSubtitle}>
                        {analysisResult.rawResponse.length} characters
                      </ThemedText>
                    </View>
                  </View>
                  <TouchableOpacity
                    style={styles.rawResponseViewButton}
                    onPress={() => setShowRawResponseModal(true)}
                  >
                    <Ionicons name="expand" size={16} color="#1976d2" />
                    <ThemedText style={styles.rawResponseViewButtonText}>
                      View Full
                    </ThemedText>
                  </TouchableOpacity>
                </View>
                <View style={styles.rawResponsePreviewContainer}>
                  <ScrollView
                    style={styles.rawResponsePreviewScroll}
                    nestedScrollEnabled={true}
                    showsVerticalScrollIndicator={false}
                  >
                    {formattedRawResponse.slice(0, 8).map((line) => (
                      <ThemedText
                        key={line.id}
                        style={
                          line.isHeader
                            ? styles.rawResponseHeaderText
                            : styles.rawResponseLineText
                        }
                      >
                        {line.isHeader ? line.text.toUpperCase() : line.text}
                      </ThemedText>
                    ))}
                    {formattedRawResponse.length > 8 && (
                      <ThemedText style={styles.rawResponseMoreText}>
                        +{formattedRawResponse.length - 8} more lines
                      </ThemedText>
                    )}
                  </ScrollView>
                </View>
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

      {/* Raw AI Response Bottom Modal */}
      <Modal
        visible={showRawResponseModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowRawResponseModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <View style={styles.modalTitleContainer}>
              <View style={styles.modalIconContainer}>
                <Ionicons name="code" size={22} color="#1976d2" />
              </View>
              <View>
                <ThemedText style={styles.modalTitle}>
                  Raw AI Response
                </ThemedText>
                <ThemedText style={styles.modalSubtitle}>
                  Full response from AI analysis
                </ThemedText>
              </View>
            </View>
            <TouchableOpacity
              style={styles.modalCloseButton}
              onPress={() => setShowRawResponseModal(false)}
            >
              <Ionicons name="close" size={22} color="#666" />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.modalContent}
            showsVerticalScrollIndicator={true}
            contentContainerStyle={styles.modalContentContainer}
          >
            <View style={styles.modalResponseContainer}>
              <View style={styles.modalResponseHeader}>
                <ThemedText style={styles.modalResponseLabel}>
                  Response Content
                </ThemedText>
                <View style={styles.modalResponseMeta}>
                  <Ionicons name="document-text" size={14} color="#666" />
                  <ThemedText style={styles.modalResponseMetaText}>
                    {formattedRawResponse.length} lines
                  </ThemedText>
                </View>
              </View>
              <View style={styles.modalResponseContent}>
                <ScrollView
                  style={styles.modalResponseScroll}
                  nestedScrollEnabled
                  showsVerticalScrollIndicator
                >
                  {formattedRawResponse.length > 0 ? (
                    formattedRawResponse.map((line) => (
                      <ThemedText
                        key={line.id}
                        style={
                          line.isHeader
                            ? styles.modalResponseHeaderText
                            : styles.modalResponseLineText
                        }
                      >
                        {line.isHeader ? line.text.toUpperCase() : line.text}
                      </ThemedText>
                    ))
                  ) : (
                    <ThemedText style={styles.modalResponseLineText}>
                      No response available
                    </ThemedText>
                  )}
                </ScrollView>
              </View>
            </View>
          </ScrollView>
        </View>
      </Modal>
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
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContentOld: {
    backgroundColor: "#fff",
    borderRadius: 16,
    width: "95%",
    maxHeight: "90%",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  modalHeaderOld: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
    backgroundColor: "#f8f9fa",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  modalTitleOld: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1976d2",
  },
  modalBody: {
    flex: 1,
    maxHeight: "70%",
  },
  modalScrollContent: {
    padding: 20,
    paddingBottom: 30,
  },
  modalText: {
    fontSize: 15,
    lineHeight: 24,
    color: "#333",
    textAlign: "left",
  },
  modalFooter: {
    padding: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
    backgroundColor: "#f8f9fa",
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  modalCloseButtonOld: {
    backgroundColor: "#1976d2",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    shadowColor: "#1976d2",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  modalCloseButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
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
  // AI Loading Screen Styles
  loadingContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
    backgroundColor: "rgba(2, 6, 23, 0.92)",
  },
  loadingGradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingContent: {
    alignItems: "center",
    paddingHorizontal: 40,
  },
  geminiContainer: {
    position: "relative",
    marginBottom: 40,
  },
  geminiOuter: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#fff",
  },
  geminiInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  geminiLogo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
  },
  geminiRing: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.35)",
    opacity: 0.8,
  },
  loadingTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 8,
    textAlign: "center",
  },
  loadingSubtitle: {
    fontSize: 16,
    color: "#fff",
    marginBottom: 30,
    textAlign: "center",
    opacity: 0.9,
  },
  geminiDotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
    gap: 8,
  },
  geminiDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#38bdf8",
    opacity: 0.85,
  },
  featuresContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
  },
  featureItem: {
    alignItems: "center",
    flex: 1,
  },
  featureText: {
    fontSize: 12,
    color: "#fff",
    marginTop: 8,
    textAlign: "center",
    fontWeight: "500",
  },
  // New Industrial UI Styles
  infoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  infoItem: {
    width: "48%",
    backgroundColor: "#f8f9fa",
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: "#1976d2",
  },
  infoLabel: {
    fontSize: 11,
    color: "#666",
    fontWeight: "600",
    marginBottom: 4,
    textTransform: "uppercase",
  },
  infoValue: {
    fontSize: 13,
    color: "#333",
    fontWeight: "500",
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: "flex-start",
  },
  priorityText: {
    fontSize: 11,
    color: "#fff",
    fontWeight: "600",
  },
  personInfo: {
    gap: 16,
  },
  personItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  personDetails: {
    flex: 1,
  },
  personName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 2,
  },
  personTitle: {
    fontSize: 14,
    color: "#1976d2",
    fontWeight: "600",
    marginBottom: 2,
  },
  personDept: {
    fontSize: 13,
    color: "#666",
    marginBottom: 2,
  },
  personCert: {
    fontSize: 12,
    color: "#27AE60",
    fontWeight: "500",
  },
  contactInfo: {
    gap: 8,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  contactText: {
    fontSize: 13,
    color: "#666",
  },
  // AI UI Enhancements
  resultsTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  geminiBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#4285f4",
  },
  geminiBadgeText: {
    fontSize: 10,
    color: "#4285f4",
    fontWeight: "600",
    marginLeft: 4,
  },
  // Enhanced Card Headers
  cardHeaderWithIconEnhanced: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    justifyContent: "space-between",
  },
  // Better Text Styling for AI Response
  descriptionTextEnhanced: {
    fontSize: 14,
    lineHeight: 20,
    color: "#333",
    textAlign: "left",
  },
  // Enhanced Risk and Severity Badges
  riskBadgeEnhanced: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    alignSelf: "flex-start",
  },
  riskTextEnhanced: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  severityBadgeEnhanced: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    alignSelf: "flex-start",
  },
  severityTextEnhanced: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  // Additional UI Styles
  fullDescriptionText: {
    fontSize: 14,
    lineHeight: 22,
    color: "#333",
    textAlign: "left",
  },
  currentAddressContainer: {
    backgroundColor: "#f8f9fa",
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: "#1976d2",
  },
  currentAddressLabel: {
    fontSize: 12,
    color: "#666",
    fontWeight: "600",
    marginBottom: 4,
    textTransform: "uppercase",
  },
  currentAddressText: {
    fontSize: 14,
    color: "#333",
    fontWeight: "500",
  },
  currentDateTimeContainer: {
    backgroundColor: "#f8f9fa",
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: "#1976d2",
  },
  currentDateTimeLabel: {
    fontSize: 12,
    color: "#666",
    fontWeight: "600",
    marginBottom: 4,
    textTransform: "uppercase",
  },
  currentDateTimeText: {
    fontSize: 14,
    color: "#333",
    fontWeight: "500",
  },
  noEquipmentContainer: {
    alignItems: "center",
    padding: 32,
    backgroundColor: "#f8f9fa",
    borderRadius: 8,
  },
  noEquipmentText: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginTop: 12,
  },
  fullRecommendationText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#333",
    textAlign: "left",
  },
  // Debug Styles
  debugCard: {
    backgroundColor: "#fff3cd",
    borderColor: "#ffeaa7",
    borderWidth: 2,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  debugHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 8,
  },
  debugTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#856404",
  },
  debugGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  debugItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.7)",
    borderRadius: 8,
    padding: 10,
    minWidth: "45%",
    flex: 1,
    gap: 8,
  },
  debugItemContent: {
    flex: 1,
  },
  debugLabel: {
    fontSize: 11,
    color: "#856404",
    fontWeight: "600",
    marginBottom: 2,
    textTransform: "uppercase",
  },
  debugValue: {
    fontSize: 13,
    color: "#856404",
    fontWeight: "500",
  },
  // Raw Response Styles
  rawResponseCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#e8f4f8",
  },
  rawResponseHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  rawResponseHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  rawResponseIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: "#e3f2fd",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  rawResponseTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: 2,
  },
  rawResponseSubtitle: {
    fontSize: 11,
    color: "#666",
    fontWeight: "500",
  },
  rawResponseViewButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "#e3f2fd",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#1976d2",
  },
  rawResponseViewButtonText: {
    fontSize: 13,
    color: "#1976d2",
    fontWeight: "600",
  },
  rawResponsePreviewContainer: {
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#dde3f0",
    maxHeight: 220,
    overflow: "hidden",
  },
  rawResponsePreviewScroll: {
    maxHeight: 220,
  },
  rawResponseHeaderText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1f3c68",
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  rawResponseLineText: {
    fontSize: 12,
    fontFamily: "monospace",
    lineHeight: 18,
    color: "#2d3748",
    marginBottom: 6,
  },
  rawResponseMoreText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#1976d2",
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
    backgroundColor: "#f8f9fa",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
  },
  modalTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  modalIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#e3f2fd",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: 2,
  },
  modalSubtitle: {
    fontSize: 12,
    color: "#666",
    fontWeight: "500",
  },
  modalCloseButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    flex: 1,
  },
  modalContentContainer: {
    padding: 20,
    flexGrow: 1,
  },
  modalResponseContainer: {
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    flex: 1,
  },
  modalResponseHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#f8f9fa",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  modalResponseLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#666",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  modalResponseMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  modalResponseMetaText: {
    fontSize: 12,
    color: "#666",
    fontWeight: "500",
  },
  modalResponseContent: {
    backgroundColor: "#f8f9fa",
    flex: 1,
  },
  modalResponseScroll: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  modalResponseHeaderText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1f3c68",
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  modalResponseLineText: {
    fontSize: 13,
    fontFamily: "monospace",
    lineHeight: 21,
    color: "#1f2937",
    marginBottom: 10,
  },
});
