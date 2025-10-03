import { Inter_400Regular, Inter_700Bold, useFonts } from "@expo-google-fonts/inter";
import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Project, useProjectsWithGitHub } from "./hooks/useProjectsWithGitHub";

// No local/static projects — show live GitHub repositories only
const staticProjects: Project[] = [];

// Project card component
function ProjectCard({ project }: { project: Project }) {
  return (
    <View style={[styles.projectCard, project.featured && styles.featuredCard, project.isLiveRepo && styles.liveRepoCard]}>
      {project.featured && (
        <View style={styles.featuredBadge}>
          <Text style={styles.featuredText}>Featured</Text>
        </View>
      )}
      
      {project.isLiveRepo && (
        <View style={styles.liveBadge}>
          <Text style={styles.liveText}>Live Repo</Text>
        </View>
      )}
      
      <Image source={project.image} style={styles.projectImage} />
      
      <View style={styles.projectContent}>
        <Text style={styles.projectTitle}>{project.title}</Text>
        <Text style={styles.projectDescription}>{project.description}</Text>
        
        <View style={styles.techContainer}>
          {project.technologies && project.technologies.map((tech, index) => (
            <View key={index} style={styles.techBadge}>
              <Text style={styles.techText}>{tech}</Text>
            </View>
          ))}
          
          {project.stars !== undefined && (
            <View style={styles.starBadge}>
              <Text style={styles.starText}>★ {project.stars}</Text>
            </View>
          )}
        </View>
        
        <View style={styles.projectActions}>
          {!project.isLiveRepo && (
            <TouchableOpacity style={styles.projectButton}>
              <Text style={styles.projectButtonText}>Details</Text>
            </TouchableOpacity>
          )}
          
          <TouchableOpacity 
            style={[styles.projectButton, project.isLiveRepo ? {} : styles.outlineButton]}
            onPress={() => Linking.openURL(project.githubUrl || 'https://github.com/gericgultiano')}
          >
            <Text style={project.isLiveRepo ? styles.projectButtonText : styles.outlineButtonText}>GitHub</Text>
          </TouchableOpacity>
        </View>
        
        {project.updatedAt && (
          <Text style={styles.updatedText}>
            Updated {new Date(project.updatedAt).toLocaleDateString()}
          </Text>
        )}
      </View>
    </View>
  );
}

export default function Projects() {
  const [fontsLoaded] = useFonts({ Inter_400Regular, Inter_700Bold });
  const { projects: allProjects, isLoading, error } = useProjectsWithGitHub(staticProjects, "gericgultiano", 6);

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
          <Text style={styles.headerTitle}>Projects</Text>
        </View>
        <Text style={styles.headerSubtitle}>
          Showcasing my development work
        </Text>
      </LinearGradient>

      {/* Main content */}
      <ScrollView
        style={styles.mainContainer}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.filterContainer}>
          <TouchableOpacity style={[styles.filterButton, styles.filterActive]}>
            <Text style={styles.filterActiveText}>All</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterText}>Mobile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterText}>Web</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterText}>UI/UX</Text>
          </TouchableOpacity>
        </View>

        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#0892D0" />
            <Text style={styles.loadingText}>Loading projects...</Text>
          </View>
        ) : error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : (
          <View style={styles.projectsGrid}>
            {allProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </View>
        )}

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
  filterContainer: {
    flexDirection: "row",
    marginBottom: 20,
    paddingHorizontal: 5,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: "transparent",
  },
  filterActive: {
    backgroundColor: "#0892D0",
  },
  filterText: {
    color: "#4A5568",
    fontFamily: "Inter_400Regular",
  },
  filterActiveText: {
    color: "#FFFFFF",
    fontFamily: "Inter_400Regular",
  },
  projectsGrid: {
    marginBottom: 20,
  },
  projectCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    marginBottom: 20,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 2,
  },
  featuredCard: {
    borderWidth: 2,
    borderColor: "#0892D0",
  },
  featuredBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#0892D0",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    zIndex: 1,
  },
  featuredText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
    fontFamily: "Inter_700Bold",
  },
  projectImage: {
    width: "100%",
    height: 180,
    resizeMode: "cover",
    backgroundColor: "#E2E8F0",
  },
  projectContent: {
    padding: 16,
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2D3748",
    marginBottom: 6,
    fontFamily: "Inter_700Bold",
  },
  projectDescription: {
    fontSize: 14,
    lineHeight: 20,
    color: "#4A5568",
    marginBottom: 12,
    fontFamily: "Inter_400Regular",
  },
  techContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 16,
  },
  techBadge: {
    backgroundColor: "#EBF8FF",
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  techText: {
    color: "#0892D0",
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  projectActions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  projectButton: {
    flex: 1,
    backgroundColor: "#0892D0",
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: "center",
    marginHorizontal: 5,
  },
  projectButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
  outlineButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#0892D0",
  },
  outlineButtonText: {
    color: "#0892D0",
    fontWeight: "600",
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
  footerButton: {
    backgroundColor: "#0892D0",
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 20,
  },
  footerButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    fontFamily: "Inter_400Regular",
  },
  githubSection: {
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
  githubSectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2D3748",
    marginBottom: 4,
    fontFamily: "Inter_700Bold",
  },
  loadingContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: "#4A5568",
    fontFamily: "Inter_400Regular",
  },
  errorContainer: {
    alignItems: "center",
    padding: 20,
  },
  errorText: {
    fontSize: 14,
    color: "#E53E3E",
    textAlign: "center",
    fontFamily: "Inter_400Regular",
  },
  liveRepoCard: {
    borderWidth: 1,
    borderColor: "#38A169",
  },
  liveBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#38A169",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    zIndex: 1,
  },
  liveText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
    fontFamily: "Inter_700Bold",
  },
  starBadge: {
    backgroundColor: "#FFF5B7",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  starText: {
    fontSize: 12,
    color: "#B7791F",
    fontFamily: "Inter_400Regular",
  },
  updatedText: {
    fontSize: 12,
    color: "#718096",
    fontFamily: "Inter_400Regular",
    marginTop: 8,
    textAlign: "right",
  },
});
