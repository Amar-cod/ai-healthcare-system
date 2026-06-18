// ========================================
// FILE: app/(doctor)/patientDetail.tsx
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

const patientInfo = {
  name: "Ramesh Yadav",
  age: 55,
  gender: "Male",
  blood: "O+",
  phone: "+91 98765 43210",
  address: "Village Bharpur, Dist. Durg, CG",
  emoji: "👨",
  severity: "critical",
  condition: "Diabetes + BP",
  weight: "72 kg",
  height: "5'8\"",
  bmi: "24.2",
};

const vitals = [
  { label: "Blood Pressure", value: "145/92", unit: "mmHg", normal: false, emoji: "❤️" },
  { label: "Blood Sugar", value: "186", unit: "mg/dL", normal: false, emoji: "📊" },
  { label: "Temperature", value: "98.6", unit: "°F", normal: true, emoji: "🌡️" },
  { label: "Pulse Rate", value: "88", unit: "bpm", normal: true, emoji: "💓" },
  { label: "Oxygen Level", value: "97", unit: "%", normal: true, emoji: "🫁" },
  { label: "Weight", value: "72", unit: "kg", normal: true, emoji: "⚖️" },
];

const reports = [
  { name: "Blood Test", date: "12 Mar 2026", status: "Abnormal", emoji: "🩸", color: "#e74c3c" },
  { name: "Sugar Level", date: "08 Mar 2026", status: "High", emoji: "📊", color: "#f4a261" },
  { name: "BP Check", date: "01 Mar 2026", status: "Normal", emoji: "❤️", color: "#2baa8e" },
];

const medicines = [
  { name: "Metformin 500mg", dose: "1-0-1", duration: "30 days", emoji: "💊" },
  { name: "Amlodipine 5mg", dose: "0-0-1", duration: "30 days", emoji: "💊" },
  { name: "Aspirin 75mg", dose: "1-0-0", duration: "30 days", emoji: "💊" },
];

const tabs = ["Overview", "Vitals", "Reports", "Medicines"];

