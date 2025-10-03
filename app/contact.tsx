import { Inter_400Regular, Inter_700Bold, useFonts } from "@expo-google-fonts/inter";
import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// Contact method component
function ContactMethod({ 
  icon, 
  title, 
  value, 
  action 
}: { 
  icon: string; 
  title: string; 
  value: string; 
  action: () => void;
}) {
  return (
    <TouchableOpacity style={styles.contactMethodCard} onPress={action}>
      <View style={styles.contactMethodIcon}>
        <Text style={styles.iconText}>{icon}</Text>
      </View>
      <View style={styles.contactMethodContent}>
        <Text style={styles.contactMethodTitle}>{title}</Text>
        <Text style={styles.contactMethodValue}>{value}</Text>
      </View>
      <Text style={styles.contactArrow}>›</Text>
    </TouchableOpacity>
  );
}

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [fontsLoaded] = useFonts({ Inter_400Regular, Inter_700Bold });

  if (!fontsLoaded) return null;

  const handleSendEmail = () => {
    Linking.openURL("mailto:developer@example.com");
  };

  const handlePhoneCall = () => {
    const phoneNumber = Platform.OS === 'android' ? 'tel:+639956140268' : 'telprompt:+1234567890';
    Linking.openURL(phoneNumber);
  };

  const handleOpenLocation = () => {
    // Opens a map with a specific location
    const location = encodeURIComponent("Davao City, PH");
    const url = Platform.select({
      ios: `maps:0,0?q=${location}`,
      android: `geo:0,0?q=${location}`,
    });
    if (url) {
      Linking.openURL(url);
    }
  };

  const handleFormSubmit = () => {
    // Validate form
    if (!name.trim() || !email.trim() || !message.trim()) {
      Alert.alert("Missing Information", "Please fill in all fields.");
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      Alert.alert("Invalid Email", "Please enter a valid email address.");
      return;
    }

    // In a real app, you would send this data to a server
    Alert.alert(
      "Message Sent",
      "Thank you for your message. I'll get back to you soon!",
      [{ text: "OK", onPress: () => {
        setName("");
        setEmail("");
        setMessage("");
      }}]
    );
  };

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
          <Text style={styles.headerTitle}>Contact Me</Text>
        </View>
        <Text style={styles.headerSubtitle}>
          Let's get in touch
        </Text>
      </LinearGradient>

      {/* Main content */}
      <ScrollView
        style={styles.mainContainer}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Contact methods section */}
        <View style={styles.contactMethodsSection}>
          <Text style={styles.sectionTitle}>Contact Information</Text>
          
          <ContactMethod 
            icon="✉️" 
            title="Email" 
            value="geric@gmail.com"
            action={handleSendEmail}
          />
          
          <ContactMethod 
            icon="📱" 
            title="Phone" 
            value="+639956140268"
            action={handlePhoneCall}
          />
          
          <ContactMethod 
            icon="📍" 
            title="Location" 
            value="Davao City, PH"
            action={handleOpenLocation}
          />
        </View>

        {/* Contact form section */}
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Send a Message</Text>
          
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Your Name</Text>
            <TextInput
              style={styles.textInput}
              value={name}
              onChangeText={setName}
              placeholder="John Doe"
              placeholderTextColor="#A0AEC0"
            />
          </View>
          
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Email Address</Text>
            <TextInput
              style={styles.textInput}
              value={email}
              onChangeText={setEmail}
              placeholder="johndoe@example.com"
              placeholderTextColor="#A0AEC0"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
          
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Message</Text>
            <TextInput
              style={[styles.textInput, styles.messageInput]}
              value={message}
              onChangeText={setMessage}
              placeholder="Write your message here..."
              placeholderTextColor="#A0AEC0"
              multiline
              textAlignVertical="top"
              numberOfLines={5}
            />
          </View>
          
          <TouchableOpacity style={styles.submitButton} onPress={handleFormSubmit}>
            <Text style={styles.submitButtonText}>Send Message</Text>
          </TouchableOpacity>
        </View>

        {/* Social Media Links */}
        <View style={styles.socialLinksSection}>
          <Text style={styles.sectionTitle}>Social Media</Text>
          
          <View style={styles.socialButtonsContainer}>
            <TouchableOpacity 
              style={styles.socialButton} 
              onPress={() => Linking.openURL('https://github.com')}
            >
              <Text style={styles.socialIcon}>GitHub</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.socialButton} 
              onPress={() => Linking.openURL('https://linkedin.com')}
            >
              <Text style={styles.socialIcon}>LinkedIn</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.socialButton} 
              onPress={() => Linking.openURL('https://twitter.com')}
            >
              <Text style={styles.socialIcon}>Twitter</Text>
            </TouchableOpacity>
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2D3748",
    marginBottom: 16,
    fontFamily: "Inter_700Bold",
  },
  contactMethodsSection: {
    marginBottom: 24,
  },
  contactMethodCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 2,
  },
  contactMethodIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#EBF8FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  iconText: {
    fontSize: 20,
  },
  contactMethodContent: {
    flex: 1,
  },
  contactMethodTitle: {
    fontSize: 16,
    color: "#2D3748",
    fontWeight: "600",
    fontFamily: "Inter_700Bold",
  },
  contactMethodValue: {
    fontSize: 14,
    color: "#4A5568",
    marginTop: 2,
    fontFamily: "Inter_400Regular",
  },
  contactArrow: {
    fontSize: 24,
    color: "#0892D0",
    fontWeight: "bold",
  },
  formSection: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 2,
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    color: "#4A5568",
    marginBottom: 8,
    fontFamily: "Inter_400Regular",
  },
  textInput: {
    backgroundColor: "#F7FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: "#2D3748",
    fontFamily: "Inter_400Regular",
  },
  messageInput: {
    height: 120,
    paddingTop: 12,
  },
  submitButton: {
    backgroundColor: "#0892D0",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 8,
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    fontFamily: "Inter_400Regular",
  },
  socialLinksSection: {
    marginBottom: 24,
  },
  socialButtonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  socialButton: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    marginHorizontal: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 2,
  },
  socialIcon: {
    fontSize: 14,
    color: "#0892D0",
    fontWeight: "600",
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
