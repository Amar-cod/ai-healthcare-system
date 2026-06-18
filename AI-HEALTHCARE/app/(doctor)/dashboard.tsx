import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
    Animated,
    Platform,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const stats = [
  { emoji: "👥", label: "Total Patients", value: "124", color: "#2baa8e", bg: "#e8f8f4" },
  { emoji: "🔴", label: "Critical", value: "8", color: "#e74c3c", bg: "#fdecea" },
  { emoji: "🟡", label: "Moderate", value: "34", color: "#f4a261", bg: "#fff5ee" },
  { emoji: "🟢", label: "Mild", value: "82", color: "#4CAF50", bg: "#e8f5e9" },
];

const patients = [
  {
    id: 1,
    name: "Ramesh Yadav",
    age: 55,
    condition: "Diabetes + BP",
    severity: "critical",
    emoji: "👨",
    time: "9:00 AM",
    type: "Video Call",
    lastVisit: "2 days ago",
  },
  {
    id: 2,
    name: "Sunita Bai",
    age: 42,
    condition: "Fever, Body Pain",
    severity: "moderate",
    emoji: "👩",
    time: "10:30 AM",
    type: "In-Person",
    lastVisit: "1 week ago",
  },
  {
    id: 3,
    name: "Deepak Kumar",
    age: 28,
    condition: "Cough, Cold",
    severity: "mild",
    emoji: "👨",
    time: "11:00 AM",
    type: "Video Call",
    lastVisit: "First Visit",
  },
  {
    id: 4,
    name: "Meena Devi",
    age: 65,
    condition: "Chest Pain, Breathlessness",
    severity: "critical",
    emoji: "👩",
    time: "12:00 PM",
    type: "In-Person",
    lastVisit: "3 days ago",
  },
  {
    id: 5,
    name: "Arun Sahu",
    age: 35,
    condition: "Back Pain",
    severity: "mild",
    emoji: "👨",
    time: "2:00 PM",
    type: "Video Call",
    lastVisit: "2 weeks ago",
  },
  {
    id: 6,
    name: "Kavita Singh",
    age: 30,
    condition: "Pregnancy Checkup",
    severity: "moderate",
    emoji: "👩",
    time: "3:30 PM",
    type: "In-Person",
    lastVisit: "1 week ago",
  },
];

const severityConfig: Record<string, { color: string; bg: string; label: string; emoji: string }> = {
  critical: { color: "#e74c3c", bg: "#fdecea", label: "Critical", emoji: "🔴" },
  moderate: { color: "#f4a261", bg: "#fff5ee", label: "Moderate", emoji: "🟡" },
  mild: { color: "#4CAF50", bg: "#e8f5e9", label: "Mild", emoji: "🟢" },
};

