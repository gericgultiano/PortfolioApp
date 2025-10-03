import { Inter_400Regular, Inter_700Bold, useFonts } from "@expo-google-fonts/inter";
import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import React from "react";
import {
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// Define skill categories and their items
const skillData = [
  {
    category: "Frontend",
    skills: [
      { name: "React / React Native", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "HTML/CSS", level: 95 },
      { name: "JavaScript", level: 90 },
    ],
  },
  {
    category: "Development Tools",
    skills: [
      { name: "Git & GitHub", level: 80 },
      { name: "Expo", level: 85 },
      { name: "VS Code", level: 90 },
      { name: "Figma", level: 75 },
    ],
  },
  {
    category: "Backend & Database",
    skills: [
      { name: "Node.js", level: 75 },
      { name: "Express", level: 70 },
      { name: "MongoDB", level: 65 },
      { name: "Firebase", level: 80 },
    ],
  },
];

// Component for individual skill bar
function SkillBar({ name, level }: { name: string; level: number }) {
  const width = React.useRef(new Animated.Value(0)).current;
  
  React.useEffect(() => {
    Animated.timing(width, {
      toValue: level,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  }, []);

  return (
    <View style={styles.skillBar}>
      <View style={styles.skillLabelRow}>
        <Text style={styles.skillName}>{name}</Text>
        <Text style={styles.skillPercent}>{level}%</Text>
      </View>
      <View style={styles.progressBackground}>
        <Animated.View
          style={[
            styles.progressFill,
            {
              width: width.interpolate({
                inputRange: [0, 100],
                outputRange: ["0%", "100%"],
              }),
            },
          ]}
        />
      </View>
    </View>
  );
}

export default function Skills() {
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
          <Text style={styles.headerTitle}>Skills</Text>
        </View>
        <Text style={styles.headerSubtitle}>
          Technical expertise & capabilities
        </Text>
      </LinearGradient>

      {/* Main content */}
      <ScrollView
        style={styles.mainContainer}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Technical Summary</Text>
          <Text style={styles.summaryText}>
            As a frontend developer, I specialize in building responsive and interactive user interfaces
            using modern web technologies. My expertise lies in React and React Native development,
            with strong knowledge in TypeScript and JavaScript.
          </Text>
        </View>

        {/* Skill categories */}
        {skillData.map((category, index) => (
          <View key={index} style={styles.categoryCard}>
            <Text style={styles.categoryTitle}>{category.category}</Text>
            <View style={styles.skillsContainer}>
              {category.skills.map((skill, skillIndex) => (
                <SkillBar key={skillIndex} name={skill.name} level={skill.level} />
              ))}
            </View>
          </View>
        ))}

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
  headerSubtitle: {
    fontSize: 16,
    color: "#fff",
    marginTop: 5,
    marginLeft: 50,
    fontFamily: "Inter_400Regular",
    opacity: 0.9,
  },
  mainContainer: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -20,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  summaryCard: {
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
  summaryTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2D3748",
    marginBottom: 10,
    fontFamily: "Inter_700Bold",
  },
  summaryText: {
    fontSize: 15,
    lineHeight: 24,
    color: "#4A5568",
    fontFamily: "Inter_400Regular",
  },
  categoryCard: {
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
  categoryTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2D3748",
    marginBottom: 16,
    fontFamily: "Inter_700Bold",
  },
  skillsContainer: {
    marginTop: 5,
  },
  skillBar: {
    marginBottom: 16,
  },
  skillLabelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  skillName: {
    fontSize: 14,
    color: "#4A5568",
    fontFamily: "Inter_400Regular",
  },
  skillPercent: {
    fontSize: 14,
    color: "#0892D0",
    fontWeight: "700",
    fontFamily: "Inter_400Regular",
  },
  progressBackground: {
    height: 8,
    backgroundColor: "#E2E8F0",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: 8,
    backgroundColor: "#0892D0",
    borderRadius: 4,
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
