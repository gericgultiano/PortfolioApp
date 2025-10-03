import { Inter_400Regular, Inter_700Bold, useFonts } from "@expo-google-fonts/inter";
import { LinearGradient } from "expo-linear-gradient";
import { Link, useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Animated,
  Image,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
// Icon components using undraw SVG assets
function AboutIcon({ size = 56 }: { size?: number }) {
  const src = Platform.OS === "ios"
    ? require("../assets/images/react-logo.png")
    : require("../assets/images/undraw_developer-avatar_f6ac (1).svg");

  return <Image source={src} style={{ width: size, height: size }} resizeMode="contain" />;
}

function SkillsIcon({ size = 56 }: { size?: number }) {
  const src = Platform.OS === "ios"
    ? require("../assets/images/react-logo.png")
    : require("../assets/images/undraw_programming_65t2.svg");

  return <Image source={src} style={{ width: size, height: size }} resizeMode="contain" />;
}

function ProjectsIcon({ size = 56 }: { size?: number }) {
  const src = Platform.OS === "ios"
    ? require("../assets/images/react-logo.png")
    : require("../assets/images/undraw_developer-activity_4zqd.svg");

  return <Image source={src} style={{ width: size, height: size }} resizeMode="contain" />;
}

function ContactIcon({ size = 56 }: { size?: number }) {
  const src = Platform.OS === "ios"
    ? require("../assets/images/react-logo.png")
    : require("../assets/images/undraw_emails_085h.svg");

  return <Image source={src} style={{ width: size, height: size }} resizeMode="contain" />;
}

export default function Index() {
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const router = useRouter();
  const scale = useRef(new Animated.Value(1)).current;
  const [fontsLoaded] = useFonts({ Inter_400Regular, Inter_700Bold });

  if (!fontsLoaded) return null; // or a loading placeholder
  return (
    <View style={styles.container}>
      {/* Header block: top row (icons) and hero placed together with linear gradient */}
      <LinearGradient
        colors={["#0892D0", "#329BDF", "#5CA5EE", "#99BADD"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.headerBlock}
      >
        <View style={styles.headerRow}>
          <Pressable
            style={styles.sidebarIcon}
            accessibilityLabel="Open sidebar"
            onPress={() => setSidebarVisible(true)}
          >
            <Text style={styles.sidebarText}>☰</Text>
          </Pressable>

          <Image
            source={require("../assets/images/react-logo.png")}
            style={styles.userImage}
            accessibilityLabel="User avatar"
          />
        </View>

        {/* Main greeting area moved onto the header */}
        <View style={styles.heroRow}>
          <View style={styles.heroLeft}>
            <Text style={styles.title}>
              <Text style={styles.titleHello}>Hello!</Text>{" "}
              <Text style={styles.titleName}>Im Geric,</Text>
            </Text>
            <Text style={styles.subtitle}>a student Developer</Text>
          </View>

          <View style={styles.heroRight}>
            <Pressable
              onPress={() => router.push("./contact")}
              onPressIn={() => {
                Animated.spring(scale, { toValue: 0.95, useNativeDriver: true }).start();
              }}
              onPressOut={() => {
                Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();
              }}
            >
              <Animated.View style={[styles.hireButton, { transform: [{ scale }] }]}>
                <Text style={styles.hireButtonText}>Hire me</Text>
              </Animated.View>
            </Pressable>
          </View>
        </View>
      </LinearGradient>

      {/* Sidebar modal (slide-in) */}
      <Modal
        visible={sidebarVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSidebarVisible(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setSidebarVisible(false)}>
          {/* empty to capture backdrop presses */}
        </Pressable>

        <View style={styles.sidebarPanel}>
          <View style={styles.sidebarHeader}>
            <Text style={styles.sidebarTitle}>Menu</Text>
            <Pressable onPress={() => setSidebarVisible(false)} style={styles.closeButton} accessibilityLabel="Close sidebar">
              <Text style={styles.closeText}>✕</Text>
            </Pressable>
          </View>

          <View style={styles.sidebarLinks}>
            <Link href="./about" onPress={() => setSidebarVisible(false)} style={styles.sidebarLink}>
              About
            </Link>
            <Link href="./projects" onPress={() => setSidebarVisible(false)} style={styles.sidebarLink}>
              Projects
            </Link>
            <Link href="./skills" onPress={() => setSidebarVisible(false)} style={styles.sidebarLink}>
              Skills
            </Link>
            <Link href="./contact" onPress={() => setSidebarVisible(false)} style={styles.sidebarLink}>
              Contact
            </Link>
          </View>
        </View>
      </Modal>

      {/* Main container that holds dashboard (now scrollable) */}
      <ScrollView style={styles.mainContainer} contentContainerStyle={styles.mainContentContainer}>

        {/* Dashboard section inside main container: replicates nav as a grid (useful for larger screens) */}
        <View style={styles.dashboard}>
          <Text style={styles.dashboardTitle}>Dashboard</Text>
          <View style={styles.grid}>
            <Link href="./about" style={styles.button}>
              <View style={styles.buttonContent}>
                <AboutIcon size={72} />
                <Text style={styles.buttonText}>About Me</Text>
              </View>
            </Link>
            <Link href="./skills" style={styles.button}>
              <View style={styles.buttonContent}>
                <SkillsIcon size={72} />
                <Text style={styles.buttonText}>Skills</Text>
              </View>
            </Link>
            <Link href="./projects" style={styles.button}>
              <View style={styles.buttonContent}>
                <ProjectsIcon size={72} />
                <Text style={styles.buttonText}>Projects</Text>
              </View>
            </Link>
            <Link href="./contact" style={styles.button}>
              <View style={styles.buttonContent}>
                <ContactIcon size={72} />
                <Text style={styles.buttonText}>Contact</Text>
              </View>
            </Link>
          </View>
        </View>

        {/* Feedback section: horizontal sliding carousel */}
        <View style={styles.feedbackSection}>
          <Text style={styles.dashboardTitle}>What other people say</Text>
          <ScrollView
            style={styles.feedbackCarousel}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            decelerationRate="fast"
            snapToAlignment="center"
            contentContainerStyle={styles.feedbackCarouselContent}
          >
            <View style={styles.feedbackCard}>
              <Text style={styles.feedbackQuote}>“Geric is a quick learner — delivered a polished UI in record time.”</Text>
              <Text style={styles.feedbackAuthor}>— Alex M., Product Manager</Text>
            </View>

            <View style={styles.feedbackCard}>
              <Text style={styles.feedbackQuote}>“Thoughtful, communicative, and always willing to iterate.”</Text>
              <Text style={styles.feedbackAuthor}>— Priya K., Designer</Text>
            </View>

            <View style={styles.feedbackCard}>
              <Text style={styles.feedbackQuote}>“Great attention to detail and a pleasure to work with.”</Text>
              <Text style={styles.feedbackAuthor}>— Marcus L., Engineer</Text>
            </View>
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },
  mainContainer: {
    width: "100%",
    height: "100%",
    marginTop: -60,
    zIndex: 10,
    elevation: 15,
    position: "relative",
    paddingTop: 20,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    backgroundColor: "#fafbfc",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  sidebarPanel: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    width: "72%",
    backgroundColor: "#fff",
    padding: 18,
    elevation: 6,
  },
  sidebarHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sidebarTitle: {
    fontSize: 20,
    fontWeight: "700",
    fontFamily: "Inter_700Bold",
  },
  closeButton: {
    padding: 8,
  },
  closeText: {
    fontSize: 18,
  },
  sidebarLinks: {
    marginTop: 8,
  },
  sidebarLink: {
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    color: "#0366d6",
    fontWeight: "600",
    fontFamily: "Inter_400Regular",
  },
  headerBlock: {
    width: "100%",
    backgroundColor: "#fafafa",
    paddingTop: 50,
    paddingBottom: 50,
    paddingHorizontal: 12,
    minHeight: 180,
    zIndex: 0,
    elevation: 0,
  },
  
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginTop: 8,
    color: "#ffffffff",
    fontFamily: "Inter_700Bold",
  },
  subtitle: {
    fontSize: 16,
    color: "#ffffffff",
    marginTop: 6,
    marginBottom: 24,
    fontFamily: "Inter_400Regular",
  },
  headerRow: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },
  sidebarIcon: {
    padding: 8,
  },
  sidebarText: {
    fontSize: 26,
    color: "#ffffff",
    fontFamily: "Inter_700Bold",
  },
  userImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  heroRow: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  heroLeft: {
    flex: 1,
  },
  heroRight: {
    marginLeft: 12,
  },
  hireButton: {
    backgroundColor: "#0858D0",
    color: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    textAlign: "center",
    fontWeight: "600",
  },
  hireButtonText: {
    color: "#fff",
    fontWeight: "400",
    textAlign: "center",
    fontFamily: "Inter_400Regular",
  },

  titleHello: {
    fontWeight: "400",
    fontFamily: "Inter_400Regular",
  },
  titleName: {
    fontFamily: "Inter_700Bold",
  },
  nav: {
    width: "100%",
    gap: 12,
  },
  dashboard: {
    width: "100%",

    marginBottom: 24,
    padding: 24,
  
    elevation: 4,
  },
  dashboardTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 20,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.5,
  },
  grid: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    // use vertical spacing via margins on children
  },
  button: {
    backgroundColor: "#ffffff",
    color: "#333333",
    paddingVertical: 24,
    paddingHorizontal: 20,
    borderRadius: 16,
    textAlign: "center",
    fontWeight: "400",
    width: "48%",
    marginVertical: 8,
    fontFamily: "Inter_400Regular",
    alignItems: "center",
    justifyContent: "center",
    minHeight: 160,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#f0f0f0",
  },
  buttonText: {
    marginTop: 12,
    fontSize: 16,
    color: "#333333",
    fontFamily: "Inter_400Regular",
  },
  buttonContent: {
    alignItems: "center",
    justifyContent: "center",
  },
  iconPlaceholder: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
  },
  iconPlaceholderText: {
    color: "#fff",
    fontWeight: "700",
    fontFamily: "Inter_700Bold",
  },
  // ScrollView content container so padding isn't clipped by mainContainer
  mainContentContainer: {
    paddingBottom: 60,
    paddingTop: 8,
  },
  feedbackSection: {
    marginTop: 16,
    marginHorizontal: 20,
    paddingVertical: 24,
    paddingHorizontal: 24,
    backgroundColor: "#ffffff",
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  feedbackCarousel: {
    marginTop: 8,
  },
  feedbackCarouselContent: {
    paddingHorizontal: 12,
  },
  feedbackCard: {
    width: 300,
    backgroundColor: "#fafbfc",
    borderRadius: 16,
    padding: 20,
    marginRight: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1,
    borderColor: "#f0f2f5",
  },
  feedbackQuote: {
    fontSize: 16,
    color: "#2c3e50",
    marginBottom: 16,
    fontFamily: "Inter_400Regular",
    lineHeight: 24,
    fontStyle: "italic",
  },
  feedbackAuthor: {
    fontSize: 14,
    color: "#5a6c7d",
    fontFamily: "Inter_700Bold",
    letterSpacing: 0.2,
  },
});
