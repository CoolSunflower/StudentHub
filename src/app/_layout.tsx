import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Home",
        }}
      />

      <Stack.Screen
        name="students"
        options={{
          title: "Students",
        }}
      />

      <Stack.Screen
        name="student-details"
        options={{
          title: "Student Detail",
        }}
      />

      <Stack.Screen
        name="add-student"
        options={{
          title: "Add Student",
        }}
      />

      <Stack.Screen
        name="about"
        options={{
          title: "About",
        }}
      />
    </Stack>
  );
}