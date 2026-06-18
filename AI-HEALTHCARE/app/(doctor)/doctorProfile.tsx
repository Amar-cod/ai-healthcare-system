// ========================================
// FILE 1: app/(doctor)/doctorProfile.tsx
// ========================================

import { useRef, useEffect, useState } from "react";
import { router } from "expo-router";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  Platform,
  Animated,
  Alert,
} from "react-native";

const doctorData = {
  name: "Dr. Sunita Devi",
  degree: "MBBS, MD",
  spec: "General Physician",
  exp: "8 years",
  phone: "+91 98765 43210",
  email: "doctor@gmail.com",
  address: "Primary Health Center, Dist. Durg, CG",
  regNo: "MCI-2024-CG-12345",
  languages: "Hindi, English, Chhattisgarhi",
  joined: "Jan 2024",
  totalPatients: 124,
  rating: 4.8,
  reviews: 89,
};

const stats = [
  { emoji: "👥", label: "Patients", value: "124", color: "#1a7a68", bg: "#e8f8f4" },
  { emoji: "⭐", label: "Rating", value: "4.8", color: "#f4a261", bg: "#fff5ee" },
  { emoji: "📅", label: "Experience", value: "8 yrs", color: "#4CAF50", bg: "#e8f5e9" },
];

export default function DoctorProfileScreen() {
  const [isAvailable, setIsAvailable] = useState(true);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 60, friction: 8, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Kya aap sure hain? Logout karna chahte hain?",
      [
        { text: "Nahi", style: "cancel" },
        { text: "Haan, Logout", style: "destructive", onPress: () => router.replace("/") },
      ]
    );
  };

  const toggleAvailability = () => {
    setIsAvailable(!isAvailable);
    Alert.alert(
      isAvailable ? "Status: Busy" : "Status: Available",
      isAvailable
        ? "Aap ab Busy hain. Patients ko notification jayegi."
        : "Aap ab Available hain. Patients consult kar sakte hain!"
    );
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#1a7a68" />

      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>👨‍⚕️ My Profile</Text>
        <TouchableOpacity style={styles.editBtn}>
          <Text style={styles.editText}>✏️ Edit</Text>
        </TouchableOpacity>
      </Animated.View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Avatar Section */}
        <Animated.View style={[styles.avatarSection, { opacity: fadeAnim }]}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarEmoji}>👩‍⚕️</Text>
          </View>
          <Text style={styles.doctorName}>{doctorData.name}</Text>
          <Text style={styles.doctorDegree}>{doctorData.degree}</Text>
          <Text style={styles.doctorSpec}>{doctorData.spec}</Text>

          {/* Available Toggle */}
          <TouchableOpacity
            style={[styles.availToggle, isAvailable ? styles.availActive : styles.availBusy]}
            onPress={toggleAvailability}
          >
            <View style={[styles.toggleDot, isAvailable ? styles.toggleDotActive : styles.toggleDotBusy]} />
            <Text style={styles.availText}>
              {isAvailable ? "🟢 Available" : "🔴 Busy"}
            </Text>
          </TouchableOpacity>

          <View style={styles.memberBadge}>
            <Text style={styles.memberText}>🏥 Member since {doctorData.joined}</Text>
          </View>
        </Animated.View>

        {/* Stats */}
        <Animated.View style={[styles.statsRow, { opacity: fadeAnim }]}>
          {stats.map((stat, i) => (
            <View key={i} style={[styles.statCard, { backgroundColor: stat.bg }]}>
              <Text style={styles.statEmoji}>{stat.emoji}</Text>
              <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </Animated.View>

        {/* Info Card */}
        <Animated.View style={[styles.infoCard, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <Text style={styles.sectionTitle}>Professional Information</Text>

          {[
            { icon: "🏥", label: "Registration No.", value: doctorData.regNo },
            { icon: "📱", label: "Mobile", value: doctorData.phone },
            { icon: "📧", label: "Email", value: doctorData.email },
            { icon: "📍", label: "Work Address", value: doctorData.address },
            { icon: "🗣️", label: "Languages", value: doctorData.languages },
          ].map((item, i) => (
            <View key={i}>
              <View style={styles.infoRow}>
                <Text style={styles.infoIcon}>{item.icon}</Text>
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>{item.label}</Text>
                  <Text style={styles.infoValue}>{item.value}</Text>
                </View>
              </View>
              {i < 4 && <View style={styles.divider} />}
            </View>
          ))}
        </Animated.View>

        {/* Quick Links */}
        <Animated.View style={[styles.menuCard, { opacity: fadeAnim }]}>
          <Text style={styles.sectionTitle}>Quick Links</Text>
          {[
            { emoji: "👥", label: "My Patients", route: "/(doctor)/dashboard" },
            { emoji: "📋", label: "Write Prescription", route: "/(doctor)/prescription" },
            { emoji: "📅", label: "My Schedule", route: "/(doctor)/schedule" },
          ].map((item, i) => (
            <TouchableOpacity
              key={i}
              style={styles.menuItem}
              onPress={() => router.push(item.route as any)}
              activeOpacity={0.8}
            >
              <Text style={styles.menuEmoji}>{item.emoji}</Text>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Text style={styles.menuArrow}>→</Text>
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Logout */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.85}>
            <Text style={styles.logoutText}>🚪 Logout</Text>
          </TouchableOpacity>
          <Text style={styles.footer}>Aarogya Seva AI v1.0 · Rural Healthcare Reimagined</Text>
        </Animated.View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f2ece6" },
  header: {
    backgroundColor: "#1a7a68",
    paddingTop: Platform.OS === "ios" ? 55 : 40,
    paddingBottom: 16, paddingHorizontal: 16,
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
  },
  backBtn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center", justifyContent: "center",
  },
  backText: { color: "#fff", fontSize: 20, fontWeight: "700" },
  headerTitle: { fontSize: 18, color: "#fff", fontWeight: "800" },
  editBtn: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20,
  },
  editText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  scroll: { paddingBottom: 40 },
  avatarSection: {
    backgroundColor: "#1a7a68", alignItems: "center",
    paddingBottom: 28, paddingTop: 8,
  },
  avatarCircle: {
    width: 90, height: 90, borderRadius: 45,
    backgroundColor: "rgba(255,255,255,0.25)",
    alignItems: "center", justifyContent: "center",
    marginBottom: 12, borderWidth: 3, borderColor: "rgba(255,255,255,0.5)",
  },
  avatarEmoji: { fontSize: 50 },
  doctorName: { fontSize: 22, color: "#fff", fontWeight: "800" },
  doctorDegree: { fontSize: 13, color: "rgba(255,255,255,0.8)", marginTop: 4 },
  doctorSpec: { fontSize: 13, color: "rgba(255,255,255,0.7)", marginTop: 2 },
  availToggle: {
    flexDirection: "row", alignItems: "center", gap: 8,
    paddingHorizontal: 20, paddingVertical: 8,
    borderRadius: 20, marginTop: 12,
  },
  availActive: { backgroundColor: "rgba(76,175,80,0.3)" },
  availBusy: { backgroundColor: "rgba(231,76,60,0.3)" },
  toggleDot: { width: 10, height: 10, borderRadius: 5 },
  toggleDotActive: { backgroundColor: "#4CAF50" },
  toggleDotBusy: { backgroundColor: "#e74c3c" },
  availText: { color: "#fff", fontSize: 14, fontWeight: "700" },
  memberBadge: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, marginTop: 10,
  },
  memberText: { fontSize: 11, color: "#fff", fontWeight: "600" },
  statsRow: {
    flexDirection: "row", gap: 10,
    paddingHorizontal: 14, marginTop: 16, marginBottom: 16,
  },
  statCard: {
    flex: 1, borderRadius: 14, padding: 12, alignItems: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 3,
  },
  statEmoji: { fontSize: 22, marginBottom: 4 },
  statValue: { fontSize: 16, fontWeight: "800" },
  statLabel: { fontSize: 10, color: "#888", marginTop: 2, fontWeight: "600" },
  infoCard: {
    backgroundColor: "#fff", borderRadius: 18,
    marginHorizontal: 14, marginBottom: 14, padding: 16,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 10, elevation: 4,
  },
  sectionTitle: { fontSize: 15, fontWeight: "700", color: "#222", marginBottom: 14 },
  infoRow: { flexDirection: "row", alignItems: "flex-start", paddingVertical: 12, gap: 14 },
  infoIcon: { fontSize: 20 },
  infoContent: { flex: 1 },
  infoLabel: { fontSize: 11, color: "#aaa", fontWeight: "600" },
  infoValue: { fontSize: 14, color: "#222", fontWeight: "600", marginTop: 2 },
  divider: { height: 1, backgroundColor: "#f5f5f5" },
  menuCard: {
    backgroundColor: "#fff", borderRadius: 18,
    marginHorizontal: 14, marginBottom: 14, padding: 16,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 10, elevation: 4,
  },
  menuItem: {
    flexDirection: "row", alignItems: "center",
    paddingVertical: 13, gap: 14,
    borderBottomWidth: 1, borderBottomColor: "#f5f5f5",
  },
  menuEmoji: { fontSize: 20 },
  menuLabel: { flex: 1, fontSize: 14, color: "#333", fontWeight: "600" },
  menuArrow: { fontSize: 16, color: "#ccc" },
  logoutBtn: {
    marginHorizontal: 14, marginBottom: 12,
    backgroundColor: "#fff", borderRadius: 16,
    paddingVertical: 16, alignItems: "center",
    borderWidth: 2, borderColor: "#e74c3c",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 3,
  },
  logoutText: { fontSize: 15, color: "#e74c3c", fontWeight: "800" },
  footer: { textAlign: "center", fontSize: 11, color: "#bbb", marginBottom: 10 },
});


// ========================================
// FILE 2: app/(doctor)/schedule.tsx
// ========================================

