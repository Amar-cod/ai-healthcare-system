// ========================================
// FILE: app/(patient)/profile.tsx
// ========================================

import { useRef, useEffect } from "react";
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

const profileData = {
  name: "Lora Ji",
  email: "lora@gmail.com",
  phone: "+91 98765 43210",
  address: "Village Bharpur, Dist. Durg, Chhattisgarh - 490006",
  age: "22 years",
  bloodGroup: "B+",
  gender: "Female",
  joined: "Jan 2026",
};

const menuItems = [
  { emoji: "📋", label: "My Reports", route: "/(patient)/reports" },
  { emoji: "📅", label: "Appointments", route: "/(patient)/appointments" },
  { emoji: "💊", label: "Medicines", route: "/(patient)/medicines" },
  { emoji: "🧪", label: "Book Test", route: "/(patient)/bookTest" },
  { emoji: "🤖", label: "AI Chatbot", route: "/(patient)/chatbot" },
];

export default function ProfileScreen() {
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
        {
          text: "Haan, Logout",
          style: "destructive",
          onPress: () => router.replace("/"),
        },
      ]
    );
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#2baa8e" />

      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>👤 My Profile</Text>
        <TouchableOpacity style={styles.editBtn}>
          <Text style={styles.editText}>✏️ Edit</Text>
        </TouchableOpacity>
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Avatar & Name */}
        <Animated.View style={[styles.avatarSection, { opacity: fadeAnim }]}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarEmoji}>👩</Text>
          </View>
          <Text style={styles.profileName}>{profileData.name}</Text>
          <Text style={styles.profileEmail}>{profileData.email}</Text>
          <View style={styles.memberBadge}>
            <Text style={styles.memberText}>🌿 Member since {profileData.joined}</Text>
          </View>
        </Animated.View>

        {/* Health Info Cards */}
        <Animated.View style={[styles.healthRow, { opacity: fadeAnim }]}>
          <View style={styles.healthCard}>
            <Text style={styles.healthEmoji}>🩸</Text>
            <Text style={styles.healthValue}>{profileData.bloodGroup}</Text>
            <Text style={styles.healthLabel}>Blood Group</Text>
          </View>
          <View style={styles.healthCard}>
            <Text style={styles.healthEmoji}>🎂</Text>
            <Text style={styles.healthValue}>{profileData.age}</Text>
            <Text style={styles.healthLabel}>Age</Text>
          </View>
          <View style={styles.healthCard}>
            <Text style={styles.healthEmoji}>⚧️</Text>
            <Text style={styles.healthValue}>{profileData.gender}</Text>
            <Text style={styles.healthLabel}>Gender</Text>
          </View>
        </Animated.View>

        {/* Personal Info */}
        <Animated.View style={[styles.infoCard, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <Text style={styles.sectionTitle}>Personal Information</Text>

          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>👤</Text>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Full Name</Text>
              <Text style={styles.infoValue}>{profileData.name}</Text>
            </View>
          </View>
          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>📧</Text>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Gmail</Text>
              <Text style={styles.infoValue}>{profileData.email}</Text>
            </View>
          </View>
          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>📱</Text>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Mobile Number</Text>
              <Text style={styles.infoValue}>{profileData.phone}</Text>
            </View>
          </View>
          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>📍</Text>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Address</Text>
              <Text style={styles.infoValue}>{profileData.address}</Text>
            </View>
          </View>
        </Animated.View>

        {/* Quick Links */}
        <Animated.View style={[styles.menuCard, { opacity: fadeAnim }]}>
          <Text style={styles.sectionTitle}>Quick Links</Text>
          {menuItems.map((item, i) => (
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

        {/* Logout Button */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <TouchableOpacity
            style={styles.logoutBtn}
            onPress={handleLogout}
            activeOpacity={0.85}
          >
            <Text style={styles.logoutText}>🚪 Logout</Text>
          </TouchableOpacity>

          <Text style={styles.footer}>
            Aarogya Seva AI v1.0 · Rural Healthcare Reimagined
          </Text>
        </Animated.View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f2ece6" },

  // ── Header ──
  header: {
    backgroundColor: "#2baa8e",
    paddingTop: Platform.OS === "ios" ? 55 : 40,
    paddingBottom: 16,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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

  // ── Scroll ──
  scroll: { paddingBottom: 40 },

  // ── Avatar ──
  avatarSection: {
    backgroundColor: "#2baa8e",
    alignItems: "center",
    paddingBottom: 28,
    paddingTop: 8,
  },
  avatarCircle: {
    width: 90, height: 90, borderRadius: 45,
    backgroundColor: "rgba(255,255,255,0.25)",
    alignItems: "center", justifyContent: "center",
    marginBottom: 12,
    borderWidth: 3, borderColor: "rgba(255,255,255,0.5)",
  },
  avatarEmoji: { fontSize: 50 },
  profileName: { fontSize: 22, color: "#fff", fontWeight: "800" },
  profileEmail: { fontSize: 13, color: "rgba(255,255,255,0.8)", marginTop: 4 },
  memberBadge: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 14, paddingVertical: 6,
    borderRadius: 20, marginTop: 10,
  },
  memberText: { fontSize: 11, color: "#fff", fontWeight: "600" },

  // ── Health Cards ──
  healthRow: {
    flexDirection: "row", gap: 10,
    paddingHorizontal: 14, marginTop: 16, marginBottom: 16,
  },
  healthCard: {
    flex: 1, backgroundColor: "#fff", borderRadius: 14,
    padding: 12, alignItems: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 3,
  },
  healthEmoji: { fontSize: 22, marginBottom: 4 },
  healthValue: { fontSize: 14, fontWeight: "800", color: "#111" },
  healthLabel: { fontSize: 10, color: "#888", marginTop: 2, fontWeight: "600" },

  // ── Info Card ──
  infoCard: {
    backgroundColor: "#fff", borderRadius: 18,
    marginHorizontal: 14, marginBottom: 14,
    padding: 16,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 10, elevation: 4,
  },
  sectionTitle: {
    fontSize: 15, fontWeight: "700", color: "#222", marginBottom: 14,
  },
  infoRow: {
    flexDirection: "row", alignItems: "flex-start",
    paddingVertical: 12, gap: 14,
  },
  infoIcon: { fontSize: 20 },
  infoContent: { flex: 1 },
  infoLabel: { fontSize: 11, color: "#aaa", fontWeight: "600" },
  infoValue: { fontSize: 14, color: "#222", fontWeight: "600", marginTop: 2 },
  divider: { height: 1, backgroundColor: "#f5f5f5" },

  // ── Menu Card ──
  menuCard: {
    backgroundColor: "#fff", borderRadius: 18,
    marginHorizontal: 14, marginBottom: 14,
    padding: 16,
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

  // ── Logout ──
  logoutBtn: {
    marginHorizontal: 14, marginBottom: 12,
    backgroundColor: "#fff", borderRadius: 16,
    paddingVertical: 16, alignItems: "center",
    borderWidth: 2, borderColor: "#e74c3c",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 3,
  },
  logoutText: { fontSize: 15, color: "#e74c3c", fontWeight: "800" },

  // ── Footer ──
  footer: {
    textAlign: "center", fontSize: 11,
    color: "#bbb", marginBottom: 10,
  },
});
