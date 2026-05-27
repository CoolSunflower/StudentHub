import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { router } from "expo-router";

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      {/* App Logo */}
      <Image source={require("../../assets/images/logo.png")} style={styles.logo} />

      {/* Project Name */}
      <Text style={styles.title}>StudentHub</Text>

      {/* Description */}
      <Text style={styles.description}>
        StudentHub is a simple Student Management
        application developed using React Native
        and Expo Router. The application allows
        users to view student details, add new
        students, and navigate between multiple
        screens.
      </Text>

      {/* Developer Info */}
      <View style={styles.infoCard}>
        <Text style={styles.infoText}>Developer: Adarsh Gupta</Text>
        <Text style={styles.infoText}>Technology: React Native + Expo Router</Text>
      </View>

      {/* Back Button */}
      <TouchableOpacity style={styles.button} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Go Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC", alignItems: "center", justifyContent: "center", padding: 20 },
  logo: { width: 150, height: 130, marginBottom: 20 },
  title: { fontSize: 32, fontWeight: "bold", marginBottom: 20 },
  description: { fontSize: 16, textAlign: "center", color: "#444", lineHeight: 24, marginBottom: 30 },
  infoCard: { width: "100%", backgroundColor: "white", padding: 20, borderRadius: 16, marginBottom: 30 },
  infoText: { fontSize: 16, marginBottom: 10, color: "#333" },
  button: { backgroundColor: "#2563EB", paddingVertical: 5, paddingHorizontal: 30, borderRadius: 20 },
  buttonText: { color: "white", fontSize: 16, fontWeight: "bold" },
});