export default function PatientDetailScreen() {
  const [activeTab, setActiveTab] = useState("Overview");
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 60, friction: 8, useNativeDriver: true }),
    ]).start();
  }, []);

  const severityColor = patientInfo.severity === "critical" ? "#e74c3c" : patientInfo.severity === "moderate" ? "#f4a261" : "#4CAF50";

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#1a7a68" />

      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Patient Details</Text>
        <TouchableOpacity style={styles.callBtn}>
          <Text style={styles.callText}>📞</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Patient Card */}
      <Animated.View style={[styles.patientCard, { opacity: fadeAnim }]}>
        <View style={styles.patientTop}>
          <View style={[styles.avatarCircle, { borderColor: severityColor }]}>
            <Text style={styles.avatarEmoji}>{patientInfo.emoji}</Text>
          </View>
          <View style={styles.patientInfo}>
            <Text style={styles.patientName}>{patientInfo.name}</Text>
            <Text style={styles.patientMeta}>
              {patientInfo.age} yrs • {patientInfo.gender} • {patientInfo.blood}
            </Text>
            <Text style={styles.patientCondition}>🏥 {patientInfo.condition}</Text>
          </View>
          <View style={[styles.severityBadge, { backgroundColor: severityColor + "20" }]}>
            <Text style={[styles.severityText, { color: severityColor }]}>
              {patientInfo.severity === "critical" ? "🔴" : patientInfo.severity === "moderate" ? "🟡" : "🟢"} {patientInfo.severity.charAt(0).toUpperCase() + patientInfo.severity.slice(1)}
            </Text>
          </View>
        </View>

        {/* Quick Info */}
        <View style={styles.quickInfoRow}>
          <View style={styles.quickInfoItem}>
            <Text style={styles.quickInfoIcon}>📱</Text>
            <Text style={styles.quickInfoText}>{patientInfo.phone}</Text>
          </View>
          <View style={styles.quickInfoItem}>
            <Text style={styles.quickInfoIcon}>📍</Text>
            <Text style={styles.quickInfoText} numberOfLines={1}>{patientInfo.address}</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.startCallBtn} activeOpacity={0.85}>
            <Text style={styles.startCallText}>📹 Start Video Call</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.prescribeBtn}
            activeOpacity={0.85}
            onPress={() => router.push("/(doctor)/prescription" as any)}
          >
            <Text style={styles.prescribeText}>📋 Prescribe</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* Tabs */}
      <Animated.View style={[styles.tabRow, { opacity: fadeAnim }]}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >

        {/* OVERVIEW TAB */}
        {activeTab === "Overview" && (
          <Animated.View style={{ opacity: fadeAnim }}>
            {/* Body Stats */}
            <Text style={styles.sectionTitle}>Body Stats</Text>
            <View style={styles.bodyStatsRow}>
              <View style={styles.bodyStatCard}>
                <Text style={styles.bodyStatEmoji}>⚖️</Text>
                <Text style={styles.bodyStatValue}>{patientInfo.weight}</Text>
                <Text style={styles.bodyStatLabel}>Weight</Text>
              </View>
              <View style={styles.bodyStatCard}>
                <Text style={styles.bodyStatEmoji}>📏</Text>
                <Text style={styles.bodyStatValue}>{patientInfo.height}</Text>
                <Text style={styles.bodyStatLabel}>Height</Text>
              </View>
              <View style={styles.bodyStatCard}>
                <Text style={styles.bodyStatEmoji}>🧮</Text>
                <Text style={styles.bodyStatValue}>{patientInfo.bmi}</Text>
                <Text style={styles.bodyStatLabel}>BMI</Text>
              </View>
            </View>

            {/* Doctor Notes */}
            <Text style={styles.sectionTitle}>Doctor Notes</Text>
            <View style={styles.notesCard}>
              <Text style={styles.notesText}>
                Patient has Type 2 Diabetes and Hypertension. Sugar levels are not controlled. BP is consistently high. Needs regular monitoring and lifestyle changes.{"\n\n"}
                ⚠️ Advised to reduce salt and sugar intake. Regular walking recommended.
              </Text>
              <TouchableOpacity style={styles.addNoteBtn}>
                <Text style={styles.addNoteText}>+ Add Note</Text>
              </TouchableOpacity>
            </View>

            {/* Visit History */}
            <Text style={styles.sectionTitle}>Visit History</Text>
            {[
              { date: "12 Mar 2026", reason: "Sugar High, BP Check", type: "Video Call" },
              { date: "28 Feb 2026", reason: "Routine Checkup", type: "In-Person" },
              { date: "15 Feb 2026", reason: "Diabetes Followup", type: "Video Call" },
            ].map((visit, i) => (
              <View key={i} style={styles.visitCard}>
                <View style={styles.visitLeft}>
                  <Text style={styles.visitDate}>{visit.date}</Text>
                  <Text style={styles.visitReason}>{visit.reason}</Text>
                </View>
                <View style={styles.visitBadge}>
                  <Text style={styles.visitType}>
                    {visit.type === "Video Call" ? "📹" : "🏥"} {visit.type}
                  </Text>
                </View>
              </View>
            ))}
          </Animated.View>
        )}

        {/* VITALS TAB */}
        {activeTab === "Vitals" && (
          <Animated.View style={{ opacity: fadeAnim }}>
            <Text style={styles.sectionTitle}>Latest Vitals</Text>
            <Text style={styles.vitalsDate}>Last updated: 12 Mar 2026, 9:00 AM</Text>
            {vitals.map((vital, i) => (
              <View key={i} style={styles.vitalCard}>
                <Text style={styles.vitalEmoji}>{vital.emoji}</Text>
                <View style={styles.vitalInfo}>
                  <Text style={styles.vitalLabel}>{vital.label}</Text>
                  <View style={styles.vitalValueRow}>
                    <Text style={[styles.vitalValue, { color: vital.normal ? "#2baa8e" : "#e74c3c" }]}>
                      {vital.value} {vital.unit}
                    </Text>
                    <View style={[styles.vitalBadge, { backgroundColor: vital.normal ? "#e8f8f4" : "#fdecea" }]}>
                      <Text style={[styles.vitalBadgeText, { color: vital.normal ? "#2baa8e" : "#e74c3c" }]}>
                        {vital.normal ? "✓ Normal" : "⚠️ Abnormal"}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </Animated.View>
        )}

        {/* REPORTS TAB */}
        {activeTab === "Reports" && (
          <Animated.View style={{ opacity: fadeAnim }}>
            <Text style={styles.sectionTitle}>Patient Reports</Text>
            {reports.map((report, i) => (
              <TouchableOpacity key={i} style={styles.reportCard} activeOpacity={0.85}>
                <View style={[styles.reportIcon, { backgroundColor: report.color + "20" }]}>
                  <Text style={styles.reportEmoji}>{report.emoji}</Text>
                </View>
                <View style={styles.reportInfo}>
                  <Text style={styles.reportName}>{report.name}</Text>
                  <Text style={styles.reportDate}>{report.date}</Text>
                </View>
                <View style={[styles.reportStatus, { backgroundColor: report.color + "20" }]}>
                  <Text style={[styles.reportStatusText, { color: report.color }]}>{report.status}</Text>
                </View>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.addReportBtn}>
              <Text style={styles.addReportText}>+ Add New Report</Text>
            </TouchableOpacity>
          </Animated.View>
        )}

        {/* MEDICINES TAB */}
        {activeTab === "Medicines" && (
          <Animated.View style={{ opacity: fadeAnim }}>
            <Text style={styles.sectionTitle}>Current Medicines</Text>
            <Text style={styles.medSubtitle}>Prescribed on: 12 Mar 2026</Text>
            {medicines.map((med, i) => (
              <View key={i} style={styles.medCard}>
                <Text style={styles.medEmoji}>{med.emoji}</Text>
                <View style={styles.medInfo}>
                  <Text style={styles.medName}>{med.name}</Text>
                  <Text style={styles.medDose}>Dose: {med.dose} (Morning-Afternoon-Night)</Text>
                  <Text style={styles.medDuration}>⏱️ Duration: {med.duration}</Text>
                </View>
              </View>
            ))}
            <TouchableOpacity
              style={styles.newPrescriptionBtn}
              onPress={() => router.push("/(doctor)/prescription" as any)}
              activeOpacity={0.85}
            >
              <Text style={styles.newPrescriptionText}>📋 Write New Prescription</Text>
            </TouchableOpacity>
          </Animated.View>
        )}

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f2ece6" },

  // ── Header ──
  header: {
    backgroundColor: "#1a7a68",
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
  callBtn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center", justifyContent: "center",
  },
  callText: { fontSize: 18 },

  // ── Patient Card ──
  patientCard: {
    backgroundColor: "#1a7a68",
    paddingHorizontal: 16,
    paddingBottom: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  patientTop: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  avatarCircle: {
    width: 60, height: 60, borderRadius: 30,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center", justifyContent: "center",
    marginRight: 12, borderWidth: 2,
  },
  avatarEmoji: { fontSize: 34 },
  patientInfo: { flex: 1 },
  patientName: { fontSize: 18, color: "#fff", fontWeight: "800" },
  patientMeta: { fontSize: 12, color: "rgba(255,255,255,0.75)", marginTop: 2 },
  patientCondition: { fontSize: 12, color: "rgba(255,255,255,0.9)", marginTop: 3, fontWeight: "600" },
  severityBadge: {
    paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10,
  },
  severityText: { fontSize: 11, fontWeight: "700" },
  quickInfoRow: { marginBottom: 12, gap: 6 },
  quickInfoItem: { flexDirection: "row", alignItems: "center", gap: 8 },
  quickInfoIcon: { fontSize: 14 },
  quickInfoText: { fontSize: 12, color: "rgba(255,255,255,0.8)", flex: 1 },

  // Action Buttons
  actionRow: { flexDirection: "row", gap: 10 },
  startCallBtn: {
    flex: 1, backgroundColor: "#fff",
    paddingVertical: 12, borderRadius: 12,
    alignItems: "center",
  },
  startCallText: { color: "#1a7a68", fontSize: 13, fontWeight: "800" },
  prescribeBtn: {
    paddingHorizontal: 16, paddingVertical: 12,
    borderRadius: 12, borderWidth: 2,
    borderColor: "#fff", alignItems: "center",
  },
  prescribeText: { color: "#fff", fontSize: 13, fontWeight: "700" },

  // ── Tabs ──
  tabRow: {
    flexDirection: "row",
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  tab: {
    flex: 1, paddingVertical: 8,
    alignItems: "center", borderRadius: 10,
  },
  tabActive: { backgroundColor: "#e8f8f4" },
  tabText: { fontSize: 12, color: "#aaa", fontWeight: "600" },
  tabTextActive: { color: "#1a7a68", fontWeight: "800" },

  // ── Scroll ──
  scroll: { padding: 16, paddingBottom: 30 },
  sectionTitle: { fontSize: 15, fontWeight: "700", color: "#222", marginBottom: 10, marginTop: 4 },

  // ── Body Stats ──
  bodyStatsRow: { flexDirection: "row", gap: 10, marginBottom: 20 },
  bodyStatCard: {
    flex: 1, backgroundColor: "#fff", borderRadius: 14,
    padding: 12, alignItems: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 3,
  },
  bodyStatEmoji: { fontSize: 22, marginBottom: 4 },
  bodyStatValue: { fontSize: 14, fontWeight: "800", color: "#111" },
  bodyStatLabel: { fontSize: 10, color: "#888", marginTop: 2 },

  // ── Notes ──
  notesCard: {
    backgroundColor: "#fff", borderRadius: 16,
    padding: 14, marginBottom: 20,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 3,
  },
  notesText: { fontSize: 13, color: "#444", lineHeight: 20 },
  addNoteBtn: {
    marginTop: 12, backgroundColor: "#e8f8f4",
    borderRadius: 10, padding: 10, alignItems: "center",
    borderWidth: 1.5, borderColor: "#1a7a68",
  },
  addNoteText: { color: "#1a7a68", fontSize: 13, fontWeight: "700" },

  // ── Visit History ──
  visitCard: {
    backgroundColor: "#fff", borderRadius: 14,
    padding: 14, marginBottom: 10,
    flexDirection: "row", alignItems: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 3,
  },
  visitLeft: { flex: 1 },
  visitDate: { fontSize: 12, color: "#888", fontWeight: "600" },
  visitReason: { fontSize: 14, color: "#222", fontWeight: "700", marginTop: 2 },
  visitBadge: {
    backgroundColor: "#f0f0f0", paddingHorizontal: 10,
    paddingVertical: 5, borderRadius: 10,
  },
  visitType: { fontSize: 11, color: "#555", fontWeight: "600" },

  // ── Vitals ──
  vitalsDate: { fontSize: 12, color: "#888", marginBottom: 12 },
  vitalCard: {
    backgroundColor: "#fff", borderRadius: 14,
    padding: 14, marginBottom: 10,
    flexDirection: "row", alignItems: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 3,
  },
  vitalEmoji: { fontSize: 28, marginRight: 14 },
  vitalInfo: { flex: 1 },
  vitalLabel: { fontSize: 12, color: "#888", fontWeight: "600" },
  vitalValueRow: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 4 },
  vitalValue: { fontSize: 16, fontWeight: "800" },
  vitalBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  vitalBadgeText: { fontSize: 11, fontWeight: "700" },

  // ── Reports ──
  reportCard: {
    backgroundColor: "#fff", borderRadius: 14,
    padding: 14, marginBottom: 10,
    flexDirection: "row", alignItems: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 3,
  },
  reportIcon: {
    width: 44, height: 44, borderRadius: 12,
    alignItems: "center", justifyContent: "center", marginRight: 12,
  },
  reportEmoji: { fontSize: 22 },
  reportInfo: { flex: 1 },
  reportName: { fontSize: 14, fontWeight: "700", color: "#222" },
  reportDate: { fontSize: 11, color: "#888", marginTop: 2 },
  reportStatus: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  reportStatusText: { fontSize: 11, fontWeight: "700" },
  addReportBtn: {
    backgroundColor: "#e8f8f4", borderRadius: 12,
    padding: 14, alignItems: "center",
    borderWidth: 1.5, borderColor: "#1a7a68", marginTop: 4,
  },
  addReportText: { color: "#1a7a68", fontSize: 14, fontWeight: "700" },

  // ── Medicines ──
  medSubtitle: { fontSize: 12, color: "#888", marginBottom: 12 },
  medCard: {
    backgroundColor: "#fff", borderRadius: 14,
    padding: 14, marginBottom: 10,
    flexDirection: "row", alignItems: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 3,
  },
  medEmoji: { fontSize: 28, marginRight: 14 },
  medInfo: { flex: 1 },
  medName: { fontSize: 14, fontWeight: "700", color: "#222" },
  medDose: { fontSize: 12, color: "#555", marginTop: 3 },
  medDuration: { fontSize: 11, color: "#888", marginTop: 2 },
  newPrescriptionBtn: {
    backgroundColor: "#1a7a68", borderRadius: 14,
    padding: 15, alignItems: "center", marginTop: 8,
    shadowColor: "#1a7a68", shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 8, elevation: 5,
  },
  newPrescriptionText: { color: "#fff", fontSize: 15, fontWeight: "700" },
});
