import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Modal,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const stats = [
  { emoji: "👨‍⚕️", label: "Total Doctors", value: "48", color: "#6c63ff", bg: "#f0eeff", route: "/(admin)/doctorManagement" },
  { emoji: "👥", label: "Total Patients", value: "312", color: "#2baa8e", bg: "#e8f8f4", route: "/(admin)/patientManagement" },
  { emoji: "⏳", label: "Pending Verify", value: "7", color: "#f4a261", bg: "#fff5ee", route: "/(admin)/doctorVerification" },
  { emoji: "📅", label: "Today Appts", value: "63", color: "#e74c3c", bg: "#fdecea", route: "/(admin)/adminReports" },
];

const recentActivity = [
  { icon: "✅", text: "Dr. Ramesh Kumar verified", time: "10 min ago", color: "#2baa8e" },
  { icon: "➕", text: "New doctor registered: Dr. Priya Singh", time: "35 min ago", color: "#6c63ff" },
  { icon: "🚫", text: "Dr. Ajay Mishra license expired", time: "2 hrs ago", color: "#e74c3c" },
  { icon: "👤", text: "New patient joined: Meena Devi", time: "3 hrs ago", color: "#4f3cc9" },
  { icon: "📋", text: "143 consultations completed today", time: "5 hrs ago", color: "#f4a261" },
];

const alerts = [
  { icon: "🚨", text: "7 doctors pending verification — review now", color: "#e74c3c", bg: "#fdecea" },
  { icon: "⚠️", text: "3 doctor licenses expire within 30 days", color: "#f4a261", bg: "#fff5ee" },
  { icon: "ℹ️", text: "System backup scheduled tonight at 2:00 AM", color: "#6c63ff", bg: "#f0eeff" },
];