export default function DoctorDashboard() {
  const [activeFilter, setActiveFilter] = useState("All");
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 60, friction: 8, useNativeDriver: true }),
    ]).start();
  }, []);

  const filters = ["All", "Critical", "Moderate", "Mild"];

  const filtered = patients.filter((p) => {
    if (activeFilter === "All") return true;
    return p.severity === activeFilter.toLowerCase();
  });

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#1a7a68" />

      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>Good Morning 👋</Text>
            <Text style={styles.doctorName}>Dr. Sunita Devi</Text>
            <Text style={styles.headerSub}>MBBS, General Physician</Text>
          </View>
          <TouchableOpacity style={styles.avatarBtn} onPress={() => router.push("/(doctor)/doctorProfile" as any)}>
            <Text style={styles.avatarText}>👩‍⚕️</Text>
          </TouchableOpacity>
        </View>

        {/* Today's summary */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryNum}>12</Text>
            <Text style={styles.summaryLabel}>Today's{"\n"}Appointments</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryNum}>3</Text>
            <Text style={styles.summaryLabel}>Pending{"\n"}Reports</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryNum}>8</Text>
            <Text style={styles.summaryLabel}>Critical{"\n"}Cases</Text>
          </View>
        </View>
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Stats Grid */}
        <Animated.View style={[styles.statsGrid, { opacity: fadeAnim }]}>
          {stats.map((stat, i) => (
            <View key={i} style={[styles.statCard, { backgroundColor: stat.bg }]}>
              <Text style={styles.statEmoji}>{stat.emoji}</Text>
              <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </Animated.View>

        {/* Quick Actions */}
        <Animated.View style={[styles.quickActions, { opacity: fadeAnim }]}>
          <TouchableOpacity style={styles.actionBtn}>
            <Text style={styles.actionEmoji}>📋</Text>
            <Text style={styles.actionLabel}>Write{"\n"}Prescription</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Text style={styles.actionEmoji}>📊</Text>
            <Text style={styles.actionLabel}>View{"\n"}Reports</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn} onPress={() => router.push("/(doctor)/schedule" as any)}>
            <Text style={styles.actionEmoji}>📅</Text>
            <Text style={styles.actionLabel}>Schedule</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Text style={styles.actionEmoji}>💬</Text>
            <Text style={styles.actionLabel}>Messages</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Patient List */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <Text style={styles.sectionTitle}>Today's Patients</Text>

          {/* Severity Filter */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterRow}
          >
            {filters.map((f) => (
              <TouchableOpacity
                key={f}
                style={[styles.filterChip, activeFilter === f && styles.filterChipActive]}
                onPress={() => setActiveFilter(f)}
              >
                <Text style={[styles.filterText, activeFilter === f && styles.filterTextActive]}>
                  {f === "Critical" ? "🔴 " : f === "Moderate" ? "🟡 " : f === "Mild" ? "🟢 " : ""}
                  {f}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Patient Cards */}
          {filtered.map((patient) => {
            const sev = severityConfig[patient.severity];
            return (
              <Animated.View
                key={patient.id}
                style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
              >
                <TouchableOpacity 
                  style={styles.patientCard} 
                  activeOpacity={0.85}
                  onPress={() => router.push("/(doctor)/patientDetail" as any)}
                >
                  {/* Severity bar */}
                  <View style={[styles.severityBar, { backgroundColor: sev.color }]} />

                  <View style={styles.cardContent}>
                    <View style={styles.patientTop}>
                      <View style={[styles.patientAvatar, { backgroundColor: sev.bg }]}>
                        <Text style={styles.patientEmoji}>{patient.emoji}</Text>
                      </View>
                      <View style={styles.patientInfo}>
                        <Text style={styles.patientName}>{patient.name}</Text>
                        <Text style={styles.patientAge}>Age: {patient.age} yrs</Text>
                        <Text style={styles.patientCondition}>🏥 {patient.condition}</Text>
                      </View>
                      <View style={styles.patientRight}>
                        <View style={[styles.severityBadge, { backgroundColor: sev.bg }]}>
                          <Text style={[styles.severityText, { color: sev.color }]}>
                            {sev.emoji} {sev.label}
                          </Text>
                        </View>
                        <Text style={styles.lastVisit}>Last: {patient.lastVisit}</Text>
                      </View>
                    </View>

                    {/* Appointment info */}
                    <View style={styles.apptRow}>
                      <View style={styles.apptItem}>
                        <Text style={styles.apptIcon}>🕐</Text>
                        <Text style={styles.apptText}>{patient.time}</Text>
                      </View>
                      <View style={styles.apptItem}>
                        <Text style={styles.apptIcon}>
                          {patient.type === "Video Call" ? "📹" : "🏥"}
                        </Text>
                        <Text style={styles.apptText}>{patient.type}</Text>
                      </View>
                    </View>

                    {/* Action Buttons */}
                    <View style={styles.patientActions}>
                      <TouchableOpacity style={styles.consultBtn} activeOpacity={0.85}>
                        <Text style={styles.consultBtnText}>
                          {patient.type === "Video Call" ? "📹 Start Call" : "✅ Start Checkup"}
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={styles.prescribeBtn} activeOpacity={0.85}>
                        <Text style={styles.prescribeBtnText}>📋 Prescribe</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            );
          })}
        </Animated.View>
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navEmoji}>🏠</Text>
          <Text style={[styles.navLabel, { color: "#2baa8e" }]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navEmoji}>👥</Text>
          <Text style={styles.navLabel}>Patients</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navEmoji}>📅</Text>
          <Text style={styles.navLabel}>Schedule</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.replace("/")}
        >
          <Text style={styles.navEmoji}>🚪</Text>
          <Text style={styles.navLabel}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f2ece6" },

  // ── Header ──
  header: {
    backgroundColor: "#1a7a68",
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
  doctorName: { fontSize: 24, color: "#fff", fontWeight: "800", marginTop: 2 },
  headerSub: { fontSize: 12, color: "rgba(255,255,255,0.7)", marginTop: 2 },
  avatarBtn: {
    width: 50, height: 50, borderRadius: 25,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center", justifyContent: "center",
  },
  avatarText: { fontSize: 28 },

  // Summary card
  summaryCard: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 16, padding: 14,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  summaryItem: { alignItems: "center" },
  summaryNum: { fontSize: 24, color: "#fff", fontWeight: "800" },
  summaryLabel: { fontSize: 10, color: "rgba(255,255,255,0.75)", textAlign: "center", marginTop: 3 },
  summaryDivider: { width: 1, height: 40, backgroundColor: "rgba(255,255,255,0.2)" },

  // ── Scroll ──
  scroll: { padding: 16, paddingBottom: 30 },

  // ── Stats Grid ──
  statsGrid: {
    flexDirection: "row", flexWrap: "wrap",
    gap: 10, marginBottom: 16,
  },
  statCard: {
    width: "47%", borderRadius: 16, padding: 14,
    alignItems: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 3,
  },
  statEmoji: { fontSize: 26, marginBottom: 6 },
  statValue: { fontSize: 26, fontWeight: "800" },
  statLabel: { fontSize: 11, color: "#666", marginTop: 3, fontWeight: "600" },

  // ── Quick Actions ──
  quickActions: {
    flexDirection: "row", gap: 10,
    marginBottom: 20,
  },
  actionBtn: {
    flex: 1, backgroundColor: "#fff", borderRadius: 16,
    padding: 12, alignItems: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 3,
  },
  actionEmoji: { fontSize: 24, marginBottom: 6 },
  actionLabel: { fontSize: 10, color: "#444", fontWeight: "600", textAlign: "center" },

  // ── Section ──
  sectionTitle: { fontSize: 16, fontWeight: "700", color: "#222", marginBottom: 12 },

  // ── Filter ──
  filterRow: { paddingBottom: 12, gap: 8 },
  filterChip: {
    paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: 20, backgroundColor: "#fff",
    borderWidth: 1.5, borderColor: "#e0e0e0",
  },
  filterChipActive: { backgroundColor: "#1a7a68", borderColor: "#1a7a68" },
  filterText: { fontSize: 12, color: "#666", fontWeight: "600" },
  filterTextActive: { color: "#fff" },

  // ── Patient Card ──
  patientCard: {
    backgroundColor: "#fff", borderRadius: 18,
    marginBottom: 12, overflow: "hidden",
    flexDirection: "row",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 10, elevation: 4,
  },
  severityBar: { width: 5 },
  cardContent: { flex: 1, padding: 14 },
  patientTop: { flexDirection: "row", marginBottom: 10 },
  patientAvatar: {
    width: 50, height: 50, borderRadius: 14,
    alignItems: "center", justifyContent: "center",
    marginRight: 10,
  },
  patientEmoji: { fontSize: 28 },
  patientInfo: { flex: 1 },
  patientName: { fontSize: 15, fontWeight: "800", color: "#111" },
  patientAge: { fontSize: 11, color: "#888", marginTop: 2 },
  patientCondition: { fontSize: 12, color: "#555", marginTop: 3, fontWeight: "500" },
  patientRight: { alignItems: "flex-end", gap: 6 },
  severityBadge: {
    paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8,
  },
  severityText: { fontSize: 10, fontWeight: "700" },
  lastVisit: { fontSize: 10, color: "#aaa" },

  apptRow: {
    flexDirection: "row", gap: 16,
    paddingVertical: 8,
    borderTopWidth: 1, borderColor: "#f5f5f5",
    marginBottom: 10,
  },
  apptItem: { flexDirection: "row", alignItems: "center", gap: 4 },
  apptIcon: { fontSize: 13 },
  apptText: { fontSize: 12, color: "#666", fontWeight: "500" },

  // ── Patient Actions ──
  patientActions: { flexDirection: "row", gap: 8 },
  consultBtn: {
    flex: 1, backgroundColor: "#1a7a68",
    paddingVertical: 10, borderRadius: 10,
    alignItems: "center",
    shadowColor: "#1a7a68", shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25, shadowRadius: 6, elevation: 3,
  },
  consultBtnText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  prescribeBtn: {
    paddingHorizontal: 14, paddingVertical: 10,
    borderRadius: 10, borderWidth: 1.5,
    borderColor: "#1a7a68", alignItems: "center",
  },
  prescribeBtnText: { color: "#1a7a68", fontSize: 12, fontWeight: "700" },

  // ── Bottom Nav ──
  bottomNav: {
    flexDirection: "row",
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingBottom: Platform.OS === "ios" ? 24 : 10,
    borderTopWidth: 1, borderTopColor: "#f0f0f0",
    shadowColor: "#000", shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.06, shadowRadius: 10, elevation: 10,
  },
  navItem: { flex: 1, alignItems: "center", justifyContent: "center" },
  navEmoji: { fontSize: 22 },
  navLabel: { fontSize: 10, color: "#aaa", fontWeight: "600", marginTop: 3 },
});
