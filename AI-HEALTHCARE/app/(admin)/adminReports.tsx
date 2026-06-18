import { router } from "expo-router";
import { useEffect, useRef } from "react";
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

const platformStats = [
  { emoji: "📅", label: "Consultations This Month", value: "1,243", color: "#6c63ff", bg: "#f0eeff", sub: "+18% vs last month" },
  { emoji: "👨‍⚕️", label: "Active Doctors", value: "48", color: "#2baa8e", bg: "#e8f8f4", sub: "5 added this month" },
  { emoji: "👥", label: "Registered Patients", value: "312", color: "#4f3cc9", bg: "#eeebff", sub: "+34 new this month" },
  { emoji: "⭐", label: "Avg. Doctor Rating", value: "4.7", color: "#f4a261", bg: "#fff5ee", sub: "Based on 892 reviews" },
];

const specializations = [
  { name: "General Physician", count: 14, color: "#6c63ff", pct: 0.88 },
  { name: "Pediatrics", count: 8, color: "#2baa8e", pct: 0.5 },
  { name: "Gynaecology", count: 7, color: "#e74c3c", pct: 0.44 },
  { name: "Orthopaedics", count: 6, color: "#f4a261", pct: 0.38 },
  { name: "Lab Specialist", count: 5, color: "#4f3cc9", pct: 0.31 },
  { name: "Dermatology", count: 4, color: "#2baa8e", pct: 0.25 },
];

const appointmentStats = [
  { label: "Completed", value: 986, pct: 0.79, color: "#2baa8e" },
  { label: "Cancelled", value: 142, pct: 0.11, color: "#e74c3c" },
  { label: "Pending", value: 115, pct: 0.09, color: "#f4a261" },
];

const weeklyData = [
  { day: "Mon", appts: 42 },
  { day: "Tue", appts: 58 },
  { day: "Wed", appts: 35 },
  { day: "Thu", appts: 71 },
  { day: "Fri", appts: 63 },
  { day: "Sat", appts: 28 },
  { day: "Sun", appts: 14 },
];

const maxAppts = Math.max(...weeklyData.map((w) => w.appts));

