import { Inter_400Regular, Inter_700Bold, useFonts } from "@expo-google-fonts/inter";
import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

export default function About() {
  const [fontsLoaded] = useFonts({ Inter_400Regular, Inter_700Bold });

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      {/* Header with gradient */}
      <LinearGradient
        colors={["#0892D0", "#329BDF", "#5CA5EE", "#99BADD"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.header}
      >
        <View style={styles.headerRow}>
          <Link href=".." asChild>
            <TouchableOpacity style={styles.backButton} accessibilityLabel="Go back">
              <Text style={styles.backChevron}>‹</Text>
            </TouchableOpacity>
          </Link>
          <Text style={styles.headerTitle}>About Me</Text>
        </View>
      </LinearGradient>

      {/* Main content area */}
      <ScrollView style={styles.mainContainer} contentContainerStyle={styles.contentContainer}>
        <View style={styles.profileSection}>
          <Image
            source={require("../assets/images/react-logo.png")}
            style={styles.profileImage}
          />
          <Text style={styles.name}>Geric</Text>
          <Text style={styles.role}>Frontend Developer</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Who I Am</Text>
          <Text style={styles.paragraph}>
I’m a frontend developer passionate about crafting modern, responsive, and user-friendly interfaces. With a strong interest in UI/UX design, I strive to ensure that every product I create is both functional and visually engaging.
          </Text>
          <Text style={styles.paragraph}>
Beyond the frontend, I’m driven to build innovative solutions across both web and mobile platforms. My expertise includes working with modern frameworks like React and Vue for web development, as well as cross-platform mobile development using React Native and Flutter. I also enjoy designing intuitive user experiences with Figma, while leveraging backend technologies such as Python FastAPI and MySQL for complete end-to-end solutions.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Education</Text>
          <View style={styles.timeline}>
            <View style={styles.timelineItem}>
              <View style={styles.timelineDot} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineTitle}>Bachelor of Computer Science</Text>
                <Text style={styles.timelineSubtitle}>University of Technology</Text>
                <Text style={styles.timelineDate}>2023 - Present</Text>
              </View>
            </View>
            <View style={styles.timelineConnector} />
            <View style={styles.timelineItem}>
              <View style={styles.timelineDot} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineTitle}>Web Development Certification</Text>
                <Text style={styles.timelineSubtitle}>Online Learning Platform</Text>
                <Text style={styles.timelineDate}>2022</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Interests</Text>
          <View style={styles.interestContainer}>
            {["Mobile Dev", "UI/UX Design", "Open Source", "Tech Blogging"].map((interest, index) => (
              <View key={index} style={styles.interestTag}>
                <Text style={styles.interestText}>{interest}</Text>
              </View>
            ))}
          </View>
        </View>

        <Link href=".." asChild>
          <TouchableOpacity style={styles.footerButton}>
            <Text style={styles.footerButtonText}>Back to Home</Text>
          </TouchableOpacity>
        </Link>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },
  header: {
    paddingTop: 50,
    paddingBottom: 25,
    paddingHorizontal: 20,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  backButton: {
    height: 40,
    width: 40,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.25)",
    borderRadius: 20,
    marginRight: 10,
  },
  backChevron: {
    fontSize: 28,
    color: "#fff",
    fontWeight: "bold",
  },
  headerTitle: {
    fontSize: 26,
    color: "#fff",
    fontWeight: "700",
    fontFamily: "Inter_700Bold",
  },
  mainContainer: {
    flex: 1,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    backgroundColor: "#F5F7FA",
    marginTop: -20,
    paddingTop: 10,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  profileSection: {
    alignItems: "center",
    marginBottom: 20,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 12,
    borderWidth: 4,
    borderColor: "#fff",
  },
  name: {
    fontSize: 24,
    fontWeight: "700",
    color: "#2D3748",
    fontFamily: "Inter_700Bold",
  },
  role: {
    fontSize: 16,
    color: "#4A5568",
    marginTop: 4,
    fontFamily: "Inter_400Regular",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2D3748",
    marginBottom: 15,
    fontFamily: "Inter_700Bold",
  },
  paragraph: {
    fontSize: 15,
    lineHeight: 24,
    color: "#4A5568",
    marginBottom: 12,
    fontFamily: "Inter_400Regular",
  },
  timeline: {
    marginTop: 10,
  },
  timelineItem: {
    flexDirection: "row",
    marginBottom: 5,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#0892D0",
    marginTop: 5,
    marginRight: 10,
  },
  timelineConnector: {
    width: 2,
    height: 25,
    backgroundColor: "#CBD5E0",
    marginLeft: 5,
    marginBottom: 5,
  },
  timelineContent: {
    flex: 1,
  },
  timelineTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2D3748",
    fontFamily: "Inter_700Bold",
  },
  timelineSubtitle: {
    fontSize: 14,
    color: "#4A5568",
    marginTop: 2,
    fontFamily: "Inter_400Regular",
  },
  timelineDate: {
    fontSize: 12,
    color: "#718096",
    marginTop: 2,
    fontFamily: "Inter_400Regular",
  },
  interestContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 5,
  },
  interestTag: {
    backgroundColor: "#EBF8FF",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginRight: 10,
    marginBottom: 10,
  },
  interestText: {
    color: "#0892D0",
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
  footerButton: {
    backgroundColor: "#0892D0",
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 10,
  },
  footerButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    fontFamily: "Inter_400Regular",
  },
});
