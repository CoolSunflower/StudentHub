import { Text, StyleSheet, ScrollView } from 'react-native';
import StudentCard from "../components/StudentCard";
import { studentsData } from "../data/students";

export default function StudentsScreen() {
    return (
        <ScrollView style={styles.container}>
            {/* Heading */}
            <Text style={styles.heading}>Students List</Text>

            {/* Each Student Display */}
            {studentsData.map((student) => (
                <StudentCard key={student.id} student={student} />
            ))}
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1, backgroundColor: "#F8FAFC", padding: 20
    },
    heading: {
        fontSize: 32, fontWeight: "bold", marginBottom: 20, textAlign: "center"
    }
})