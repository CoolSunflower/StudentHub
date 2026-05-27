import { View, Image, Text, Button, StyleSheet, useWindowDimensions } from "react-native";
import {router} from "expo-router";

export default function StudentHub () {
  const { width } = useWindowDimensions();
  return (
    <View style={styles.container}>
      {/* Local Image: App Logo */}
      <Image style={styles.logo} source = {require("../../assets/images/logo.png")} />

      {/* App Title */}
      <View><Text style={styles.title}>StudentHub</Text></View>

      {/* Navigation Options */}
      <View style={[
        styles.navigationButtonContainer,
        {
          flexDirection: width < 700 ? "column" : "row",
          alignItems: "center",
        }
      ]}>
        <View style={styles.navigationButton}><Button title = "View All Student" onPress={() => {router.push("/students")}}/></View>
        <View style={styles.navigationButton}><Button title = "Add Student" onPress={() => {router.push("/add-student")}}/></View>
        <View style={styles.navigationButton}><Button title = "About App" onPress={() => {router.push("/about")}}/></View>
      </View>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1, alignItems: "center", justifyContent: "center", padding: 20, backgroundColor: "white", 
  },
  logo: {
    height: 130, width: 150, marginBottom: 20
  },
  title: {
    fontSize: 32, fontWeight: "bold", marginBottom: 10, textAlign: "center"
  },
  navigationButtonContainer: {
    justifyContent: "center", width: "60%", marginTop: 10, gap: 15, transform: [{scale: 1.2}]
  },
  navigationButton: {
    width: 200,
  }
})