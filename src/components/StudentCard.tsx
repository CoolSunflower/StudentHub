import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { Student } from "../data/students";

export default function StudentCard({ student } : { student : Student }) {
    const avatarLink = student.gender === "male" ? 
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK6lqZS493h8S9R6r6AddiJwevr15EG-XE5Q&s" :
        "https://www.svgrepo.com/show/382096/female-avatar-girl-face-woman-user.svg";
    
    return (
        <View style={styles.card}>
            {/* Display Breif Information */}
            <View style={styles.topContainer}>
                {/* Avatar Image */}
                <Image source={{uri: avatarLink}} style={styles.avatar}/>

                <View style={styles.infoContainer}>
                    <Text style={styles.name}>{student.name}</Text>

                    <Text style={styles.course}>
                        {student.course}
                    </Text>

                    <View style={styles.gradeBadge}>
                        <Text style={styles.gradeText}>
                            Grade: {student.grade}
                        </Text>
                    </View>
                </View>
            </View>

            {/* More Information Button */}
            <TouchableOpacity
                style={styles.button}
                onPress={() => {
                    router.push({
                        pathname: "/student-details",
                        params: {
                            id: student.id,
                            name: student.name,
                            grade: student.grade,
                            course: student.course,
                            gender: student.gender
                        },
                    });
                }}
            >
                <Text style={styles.buttonText}>
                    View Details
                </Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    card: { backgroundColor: "white", borderRadius: 18, padding: 16, marginBottom: 16 },
    topContainer: { flexDirection: "row", alignItems: "center" },
    avatar: { width: 72, height: 72, marginRight: 16 },
    infoContainer: { flex: 1 },
    name: { fontSize: 20, fontWeight: "bold", marginBottom: 4 },
    course: { fontSize: 15, marginBottom: 4 },
    gradeBadge: { backgroundColor: "#DBEAFE", borderRadius: 20, alignSelf: "flex-start", paddingHorizontal: 20, paddingVertical: 5 },
    gradeText: { color: "#1D4ED8", fontWeight: "bold" },
    button: { marginTop: 16, backgroundColor: "#2563EB", paddingVertical: 5, borderRadius: 20, alignItems: "center" },
    buttonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "500" },
})