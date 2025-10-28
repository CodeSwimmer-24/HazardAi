import { ThemedText } from "@/components/themed-text";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Dimensions,
  KeyboardAvoidingView,
  Linking,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const { height } = Dimensions.get("window");

export default function LoginScreen() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert("Error", "Please enter both username and password");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      if (username === "admin" && password === "password") {
        router.push("/(tabs)");
      } else {
        Alert.alert("Error", "Invalid username or password");
      }
      setIsLoading(false);
    }, 1500);
  };

  const handleWhatsApp = () => {
    const phone = "+1234567890"; // replace with your WhatsApp number
    const url = `https://wa.me/${phone}`;
    Linking.openURL(url);
  };

  const handleCall = () => {
    const phone = "+1234567890"; // replace with your call number
    const url = `tel:${phone}`;
    Linking.openURL(url);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : -50}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

          <LinearGradient
            colors={["#ffffff", "#f8f9fa", "#e3f2fd"]}
            style={styles.gradient}
          >
            {/* Header Section */}
            <View style={styles.header}>
              <View style={styles.logoContainer}>
                <View style={styles.logoBackground}>
                  <Ionicons name="shield-checkmark" size={40} color="#1976d2" />
                </View>
              </View>

              <ThemedText type="title" style={styles.title}>
                AI Hazard Detection
              </ThemedText>
              <ThemedText style={styles.subtitle}>
                Advanced Safety Management System
              </ThemedText>
            </View>

            {/* WhatsApp & Call Support */}
            <View style={styles.supportSection}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <TouchableOpacity
                  style={[styles.supportButton, { backgroundColor: "#E9F7EF" }]}
                  onPress={handleWhatsApp}
                >
                  <Ionicons name="logo-whatsapp" size={22} color="#25D366" />
                  <Text style={styles.supportText}>Wapp text Support</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.supportButton, { backgroundColor: "#E3F2FD" }]}
                  onPress={handleCall}
                >
                  <Ionicons name="call-outline" size={20} color="#1976d2" />
                  <Text style={styles.supportText}>Call Text Support</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.dividerContainer}>
                <View style={styles.line} />
                <Text style={styles.orText}>Or</Text>
                <View style={styles.line} />
              </View>
            </View>

            {/* Login Form */}
            <View style={styles.formContainer}>
              <View style={styles.form}>
                <View style={styles.inputContainer}>
                  <View style={styles.inputIcon}>
                    <Ionicons name="person-outline" size={20} color="#1976d2" />
                  </View>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter your UserId"
                    placeholderTextColor="#999999"
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </View>

                <View style={styles.inputContainer}>
                  <View style={styles.inputIcon}>
                    <Ionicons
                      name="lock-closed-outline"
                      size={20}
                      color="#1976d2"
                    />
                  </View>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter your password"
                    placeholderTextColor="#999999"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                    style={styles.eyeButton}
                  >
                    <Ionicons
                      name={showPassword ? "eye-off-outline" : "eye-outline"}
                      size={20}
                      color="#999999"
                    />
                  </TouchableOpacity>
                </View>

                {/* Links */}
                <Text style={styles.registerText}>
                  If not registered then{" "}
                  <Text
                    style={styles.registerLink}
                    onPress={() => router.push("/register")}
                  >
                    click here to register
                  </Text>
                </Text>
                <Text
                  style={styles.forgotText}
                  onPress={() => router.push("/forgot-password")}
                >
                  Forgot password?
                </Text>

                {/* Sign In Button */}
                <TouchableOpacity
                  style={[
                    styles.loginButton,
                    isLoading && styles.loginButtonDisabled,
                  ]}
                  onPress={handleLogin}
                  disabled={isLoading}
                >
                  <LinearGradient
                    colors={
                      isLoading
                        ? ["#bdbdbd", "#9e9e9e"]
                        : ["#1976d2", "#1565c0"]
                    }
                    style={styles.loginButtonGradient}
                  >
                    {isLoading ? (
                      <Ionicons
                        name="hourglass-outline"
                        size={20}
                        color="white"
                      />
                    ) : (
                      <Ionicons name="arrow-forward" size={20} color="white" />
                    )}
                    <Text style={styles.loginButtonText}>
                      {isLoading ? "Signing In..." : "Sign In"}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          </LinearGradient>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#ffffff" },
  gradient: { flex: 1 },
  header: {
    alignItems: "center",
    paddingTop: height * 0.1,
    paddingHorizontal: 32,
  },
  logoContainer: { marginBottom: 24 },
  logoBackground: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#e3f2fd",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#bbdefb",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1a1a1a",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#666666",
    textAlign: "center",
    lineHeight: 24,
  },
  supportSection: {
    marginTop: 40,
    paddingHorizontal: 32,
  },
  supportButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 12,
    width: "49%",
  },
  supportText: {
    marginLeft: 10,
    fontSize: 12,
    fontWeight: "400",
    color: "#505050",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 20,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#ddd",
  },
  orText: {
    marginHorizontal: 10,
    fontSize: 14,
    color: "#999",
  },
  formContainer: {
    flex: 1,
    paddingHorizontal: 32,
  },
  form: {
    marginTop: 8,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  inputIcon: { paddingHorizontal: 16, paddingVertical: 16 },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#333333",
    paddingVertical: 16,
    paddingRight: 16,
  },
  eyeButton: { padding: 16 },
  registerText: {
    fontSize: 12,
    color: "#555",
    marginTop: 8,
  },
  registerLink: {
    color: "#3d5afe",
    fontWeight: "600",
  },
  forgotText: {
    color: "#3d5afe",
    fontSize: 12,
    marginTop: 8,
  },
  loginButton: {
    borderRadius: 12,
    overflow: "hidden",
    marginTop: 20,
  },
  loginButtonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  loginButtonDisabled: { opacity: 0.7 },
  loginButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 8,
  },
});