export default function AdminDashboard() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const [logoutModal, setLogoutModal] = useState(false);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 60, friction: 8, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#4f3cc9" />

      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>Welcome back 👋</Text>
            <Text style={styles.adminName}>Admin Panel</Text>
            <Text style={styles.headerSub}>Aarogya Seva AI — Control Center</Text>
          </View>
          <TouchableOpacity
            style={styles.avatarBtn}
            onPress={() => router.push("/(admin)/adminProfile" as any)}
          >
            <Text style={styles.avatarText}>🛡️</Text>
          </TouchableOpacity>
        </View>

        {/* Summary row */}
        <View style={styles.summaryCard}>
          <TouchableOpacity
            style={styles.summaryItem}
            onPress={() => router.push("/(admin)/doctorManagement" as any)}
            activeOpacity={0.7}
          >
            <Text style={styles.summaryNum}>48</Text>
            <Text style={styles.summaryLabel}>{"Doctors\nActive"}</Text>
          </TouchableOpacity>
          <View style={styles.summaryDivider} />
          <TouchableOpacity
            style={styles.summaryItem}
            onPress={() => router.push("/(admin)/patientManagement" as any)}
            activeOpacity={0.7}
          >
            <Text style={styles.summaryNum}>312</Text>
            <Text style={styles.summaryLabel}>{"Patients\nRegistered"}</Text>
          </TouchableOpacity>
          <View style={styles.summaryDivider} />
          <TouchableOpacity
            style={styles.summaryItem}
            onPress={() => router.push("/(admin)/doctorVerification" as any)}
            activeOpacity={0.7}
          >
            <Text style={[styles.summaryNum, { color: "#ffd700" }]}>7</Text>
            <Text style={styles.summaryLabel}>{"Pending\nVerify"}</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Stats Grid */}
        <Animated.View style={[styles.statsGrid, { opacity: fadeAnim }]}>
          {stats.map((s, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.statCard, { backgroundColor: s.bg }]}
              onPress={() => router.push(s.route as any)}
              activeOpacity={0.75}
            >
              <Text style={styles.statEmoji}>{s.emoji}</Text>
              <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Quick Actions */}
        <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: "#f0eeff" }]}
              onPress={() => router.push("/(admin)/doctorManagement" as any)}
            >
              <Text style={styles.actionEmoji}>👨‍⚕️</Text>
              <Text style={[styles.actionLabel, { color: "#6c63ff" }]}>{"Manage\nDoctors"}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: "#e8f8f4" }]}
              onPress={() => router.push("/(admin)/patientManagement" as any)}
            >
              <Text style={styles.actionEmoji}>👥</Text>
              <Text style={[styles.actionLabel, { color: "#2baa8e" }]}>{"Manage\nPatients"}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: "#fff5ee" }]}
              onPress={() => router.push("/(admin)/doctorManagement" as any)}
            >
              <Text style={styles.actionEmoji}>🔍</Text>
              <Text style={[styles.actionLabel, { color: "#f4a261" }]}>{"Verify\nDoctors"}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: "#fdecea" }]}
              onPress={() => router.push("/(admin)/adminReports" as any)}
            >
              <Text style={styles.actionEmoji}>📊</Text>
              <Text style={[styles.actionLabel, { color: "#e74c3c" }]}>{"Reports\n& Stats"}</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* System Alerts */}
        <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
          <Text style={styles.sectionTitle}>🔔 System Alerts</Text>
          {alerts.map((a, i) => (
            <View key={i} style={[styles.alertCard, { backgroundColor: a.bg, borderLeftColor: a.color }]}>
              <Text style={styles.alertIcon}>{a.icon}</Text>
              <Text style={[styles.alertText, { color: a.color }]}>{a.text}</Text>
            </View>
          ))}
        </Animated.View>

        {/* Recent Activity */}
        <Animated.View style={[styles.section, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <Text style={styles.sectionTitle}>📋 Recent Activity</Text>
          {recentActivity.map((a, i) => (
            <View key={i} style={styles.activityRow}>
              <View style={[styles.activityDot, { backgroundColor: a.color + "20" }]}>
                <Text style={styles.activityIcon}>{a.icon}</Text>
              </View>
              <View style={styles.activityInfo}>
                <Text style={styles.activityText}>{a.text}</Text>
                <Text style={styles.activityTime}>{a.time}</Text>
              </View>
            </View>
          ))}
        </Animated.View>
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navEmoji}>🏠</Text>
          <Text style={[styles.navLabel, { color: "#6c63ff" }]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push("/(admin)/doctorManagement" as any)}>
          <Text style={styles.navEmoji}>👨‍⚕️</Text>
          <Text style={styles.navLabel}>Doctors</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push("/(admin)/patientManagement" as any)}>
          <Text style={styles.navEmoji}>👥</Text>
          <Text style={styles.navLabel}>Patients</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push("/(admin)/adminReports" as any)}>
          <Text style={styles.navEmoji}>📊</Text>
          <Text style={styles.navLabel}>Reports</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => setLogoutModal(true)}>
          <Text style={styles.navEmoji}>🚪</Text>
          <Text style={styles.navLabel}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Logout Modal */}
      <Modal visible={logoutModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalEmoji}>🚪</Text>
            <Text style={styles.modalTitle}>Logout?</Text>
            <Text style={styles.modalSub}>Are you sure you want to log out of the admin panel?</Text>
            <TouchableOpacity style={styles.modalConfirm} onPress={() => { setLogoutModal(false); router.replace("/"); }}>
              <Text style={styles.modalConfirmText}>Yes, Logout</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalCancel} onPress={() => setLogoutModal(false)}>
              <Text style={styles.modalCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f2ece6" },

  header: {
    backgroundColor: "#4f3cc9",
    paddingTop: Platform.OS === "ios" ? 55 : 40,
    paddingHorizontal: 22,
    paddingBottom: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 },
  greeting: { fontSize: 13, color: "rgba(255,255,255,0.8)", fontWeight: "500" },
  adminName: { fontSize: 24, color: "#fff", fontWeight: "800", marginTop: 2 },
  headerSub: { fontSize: 11, color: "rgba(255,255,255,0.65)", marginTop: 2 },
  avatarBtn: {
    width: 50, height: 50, borderRadius: 25,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center", justifyContent: "center",
  },
  avatarText: { fontSize: 26 },

  summaryCard: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 16, padding: 14,
    flexDirection: "row", justifyContent: "space-around", alignItems: "center",
  },
  summaryItem: { alignItems: "center" },
  summaryNum: { fontSize: 24, color: "#fff", fontWeight: "800" },
  summaryLabel: { fontSize: 10, color: "rgba(255,255,255,0.75)", textAlign: "center", marginTop: 3 },
  summaryDivider: { width: 1, height: 40, backgroundColor: "rgba(255,255,255,0.2)" },

  scroll: { padding: 16, paddingBottom: 30 },

  statsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 6 },
  statCard: {
    width: "47%", borderRadius: 16, padding: 14, alignItems: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 3,
  },
  statEmoji: { fontSize: 26, marginBottom: 6 },
  statValue: { fontSize: 26, fontWeight: "800" },
  statLabel: { fontSize: 11, color: "#666", marginTop: 3, fontWeight: "600" },

  section: { marginTop: 20 },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: "#222", marginBottom: 12 },

  actionsRow: { flexDirection: "row", gap: 10 },
  actionBtn: {
    flex: 1, borderRadius: 16, padding: 12, alignItems: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 3,
  },
  actionEmoji: { fontSize: 24, marginBottom: 6 },
  actionLabel: { fontSize: 10, fontWeight: "700", textAlign: "center" },

  alertCard: {
    flexDirection: "row", alignItems: "center", gap: 10,
    borderRadius: 12, padding: 12, marginBottom: 8,
    borderLeftWidth: 4,
  },
  alertIcon: { fontSize: 18 },
  alertText: { flex: 1, fontSize: 12, fontWeight: "600", lineHeight: 18 },

  activityRow: {
    flexDirection: "row", alignItems: "center", gap: 12,
    backgroundColor: "#fff", borderRadius: 14, padding: 12, marginBottom: 8,
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  activityDot: { width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  activityIcon: { fontSize: 18 },
  activityInfo: { flex: 1 },
  activityText: { fontSize: 13, fontWeight: "600", color: "#222" },
  activityTime: { fontSize: 11, color: "#999", marginTop: 2 },

  bottomNav: {
    flexDirection: "row", backgroundColor: "#fff",
    paddingVertical: 10, paddingBottom: Platform.OS === "ios" ? 24 : 10,
    borderTopWidth: 1, borderTopColor: "#f0f0f0",
    shadowColor: "#000", shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.06, shadowRadius: 10, elevation: 10,
  },
  navItem: { flex: 1, alignItems: "center", justifyContent: "center" },
  navEmoji: { fontSize: 20 },
  navLabel: { fontSize: 9, color: "#aaa", fontWeight: "600", marginTop: 3 },

  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", alignItems: "center" },
  modalCard: {
    backgroundColor: "#fff", borderRadius: 24, padding: 28, width: "80%", alignItems: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.2, shadowRadius: 30, elevation: 10,
  },
  modalEmoji: { fontSize: 44, marginBottom: 12 },
  modalTitle: { fontSize: 20, fontWeight: "800", color: "#222", marginBottom: 8 },
  modalSub: { fontSize: 13, color: "#888", textAlign: "center", lineHeight: 20, marginBottom: 24 },
  modalConfirm: {
    width: "100%", backgroundColor: "#e74c3c", paddingVertical: 14,
    borderRadius: 14, alignItems: "center", marginBottom: 10,
  },
  modalConfirmText: { color: "#fff", fontWeight: "700", fontSize: 15 },
  modalCancel: { width: "100%", paddingVertical: 14, borderRadius: 14, alignItems: "center", borderWidth: 1.5, borderColor: "#eee" },
  modalCancelText: { color: "#666", fontWeight: "600", fontSize: 15 },
});
