import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, Platform } from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import { studentsData } from "../data/students";

export default function AddStudentScreen() {
  // Form States
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");
  const [course, setCourse] = useState("");
  const [gender, setGender] = useState("");

  // Add Student Function
  const handleAddStudent = () => {
    // Validation
    if (!name || !grade || !course || !(gender === "male" || gender === "female")) {
        if (Platform.OS === "web") {
            window.alert("Error: Please fill all fields correctly (gender only male or female)");
        } else {
            Alert.alert("Error", "Please fill all fields correctly (gender only male or female)");
        }
        return;
    }

    // Create New Student
    const newStudent = {
      id: studentsData.length + 1,
      name,
      grade,
      course,
      gender: gender as "male" | "female",
    };

    // Add to Shared Array
    studentsData.push(newStudent);

    // Success Message
    if (Platform.OS === "web") {
        window.alert("Student Added Successfully");
    } else {
        Alert.alert("Success", "Student Added Successfully");
    }

    // Navigate to students
    router.push("/students");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Add Student</Text>

      {/* Name Input */}
      <TextInput
        placeholder="Enter Student Name"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      {/* Grade Input */}
      <TextInput
        placeholder="Enter Grade"
        style={styles.input}
        value={grade}
        onChangeText={setGrade}
      />

      {/* Course Input */}
      <TextInput
        placeholder="Enter Course"
        style={styles.input}
        value={course}
        onChangeText={setCourse}
      />

      {/* Gender Input */}
      <TextInput
        placeholder="Enter Gender"
        style={styles.input}
        value={gender}
        onChangeText={setGender}
      />

      {/* Submit Button */}
      <TouchableOpacity style={styles.button} onPress={handleAddStudent}>
        <Text style={styles.buttonText}>Add Student</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC", padding: 20, justifyContent: "center" },
  heading: { fontSize: 32, fontWeight: "bold", textAlign: "center", marginBottom: 30 },
  input: { backgroundColor: "white", padding: 15, borderRadius: 12, marginBottom: 20, fontSize: 16 },
  button: { backgroundColor: "#2563EB", paddingVertical: 5, borderRadius: 20, alignItems: "center" },
  buttonText: { color: "white", fontSize: 18, fontWeight: "bold" },
});