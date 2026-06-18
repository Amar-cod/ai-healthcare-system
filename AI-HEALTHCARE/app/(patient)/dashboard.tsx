import { router } from "expo-router";
import { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

const quickActions = [
  { emoji: "🧪", label: "Book Test", route: "/(patient)/bookTest" },
  { emoji: "👨‍⚕️", label: "Consult\nDoctor", route: "/(patient)/doctorList" },
  { emoji: "🤖", label: "AI\nChatbot", route: "/(patient)/chatbot" },
  { emoji: "�", label: "Medicines", route: "/(patient)/medicines" },
];

const healthWorkers = [
  { name: "Dr. Sunita Devi", role: "General Physician", dist: "0.8 km", emoji: "👩‍⚕️", available: true },
  { name: "Dr. Ramesh Kumar", role: "MBBS, Rural Health", dist: "1.2 km", emoji: "👨‍⚕️", available: true },
  { name: "Dr. Priya Singh", role: "Lab Specialist", dist: "2.1 km", emoji: "🔬", available: false },
];

const recentReports = [
  { name: "Blood Test", date: "12 Mar 2026", status: "Normal", emoji: "🩸", color: "#2baa8e" },
  { name: "Sugar Level", date: "08 Mar 2026", status: "High", emoji: "📊", color: "#f4a261" },
  { name: "BP Check", date: "01 Mar 2026", status: "Normal", emoji: "❤️", color: "#2baa8e" },
];

export default function PatientDashboard() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 60, friction: 8, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#2baa8e" />

      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>Namaste 🙏</Text>
            <Text style={styles.patientName}>Amar Ji</Text>
            <Text style={styles.headerSub}>How are you feeling today?</Text>
          </View>
          <TouchableOpacity style={styles.avatarBtn} onPress={() => router.push("/(patient)/profile" as any)}>
            <Text style={styles.avatarText}>👤</Text>
          </TouchableOpacity>
        </View>

        {/* Health status card */}
        <View style={styles.healthCard}>
          <View style={styles.healthLeft}>
            <Text style={styles.healthTitle}>Today's Health Status</Text>
            <Text style={styles.healthStatus}>🟢 Good</Text>
            <Text style={styles.healthSub}>Last checkup: 3 days ago</Text>
          </View>
          <Text style={styles.healthEmoji}>💚</Text>
        </View>
      </Animated.View>

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        {/* Quick Actions */}
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {quickActions.map((action, i) => (
              <TouchableOpacity
                key={i}
                style={styles.actionCard}
                activeOpacity={0.8}
                onPress={() => router.push(action.route as any)}
              >
                <Text style={styles.actionEmoji}>{action.emoji}</Text>
                <Text style={styles.actionLabel}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* AI Chatbot Banner */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <TouchableOpacity style={styles.chatbotBanner} activeOpacity={0.85} onPress={() => router.push("/(patient)/chatbot" as any)}>
            <View style={styles.chatbotLeft}>
              <Text style={styles.chatbotTitle}>🤖 AI Health Assistant</Text>
              <Text style={styles.chatbotSub}>
                Doctor available nahi? AI se poochho — 24/7 available!
              </Text>
            </View>
            <Text style={styles.chatbotArrow}>→</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Nearby Doctors */}
        <Text style={styles.sectionTitle}>Nearby Doctors</Text>
        {healthWorkers.map((w, i) => (
          <Animated.View key={i} style={{ opacity: fadeAnim }}>
            <TouchableOpacity style={styles.workerCard} activeOpacity={0.85} onPress={() => router.push("/(patient)/doctor-profile" as any) }>
              <Text style={styles.workerEmoji}>{w.emoji}</Text>
              <View style={styles.workerInfo}>
                <Text style={styles.workerName}>{w.name}</Text>
                <Text style={styles.workerRole}>{w.role}</Text>
                <Text style={styles.workerDist}>📍 {w.dist} away</Text>
              </View>
              <View style={[styles.availBadge, !w.available && styles.unavailBadge]}>
                <Text style={styles.availText}>
                  {w.available ? "Available" : "Busy"}
                </Text>
              </View>
            </TouchableOpacity>
          </Animated.View>
        ))}

        {/* Recent Reports */}
        <Text style={styles.sectionTitle}>Recent Reports</Text>
        {recentReports.map((r, i) => (
          <Animated.View key={i} style={{ opacity: fadeAnim }}>
            <TouchableOpacity style={styles.reportCard} activeOpacity={0.85}>
              <View style={[styles.reportIcon, { backgroundColor: r.color + "20" }]}>
                <Text style={styles.reportEmoji}>{r.emoji}</Text>
              </View>
              <View style={styles.reportInfo}>
                <Text style={styles.reportName}>{r.name}</Text>
                <Text style={styles.reportDate}>{r.date}</Text>
              </View>
              <View style={[styles.reportStatus, { backgroundColor: r.color + "20" }]}>
                <Text style={[styles.reportStatusText, { color: r.color }]}>{r.status}</Text>
              </View>
            </TouchableOpacity>
          </Animated.View>
        ))}

        {/* Appointment reminder */}
        <View style={styles.reminderCard}>
          <Text style={styles.reminderEmoji}>🔔</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.reminderTitle}>Upcoming Appointment</Text>
            <Text style={styles.reminderSub}>Dr. Sunita Devi — Tomorrow, 10:00 AM</Text>
          </View>
        </View>

      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navEmoji}>🏠</Text>
          <Text style={[styles.navLabel, { color: "#2baa8e" }]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push("/(patient)/appointments" as any)}>
          <Text style={styles.navEmoji}>📅</Text>
          <Text style={styles.navLabel}>Appointments</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push("/(patient)/reports" as any)}>
          <Text style={styles.navEmoji}>📋</Text>
          <Text style={styles.navLabel}>Reports</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push("/(patient)/profile" as any)}>
          <Text style={styles.navEmoji}>👤</Text>
          <Text style={styles.navLabel}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f2ece6" },

  // ── Header ──
  header: {
    backgroundColor: "#2baa8e",
    paddingTop: Platform.OS === "ios" ? 55 : 40,
    paddingHorizontal: 22,
    paddingBottom: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  greeting: { fontSize: 13, color: "rgba(255,255,255,0.8)", fontWeight: "500" },
  patientName: { fontSize: 24, color: "#fff", fontWeight: "800", marginTop: 2 },
  headerSub: { fontSize: 12, color: "rgba(255,255,255,0.7)", marginTop: 2 },
  avatarBtn: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center", justifyContent: "center",
  },
  avatarText: { fontSize: 22 },

  // Health card
  healthCard: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 16, padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  healthLeft: {},
  healthTitle: { fontSize: 11, color: "rgba(255,255,255,0.8)", fontWeight: "600" },
  healthStatus: { fontSize: 20, color: "#fff", fontWeight: "700", marginTop: 4 },
  healthSub: { fontSize: 11, color: "rgba(255,255,255,0.7)", marginTop: 2 },
  healthEmoji: { fontSize: 40 },

  // ── Scroll ──
  scroll: { flex: 1, paddingHorizontal: 18, paddingTop: 20 },
  sectionTitle: {
    fontSize: 16, fontWeight: "700", color: "#222",
    marginBottom: 12, marginTop: 8,
  },

  // ── Quick Actions ──
  actionsGrid: {
    flexDirection: "row", flexWrap: "wrap",
    justifyContent: "space-between", marginBottom: 20,
  },
  actionCard: {
    width: (width - 52) / 4,
    backgroundColor: "#fff",
    borderRadius: 16, padding: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  actionEmoji: { fontSize: 28, marginBottom: 6 },
  actionLabel: { fontSize: 10, color: "#444", fontWeight: "600", textAlign: "center" },

  // ── Chatbot Banner ──
  chatbotBanner: {
    backgroundColor: "#1a1a2e",
    borderRadius: 16, padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12, shadowRadius: 10, elevation: 4,
  },
  chatbotLeft: { flex: 1 },
  chatbotTitle: { fontSize: 14, color: "#fff", fontWeight: "700", marginBottom: 4 },
  chatbotSub: { fontSize: 11, color: "rgba(255,255,255,0.65)", lineHeight: 16 },
  chatbotArrow: { fontSize: 22, color: "#2baa8e", fontWeight: "800" },

  // ── Health Workers ──
  workerCard: {
    backgroundColor: "#fff",
    borderRadius: 16, padding: 14,
    flexDirection: "row", alignItems: "center",
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  workerEmoji: { fontSize: 36, marginRight: 12 },
  workerInfo: { flex: 1 },
  workerName: { fontSize: 14, fontWeight: "700", color: "#222" },
  workerRole: { fontSize: 11, color: "#888", marginTop: 2 },
  workerDist: { fontSize: 11, color: "#2baa8e", marginTop: 3, fontWeight: "500" },
  availBadge: {
    backgroundColor: "#e8f8f4", paddingHorizontal: 10,
    paddingVertical: 5, borderRadius: 20,
  },
  unavailBadge: { backgroundColor: "#ffeee8" },
  availText: { fontSize: 11, color: "#2baa8e", fontWeight: "600" },

  // ── Reports ──
  reportCard: {
    backgroundColor: "#fff",
    borderRadius: 16, padding: 14,
    flexDirection: "row", alignItems: "center",
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  reportIcon: {
    width: 44, height: 44, borderRadius: 12,
    alignItems: "center", justifyContent: "center",
    marginRight: 12,
  },
  reportEmoji: { fontSize: 22 },
  reportInfo: { flex: 1 },
  reportName: { fontSize: 14, fontWeight: "700", color: "#222" },
  reportDate: { fontSize: 11, color: "#888", marginTop: 2 },
  reportStatus: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  reportStatusText: { fontSize: 11, fontWeight: "700" },

  // ── Reminder ──
  reminderCard: {
    backgroundColor: "#fff8ec",
    borderRadius: 16, padding: 14,
    flexDirection: "row", alignItems: "center",
    gap: 12, marginTop: 8,
    borderLeftWidth: 4, borderLeftColor: "#f4a261",
  },
  reminderEmoji: { fontSize: 24 },
  reminderTitle: { fontSize: 13, fontWeight: "700", color: "#222" },
  reminderSub: { fontSize: 11, color: "#888", marginTop: 2 },

  // ── Bottom Nav ──
  bottomNav: {
    flexDirection: "row",
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingBottom: Platform.OS === "ios" ? 24 : 10,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.06, shadowRadius: 10, elevation: 10,
  },
  navItem: { flex: 1, alignItems: "center", justifyContent: "center" },
  navEmoji: { fontSize: 22 },
  navLabel: { fontSize: 10, color: "#aaa", fontWeight: "600", marginTop: 3 },
});
