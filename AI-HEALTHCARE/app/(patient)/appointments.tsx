// ========================================
// FILE: app/(patient)/appointments.tsx
// ========================================

import { useState, useRef, useEffect } from "react";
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

const tabs = ["Upcoming", "Completed", "Cancelled"];

const appointments = [
  {
    id: 1,
    doctor: "Dr. Sunita Devi",
    spec: "General Physician",
    emoji: "👩‍⚕️",
    date: "Tomorrow",
    time: "10:00 AM",
    type: "Video Call",
    status: "Upcoming",
    fee: "₹200",
    color: "#2baa8e",
  },
  {
    id: 2,
    doctor: "Dr. Anil Verma",
    spec: "Cardiologist",
    emoji: "👨‍⚕️",
    date: "25 Mar 2026",
    time: "2:30 PM",
    type: "In-Person",
    status: "Upcoming",
    fee: "₹500",
    color: "#2baa8e",
  },
  {
    id: 3,
    doctor: "Dr. Ramesh Kumar",
    spec: "General Physician",
    emoji: "👨‍⚕️",
    date: "12 Mar 2026",
    time: "11:00 AM",
    type: "Video Call",
    status: "Completed",
    fee: "₹150",
    color: "#4CAF50",
  },
  {
    id: 4,
    doctor: "Dr. Meena Patel",
    spec: "Pediatrician",
    emoji: "👩‍⚕️",
    date: "05 Mar 2026",
    time: "9:00 AM",
    type: "In-Person",
    status: "Completed",
    fee: "₹250",
    color: "#4CAF50",
  },
  {
    id: 5,
    doctor: "Dr. Priya Singh",
    spec: "Gynecologist",
    emoji: "👩‍⚕️",
    date: "01 Mar 2026",
    time: "3:00 PM",
    type: "Video Call",
    status: "Cancelled",
    fee: "₹300",
    color: "#e74c3c",
  },
];

