import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { useLocalSearchParams, router } from "expo-router";

export default function StudentDetailsScreen() {
  // Receive Parameters from Students Page
  const { id, name, grade, course, gender } = useLocalSearchParams();
  const avatarLink = gender === "male" ? 
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK6lqZS493h8S9R6r6AddiJwevr15EG-XE5Q&s" :
        "https://www.svgrepo.com/show/382096/female-avatar-girl-face-woman-user.svg";

  // Random attendance for demo
  const attendance = "92%";

  return (
    <View style={styles.container}>
      {/* Profile Image */}
      <Image source={{uri: avatarLink}} style={styles.avatar} />

      {/* Student Name */}
      <Text style={styles.name}> {name} </Text>

      {/* Student Information Card */}
      <View style={styles.infoCard}>
        <Text style={{fontSize: 18}}>Student ID: {id}</Text>
        <Text style={{fontSize: 18}}>Grade: {grade}</Text>
        <Text style={{fontSize: 18}}>Course: {course}</Text>
        <Text style={{fontSize: 18}}>Attendance: {attendance}</Text>
      </View>

      {/* Back Button */}
      <TouchableOpacity style={styles.button} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Back to Students</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC", alignItems: "center", padding: 20 },
  avatar: { width: 140, height: 140, marginBottom: 20 },
  name: { fontSize: 32, fontWeight: "bold", marginBottom: 20 },
  infoCard: { width: "100%", backgroundColor: "white", flexDirection: "column", gap: 15, padding: 20, borderRadius: 18, marginBottom: 30 },
  button: { backgroundColor: "#2563EB", paddingVertical: 5, paddingHorizontal: 30, borderRadius: 20 },
  buttonText: { color: "white", fontSize: 16, fontWeight: "bold" }
});