export default function AdminReports() {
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
      <StatusBar barStyle="light-content" backgroundColor="#4f3cc9" />

      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>Reports & Analytics</Text>
            <Text style={styles.headerSub}>Platform-wide statistics — May 2026</Text>
          </View>
          <TouchableOpacity style={styles.exportBtn}>
            <Text style={styles.exportBtnText}>📤 Export</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Platform Stats */}
        <Animated.View style={[styles.statsGrid, { opacity: fadeAnim }]}>
          {platformStats.map((s, i) => (
            <View key={i} style={[styles.statCard, { backgroundColor: s.bg }]}>
              <Text style={styles.statEmoji}>{s.emoji}</Text>
              <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
              <Text style={styles.statSub}>{s.sub}</Text>
            </View>
          ))}
        </Animated.View>

        {/* Weekly Bar Chart */}
        <Animated.View style={[styles.section, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <Text style={styles.sectionTitle}>📈 Weekly Appointments</Text>
          <View style={styles.chartCard}>
            <View style={styles.barsRow}>
              {weeklyData.map((w, i) => (
                <View key={i} style={styles.barItem}>
                  <Text style={styles.barValue}>{w.appts}</Text>
                  <View style={styles.barWrapper}>
                    <View
                      style={[
                        styles.bar,
                        {
                          height: Math.max(14, (w.appts / maxAppts) * 90),
                          backgroundColor: i === 3 ? "#6c63ff" : "#c7c3f8",
                        },
                      ]}
                    />
                  </View>
                  <Text style={styles.barDay}>{w.day}</Text>
                </View>
              ))}
            </View>
            <View style={styles.chartLegend}>
              <View style={[styles.legendDot, { backgroundColor: "#6c63ff" }]} />
              <Text style={styles.legendText}>Peak day highlighted</Text>
            </View>
          </View>
        </Animated.View>

        {/* Appointment Breakdown */}
        <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
          <Text style={styles.sectionTitle}>📋 Appointment Breakdown</Text>
          <View style={styles.card}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Appointments This Month</Text>
              <Text style={styles.totalValue}>1,243</Text>
            </View>
            {appointmentStats.map((a, i) => (
              <View key={i} style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>{a.label}</Text>
                <View style={styles.progressTrack}>
                  <View style={[styles.progressFill, { width: `${a.pct * 100}%`, backgroundColor: a.color }]} />
                </View>
                <Text style={[styles.breakdownValue, { color: a.color }]}>{a.value}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Doctor Specializations */}
        <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
          <Text style={styles.sectionTitle}>🩺 Top Specializations</Text>
          <View style={styles.card}>
            {specializations.map((s, i) => (
              <View key={i} style={styles.specRow}>
                <View style={styles.specLeft}>
                  <View style={[styles.specDot, { backgroundColor: s.color }]} />
                  <Text style={styles.specName}>{s.name}</Text>
                </View>
                <View style={styles.specRight}>
                  <View style={styles.specTrack}>
                    <View style={[styles.specFill, { width: `${s.pct * 100}%`, backgroundColor: s.color + "60" }]} />
                    <View style={[styles.specFillInner, { width: `${s.pct * 100}%`, backgroundColor: s.color }]} />
                  </View>
                  <Text style={[styles.specCount, { color: s.color }]}>{s.count}</Text>
                </View>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Doctor to Patient Ratio */}
        <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
          <Text style={styles.sectionTitle}>⚖️ Doctor-to-Patient Ratio</Text>
          <View style={styles.ratioCard}>
            <View style={styles.ratioSide}>
              <Text style={styles.ratioEmoji}>👨‍⚕️</Text>
              <Text style={styles.ratioNum}>48</Text>
              <Text style={styles.ratioLabel}>Doctors</Text>
            </View>
            <View style={styles.ratioCenter}>
              <Text style={styles.ratioColon}>1 : 6.5</Text>
              <Text style={styles.ratioSub}>Healthy ratio</Text>
              <View style={styles.ratioBadge}>
                <Text style={styles.ratioBadgeText}>✅ Good</Text>
              </View>
            </View>
            <View style={styles.ratioSide}>
              <Text style={styles.ratioEmoji}>👥</Text>
              <Text style={styles.ratioNum}>312</Text>
              <Text style={styles.ratioLabel}>Patients</Text>
            </View>
          </View>
        </Animated.View>

        {/* Platform Health */}
        <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
          <Text style={styles.sectionTitle}>🏥 Platform Health Score</Text>
          <View style={styles.healthCard}>
            <View style={styles.scoreCircle}>
              <Text style={styles.scoreNumber}>87</Text>
              <Text style={styles.scoreOf}>/100</Text>
            </View>
            <View style={styles.scoreDetails}>
              <View style={styles.scoreRow}>
                <Text style={styles.scoreDot}>🟢</Text>
                <Text style={styles.scoreItem}>Doctor availability: 94%</Text>
              </View>
              <View style={styles.scoreRow}>
                <Text style={styles.scoreDot}>🟡</Text>
                <Text style={styles.scoreItem}>Verification pending: 7 doctors</Text>
              </View>
              <View style={styles.scoreRow}>
                <Text style={styles.scoreDot}>🟢</Text>
                <Text style={styles.scoreItem}>Appointment completion: 79%</Text>
              </View>
              <View style={styles.scoreRow}>
                <Text style={styles.scoreDot}>🟡</Text>
                <Text style={styles.scoreItem}>3 licenses expiring soon</Text>
              </View>
            </View>
          </View>
        </Animated.View>

      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push("/(admin)/dashboard" as any)}>
          <Text style={styles.navEmoji}>🏠</Text>
          <Text style={styles.navLabel}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push("/(admin)/doctorManagement" as any)}>
          <Text style={styles.navEmoji}>👨‍⚕️</Text>
          <Text style={styles.navLabel}>Doctors</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push("/(admin)/patientManagement" as any)}>
          <Text style={styles.navEmoji}>👥</Text>
          <Text style={styles.navLabel}>Patients</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navEmoji}>📊</Text>
          <Text style={[styles.navLabel, { color: "#6c63ff" }]}>Reports</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.replace("/")}>
          <Text style={styles.navEmoji}>🚪</Text>
          <Text style={styles.navLabel}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f2ece6" },

  header: {
    backgroundColor: "#4f3cc9",
    paddingTop: Platform.OS === "ios" ? 55 : 40,
    paddingHorizontal: 18,
    paddingBottom: 18,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerRow: { flexDirection: "row", alignItems: "center" },
  backBtn: {
    width: 36, height: 36, borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center", justifyContent: "center", marginRight: 10,
  },
  backIcon: { color: "#fff", fontSize: 18, fontWeight: "700" },
  headerCenter: { flex: 1 },
  headerTitle: { fontSize: 20, color: "#fff", fontWeight: "800" },
  headerSub: { fontSize: 11, color: "rgba(255,255,255,0.7)", marginTop: 2 },
  exportBtn: {
    backgroundColor: "rgba(255,255,255,0.2)", paddingHorizontal: 12, paddingVertical: 7, borderRadius: 10,
  },
  exportBtnText: { color: "#fff", fontSize: 11, fontWeight: "700" },

  scroll: { padding: 16, paddingBottom: 30 },

  statsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 6 },
  statCard: {
    width: "47%", borderRadius: 16, padding: 14, alignItems: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 3,
  },
  statEmoji: { fontSize: 26, marginBottom: 6 },
  statValue: { fontSize: 24, fontWeight: "800" },
  statLabel: { fontSize: 10, color: "#666", marginTop: 3, fontWeight: "600", textAlign: "center" },
  statSub: { fontSize: 9, color: "#999", marginTop: 3, textAlign: "center" },

  section: { marginTop: 20 },
  sectionTitle: { fontSize: 15, fontWeight: "700", color: "#222", marginBottom: 12 },

  card: {
    backgroundColor: "#fff", borderRadius: 18, padding: 16,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },

  chartCard: {
    backgroundColor: "#fff", borderRadius: 18, padding: 16,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  barsRow: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", height: 130, marginBottom: 8 },
  barItem: { flex: 1, alignItems: "center" },
  barValue: { fontSize: 9, color: "#888", marginBottom: 4, fontWeight: "600" },
  barWrapper: { width: "70%", height: 100, justifyContent: "flex-end" },
  bar: { width: "100%", borderRadius: 6 },
  barDay: { fontSize: 10, color: "#888", marginTop: 6, fontWeight: "600" },
  chartLegend: { flexDirection: "row", alignItems: "center", gap: 6 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendText: { fontSize: 11, color: "#888" },

  totalRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  totalLabel: { fontSize: 12, color: "#666", fontWeight: "600" },
  totalValue: { fontSize: 22, fontWeight: "800", color: "#4f3cc9" },
  breakdownRow: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 12 },
  breakdownLabel: { fontSize: 12, color: "#555", fontWeight: "600", width: 70 },
  progressTrack: {
    flex: 1, height: 10, backgroundColor: "#f0f0f0", borderRadius: 5, overflow: "hidden",
  },
  progressFill: { height: "100%", borderRadius: 5 },
  breakdownValue: { fontSize: 13, fontWeight: "700", width: 36, textAlign: "right" },

  specRow: { flexDirection: "row", alignItems: "center", marginBottom: 14 },
  specLeft: { flexDirection: "row", alignItems: "center", gap: 8, width: 150 },
  specDot: { width: 10, height: 10, borderRadius: 5 },
  specName: { fontSize: 12, color: "#444", fontWeight: "600" },
  specRight: { flex: 1, flexDirection: "row", alignItems: "center", gap: 8 },
  specTrack: { flex: 1, height: 8, backgroundColor: "#f0f0f0", borderRadius: 4, overflow: "hidden" },
  specFill: { position: "absolute", height: "100%", borderRadius: 4 },
  specFillInner: { height: "50%", borderRadius: 4, marginTop: "25%" },
  specCount: { fontSize: 12, fontWeight: "800", width: 24, textAlign: "right" },

  ratioCard: {
    backgroundColor: "#fff", borderRadius: 18, padding: 20,
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  ratioSide: { alignItems: "center" },
  ratioEmoji: { fontSize: 36, marginBottom: 4 },
  ratioNum: { fontSize: 24, fontWeight: "800", color: "#4f3cc9" },
  ratioLabel: { fontSize: 11, color: "#888", fontWeight: "600" },
  ratioCenter: { alignItems: "center" },
  ratioColon: { fontSize: 20, fontWeight: "800", color: "#4f3cc9" },
  ratioSub: { fontSize: 10, color: "#888", marginTop: 4 },
  ratioBadge: { backgroundColor: "#e8f8f4", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, marginTop: 6 },
  ratioBadgeText: { fontSize: 11, color: "#2baa8e", fontWeight: "700" },

  healthCard: {
    backgroundColor: "#fff", borderRadius: 18, padding: 20,
    flexDirection: "row", alignItems: "center", gap: 20,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  scoreCircle: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: "#f0eeff", alignItems: "center", justifyContent: "center",
    borderWidth: 3, borderColor: "#6c63ff",
  },
  scoreNumber: { fontSize: 26, fontWeight: "800", color: "#6c63ff" },
  scoreOf: { fontSize: 10, color: "#888" },
  scoreDetails: { flex: 1 },
  scoreRow: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 6 },
  scoreDot: { fontSize: 12 },
  scoreItem: { fontSize: 11, color: "#555", fontWeight: "500" },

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
});