export default function AppointmentsScreen() {
  const [activeTab, setActiveTab] = useState("Upcoming");
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 60, friction: 8, useNativeDriver: true }),
    ]).start();
  }, []);

  const filtered = appointments.filter((a) => a.status === activeTab);

  const handleCancel = (id: number) => {
    Alert.alert(
      "Cancel Appointment",
      "Kya aap sure hain? Appointment cancel karna chahte hain?",
      [
        { text: "Nahi", style: "cancel" },
        { text: "Haan, Cancel Karo", style: "destructive", onPress: () => {} },
      ]
    );
  };

  const upcomingCount = appointments.filter((a) => a.status === "Upcoming").length;
  const completedCount = appointments.filter((a) => a.status === "Completed").length;
  const cancelledCount = appointments.filter((a) => a.status === "Cancelled").length;

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#2baa8e" />

      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>📅 Appointments</Text>
          <Text style={styles.headerSub}>{upcomingCount} upcoming</Text>
        </View>
        <View style={styles.headerRight} />
      </Animated.View>

      {/* Summary */}
      <Animated.View style={[styles.summaryRow, { opacity: fadeAnim }]}>
        <View style={[styles.summaryCard, { backgroundColor: "#e8f8f4" }]}>
          <Text style={[styles.summaryNum, { color: "#2baa8e" }]}>{upcomingCount}</Text>
          <Text style={styles.summaryLabel}>Upcoming</Text>
        </View>
        <View style={[styles.summaryCard, { backgroundColor: "#e8f5e9" }]}>
          <Text style={[styles.summaryNum, { color: "#4CAF50" }]}>{completedCount}</Text>
          <Text style={styles.summaryLabel}>Completed</Text>
        </View>
        <View style={[styles.summaryCard, { backgroundColor: "#fdecea" }]}>
          <Text style={[styles.summaryNum, { color: "#e74c3c" }]}>{cancelledCount}</Text>
          <Text style={styles.summaryLabel}>Cancelled</Text>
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

      {/* List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {filtered.length === 0 ? (
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyEmoji}>📅</Text>
            <Text style={styles.emptyText}>Koi appointment nahi</Text>
            <Text style={styles.emptySub}>Naya appointment book karein</Text>
            <TouchableOpacity
              style={styles.bookBtn}
              onPress={() => router.push("/doctorList" as any)}
            >
              <Text style={styles.bookBtnText}>+ Book Appointment</Text>
            </TouchableOpacity>
          </View>
        ) : (
          filtered.map((appt) => (
            <Animated.View
              key={appt.id}
              style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
            >
              <View style={styles.apptCard}>
                {/* Status bar */}
                <View style={[styles.statusBar, { backgroundColor: appt.color }]} />

                <View style={styles.cardContent}>
                  {/* Doctor info */}
                  <View style={styles.doctorRow}>
                    <View style={styles.avatarWrap}>
                      <Text style={styles.avatarEmoji}>{appt.emoji}</Text>
                    </View>
                    <View style={styles.doctorInfo}>
                      <Text style={styles.doctorName}>{appt.doctor}</Text>
                      <Text style={styles.doctorSpec}>{appt.spec}</Text>
                    </View>
                    <View style={[styles.typeBadge, appt.type === "Video Call" && styles.videoBadge]}>
                      <Text style={styles.typeText}>
                        {appt.type === "Video Call" ? "📹" : "🏥"} {appt.type}
                      </Text>
                    </View>
                  </View>

                  {/* Date/Time/Fee */}
                  <View style={styles.detailsRow}>
                    <View style={styles.detailItem}>
                      <Text style={styles.detailIcon}>📅</Text>
                      <Text style={styles.detailText}>{appt.date}</Text>
                    </View>
                    <View style={styles.detailItem}>
                      <Text style={styles.detailIcon}>🕐</Text>
                      <Text style={styles.detailText}>{appt.time}</Text>
                    </View>
                    <View style={styles.detailItem}>
                      <Text style={styles.detailIcon}>💰</Text>
                      <Text style={styles.detailText}>{appt.fee}</Text>
                    </View>
                  </View>

                  {/* Action Buttons */}
                  {appt.status === "Upcoming" && (
                    <View style={styles.actionRow}>
                      <TouchableOpacity style={styles.joinBtn} activeOpacity={0.85}>
                        <Text style={styles.joinBtnText}>
                          {appt.type === "Video Call" ? "📹 Join Call" : "🏥 Get Directions"}
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.cancelBtn}
                        onPress={() => handleCancel(appt.id)}
                        activeOpacity={0.85}
                      >
                        <Text style={styles.cancelBtnText}>✕ Cancel</Text>
                      </TouchableOpacity>
                    </View>
                  )}

                  {appt.status === "Completed" && (
                    <TouchableOpacity style={styles.reportBtn} activeOpacity={0.85}>
                      <Text style={styles.reportBtnText}>📋 View Report</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            </Animated.View>
          ))
        )}
      </ScrollView>

      {/* Book New Appointment FAB */}
      {activeTab === "Upcoming" && (
        <TouchableOpacity
          style={styles.fab}
          onPress={() => router.push("/doctorList" as any)}
          activeOpacity={0.85}
        >
          <Text style={styles.fabText}>+ Book New</Text>
        </TouchableOpacity>
      )}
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
  },
  backBtn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center", justifyContent: "center",
  },
  backText: { color: "#fff", fontSize: 20, fontWeight: "700" },
  headerCenter: { flex: 1, alignItems: "center" },
  headerTitle: { fontSize: 18, color: "#fff", fontWeight: "800" },
  headerSub: { fontSize: 11, color: "rgba(255,255,255,0.8)", marginTop: 2 },
  headerRight: { width: 36 },

  // ── Summary ──
  summaryRow: {
    flexDirection: "row", gap: 10,
    paddingHorizontal: 14, paddingTop: 14,
  },
  summaryCard: {
    flex: 1, borderRadius: 14, padding: 12,
    alignItems: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 3,
  },
  summaryNum: { fontSize: 22, fontWeight: "800" },
  summaryLabel: { fontSize: 10, color: "#666", marginTop: 3, fontWeight: "600" },

  // ── Tabs ──
  tabRow: {
    flexDirection: "row",
    marginHorizontal: 14, marginVertical: 14,
    backgroundColor: "#e8e0d8",
    borderRadius: 12, padding: 4,
  },
  tab: {
    flex: 1, paddingVertical: 8,
    borderRadius: 10, alignItems: "center",
  },
  tabActive: { backgroundColor: "#fff", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  tabText: { fontSize: 12, color: "#888", fontWeight: "600" },
  tabTextActive: { color: "#2baa8e", fontWeight: "800" },

  // ── List ──
  list: { paddingHorizontal: 14, paddingBottom: 100 },

  // ── Appointment Card ──
  apptCard: {
    backgroundColor: "#fff", borderRadius: 18,
    marginBottom: 14, overflow: "hidden",
    flexDirection: "row",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 10, elevation: 4,
  },
  statusBar: { width: 5 },
  cardContent: { flex: 1, padding: 14 },
  doctorRow: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  avatarWrap: {
    width: 48, height: 48, borderRadius: 14,
    backgroundColor: "#e8f8f4",
    alignItems: "center", justifyContent: "center",
    marginRight: 10,
  },
  avatarEmoji: { fontSize: 28 },
  doctorInfo: { flex: 1 },
  doctorName: { fontSize: 14, fontWeight: "800", color: "#111" },
  doctorSpec: { fontSize: 11, color: "#888", marginTop: 2 },
  typeBadge: {
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8,
  },
  videoBadge: { backgroundColor: "#e8f0fe" },
  typeText: { fontSize: 10, color: "#555", fontWeight: "600" },

  detailsRow: {
    flexDirection: "row", gap: 14,
    paddingVertical: 10,
    borderTopWidth: 1, borderColor: "#f5f5f5",
    marginBottom: 12,
  },
  detailItem: { flexDirection: "row", alignItems: "center", gap: 4 },
  detailIcon: { fontSize: 13 },
  detailText: { fontSize: 11, color: "#666", fontWeight: "500" },

  // ── Actions ──
  actionRow: { flexDirection: "row", gap: 10 },
  joinBtn: {
    flex: 1, backgroundColor: "#2baa8e",
    paddingVertical: 10, borderRadius: 10,
    alignItems: "center",
    shadowColor: "#2baa8e", shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25, shadowRadius: 6, elevation: 3,
  },
  joinBtnText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  cancelBtn: {
    paddingHorizontal: 16, paddingVertical: 10,
    borderRadius: 10, borderWidth: 1.5,
    borderColor: "#e74c3c", alignItems: "center",
  },
  cancelBtnText: { color: "#e74c3c", fontSize: 12, fontWeight: "700" },
  reportBtn: {
    backgroundColor: "#f0faf7", borderRadius: 10,
    padding: 10, alignItems: "center",
    borderWidth: 1.5, borderColor: "#2baa8e",
  },
  reportBtnText: { color: "#2baa8e", fontSize: 12, fontWeight: "700" },

  // ── Empty ──
  emptyWrap: { alignItems: "center", paddingTop: 60 },
  emptyEmoji: { fontSize: 52, marginBottom: 12 },
  emptyText: { fontSize: 16, fontWeight: "700", color: "#333" },
  emptySub: { fontSize: 13, color: "#888", marginTop: 4, marginBottom: 20 },
  bookBtn: {
    backgroundColor: "#2baa8e", paddingHorizontal: 24,
    paddingVertical: 12, borderRadius: 14,
  },
  bookBtnText: { color: "#fff", fontSize: 14, fontWeight: "700" },

  // ── FAB ──
  fab: {
    position: "absolute", bottom: 24, right: 20,
    backgroundColor: "#2baa8e", paddingHorizontal: 22,
    paddingVertical: 14, borderRadius: 30,
    shadowColor: "#2baa8e", shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4, shadowRadius: 12, elevation: 8,
  },
  fabText: { color: "#fff", fontSize: 14, fontWeight: "800" },
});
