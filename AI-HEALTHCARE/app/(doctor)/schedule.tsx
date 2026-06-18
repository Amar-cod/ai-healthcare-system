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
} from "react-native";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const dates = ["19", "20", "21", "22", "23", "24", "25"];

const appointments = [
  { id: 1, time: "9:00 AM", patient: "Ramesh Yadav", condition: "Diabetes + BP", type: "Video", severity: "critical", duration: "30 min" },
  { id: 2, time: "10:30 AM", patient: "Sunita Bai", condition: "Fever, Body Pain", type: "In-Person", severity: "moderate", duration: "20 min" },
  { id: 3, time: "11:00 AM", patient: "Deepak Kumar", condition: "Cough, Cold", type: "Video", severity: "mild", duration: "15 min" },
  { id: 4, time: "12:00 PM", patient: "Meena Devi", condition: "Chest Pain", type: "In-Person", severity: "critical", duration: "45 min" },
  { id: 5, time: "2:00 PM", patient: "Arun Sahu", condition: "Back Pain", type: "Video", severity: "mild", duration: "20 min" },
  { id: 6, time: "3:30 PM", patient: "Kavita Singh", condition: "Pregnancy Checkup", type: "In-Person", severity: "moderate", duration: "30 min" },
  { id: 7, time: "4:30 PM", patient: "Mohan Lal", condition: "Skin Rash", type: "Video", severity: "mild", duration: "15 min" },
];

const timeSlots = [
  { time: "9:00 AM", available: false },
  { time: "9:30 AM", available: true },
  { time: "10:00 AM", available: true },
  { time: "10:30 AM", available: false },
  { time: "11:00 AM", available: false },
  { time: "11:30 AM", available: true },
  { time: "12:00 PM", available: false },
  { time: "12:30 PM", available: true },
  { time: "2:00 PM", available: false },
  { time: "2:30 PM", available: true },
  { time: "3:00 PM", available: true },
  { time: "3:30 PM", available: false },
  { time: "4:00 PM", available: true },
  { time: "4:30 PM", available: false },
  { time: "5:00 PM", available: true },
];

const severityColors: Record<string, string> = {
  critical: "#e74c3c",
  moderate: "#f4a261",
  mild: "#4CAF50",
};

export default function ScheduleScreen() {
  const [selectedDay, setSelectedDay] = useState(2);
  const [activeView, setActiveView] = useState<"appointments" | "slots">("appointments");
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 60, friction: 8, useNativeDriver: true }),
    ]).start();
  }, []);

  const totalAppts = appointments.length;
  const availableSlots = timeSlots.filter((s) => s.available).length;

  return (
    <View style={styles2.root}>
      <StatusBar barStyle="light-content" backgroundColor="#1a7a68" />

      {/* Header */}
      <Animated.View style={[styles2.header, { opacity: fadeAnim }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles2.backBtn}>
          <Text style={styles2.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles2.headerTitle}>📅 My Schedule</Text>
        <View style={styles2.headerRight} />
      </Animated.View>

      {/* Summary */}
      <Animated.View style={[styles2.summaryRow, { opacity: fadeAnim }]}>
        <View style={[styles2.summaryCard, { backgroundColor: "#e8f8f4" }]}>
          <Text style={[styles2.summaryNum, { color: "#1a7a68" }]}>{totalAppts}</Text>
          <Text style={styles2.summaryLabel}>Today's Appointments</Text>
        </View>
        <View style={[styles2.summaryCard, { backgroundColor: "#e8f5e9" }]}>
          <Text style={[styles2.summaryNum, { color: "#4CAF50" }]}>{availableSlots}</Text>
          <Text style={styles2.summaryLabel}>Free Slots</Text>
        </View>
      </Animated.View>

      {/* Day Selector */}
      <Animated.View style={{ opacity: fadeAnim }}>
        <ScrollView
          horizontal showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles2.daysRow}
        >
          {days.map((day, i) => (
            <TouchableOpacity
              key={i}
              style={[styles2.dayCard, selectedDay === i && styles2.dayCardActive]}
              onPress={() => setSelectedDay(i)}
            >
              <Text style={[styles2.dayName, selectedDay === i && styles2.dayNameActive]}>{day}</Text>
              <Text style={[styles2.dayDate, selectedDay === i && styles2.dayDateActive]}>{dates[i]}</Text>
              {i === 2 && <View style={styles2.todayDot} />}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Animated.View>

      {/* View Toggle */}
      <Animated.View style={[styles2.viewToggle, { opacity: fadeAnim }]}>
        <TouchableOpacity
          style={[styles2.toggleBtn, activeView === "appointments" && styles2.toggleBtnActive]}
          onPress={() => setActiveView("appointments")}
        >
          <Text style={[styles2.toggleBtnText, activeView === "appointments" && styles2.toggleBtnTextActive]}>
            📋 Appointments
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles2.toggleBtn, activeView === "slots" && styles2.toggleBtnActive]}
          onPress={() => setActiveView("slots")}
        >
          <Text style={[styles2.toggleBtnText, activeView === "slots" && styles2.toggleBtnTextActive]}>
            🕐 Time Slots
          </Text>
        </TouchableOpacity>
      </Animated.View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles2.scroll}>

        {/* Appointments View */}
        {activeView === "appointments" && (
          <Animated.View style={{ opacity: fadeAnim }}>
            {appointments.map((appt) => (
              <Animated.View key={appt.id} style={{ transform: [{ translateY: slideAnim }] }}>
                <TouchableOpacity
                  style={styles2.apptCard}
                  onPress={() => router.push("/(doctor)/patientDetail" as any)}
                  activeOpacity={0.85}
                >
                  <View style={styles2.timeCol}>
                    <Text style={styles2.apptTime}>{appt.time}</Text>
                    <Text style={styles2.apptDuration}>{appt.duration}</Text>
                  </View>
                  <View style={[styles2.apptBar, { backgroundColor: severityColors[appt.severity] }]} />
                  <View style={styles2.apptInfo}>
                    <Text style={styles2.apptPatient}>{appt.patient}</Text>
                    <Text style={styles2.apptCondition}>{appt.condition}</Text>
                    <View style={styles2.apptBottom}>
                      <View style={styles2.typeBadge}>
                        <Text style={styles2.typeText}>
                          {appt.type === "Video" ? "📹" : "🏥"} {appt.type}
                        </Text>
                      </View>
                      <View style={[styles2.sevBadge, { backgroundColor: severityColors[appt.severity] + "20" }]}>
                        <Text style={[styles2.sevText, { color: severityColors[appt.severity] }]}>
                          {appt.severity === "critical" ? "🔴" : appt.severity === "moderate" ? "🟡" : "🟢"} {appt.severity}
                        </Text>
                      </View>
                    </View>
                  </View>
                  <Text style={styles2.apptArrow}>→</Text>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </Animated.View>
        )}

        {/* Time Slots View */}
        {activeView === "slots" && (
          <Animated.View style={{ opacity: fadeAnim }}>
            <Text style={styles2.slotTitle}>Available / Booked Slots</Text>
            <View style={styles2.slotsGrid}>
              {timeSlots.map((slot, i) => (
                <View
                  key={i}
                  style={[
                    styles2.slotChip,
                    slot.available ? styles2.slotAvail : styles2.slotBooked,
                  ]}
                >
                  <Text style={[
                    styles2.slotTime,
                    { color: slot.available ? "#1a7a68" : "#e74c3c" }
                  ]}>
                    {slot.time}
                  </Text>
                  <Text style={[
                    styles2.slotStatus,
                    { color: slot.available ? "#1a7a68" : "#e74c3c" }
                  ]}>
                    {slot.available ? "✓ Free" : "✕ Booked"}
                  </Text>
                </View>
              ))}
            </View>

            {/* Legend */}
            <View style={styles2.legendRow}>
              <View style={styles2.legendItem}>
                <View style={[styles2.legendDot, { backgroundColor: "#e8f8f4" }]} />
                <Text style={styles2.legendText}>Available</Text>
              </View>
              <View style={styles2.legendItem}>
                <View style={[styles2.legendDot, { backgroundColor: "#fdecea" }]} />
                <Text style={styles2.legendText}>Booked</Text>
              </View>
            </View>
          </Animated.View>
        )}

      </ScrollView>
    </View>
  );
}

const styles2 = StyleSheet.create({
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
  headerRight: { width: 36 },
  summaryRow: {
    flexDirection: "row", gap: 10,
    paddingHorizontal: 14, paddingVertical: 14,
    backgroundColor: "#1a7a68",
  },
  summaryCard: {
    flex: 1, borderRadius: 14, padding: 12, alignItems: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 3,
  },
  summaryNum: { fontSize: 24, fontWeight: "800" },
  summaryLabel: { fontSize: 10, color: "#666", marginTop: 3, fontWeight: "600", textAlign: "center" },
  daysRow: { paddingHorizontal: 14, paddingVertical: 12, gap: 8 },
  dayCard: {
    width: 52, alignItems: "center", paddingVertical: 10,
    borderRadius: 14, backgroundColor: "#fff",
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  dayCardActive: { backgroundColor: "#1a7a68" },
  dayName: { fontSize: 11, color: "#888", fontWeight: "600" },
  dayNameActive: { color: "rgba(255,255,255,0.8)" },
  dayDate: { fontSize: 16, color: "#222", fontWeight: "800", marginTop: 4 },
  dayDateActive: { color: "#fff" },
  todayDot: {
    width: 5, height: 5, borderRadius: 3,
    backgroundColor: "#f4a261", marginTop: 4,
  },
  viewToggle: {
    flexDirection: "row",
    marginHorizontal: 14, marginBottom: 12,
    backgroundColor: "#e8e0d8", borderRadius: 12, padding: 4,
  },
  toggleBtn: { flex: 1, paddingVertical: 8, borderRadius: 10, alignItems: "center" },
  toggleBtnActive: {
    backgroundColor: "#fff",
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1, shadowRadius: 4, elevation: 2,
  },
  toggleBtnText: { fontSize: 12, color: "#888", fontWeight: "600" },
  toggleBtnTextActive: { color: "#1a7a68", fontWeight: "800" },
  scroll: { paddingHorizontal: 14, paddingBottom: 30 },
  apptCard: {
    backgroundColor: "#fff", borderRadius: 16,
    marginBottom: 10, flexDirection: "row",
    alignItems: "center", overflow: "hidden",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 8, elevation: 3,
  },
  timeCol: {
    width: 70, padding: 14, alignItems: "center",
    borderRightWidth: 1, borderRightColor: "#f0f0f0",
  },
  apptTime: { fontSize: 12, fontWeight: "800", color: "#1a7a68", textAlign: "center" },
  apptDuration: { fontSize: 10, color: "#aaa", marginTop: 3 },
  apptBar: { width: 4, alignSelf: "stretch" },
  apptInfo: { flex: 1, padding: 12 },
  apptPatient: { fontSize: 14, fontWeight: "800", color: "#111" },
  apptCondition: { fontSize: 12, color: "#555", marginTop: 2 },
  apptBottom: { flexDirection: "row", gap: 8, marginTop: 8 },
  typeBadge: {
    backgroundColor: "#f0f0f0", paddingHorizontal: 8,
    paddingVertical: 3, borderRadius: 8,
  },
  typeText: { fontSize: 10, color: "#555", fontWeight: "600" },
  sevBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  sevText: { fontSize: 10, fontWeight: "700" },
  apptArrow: { fontSize: 18, color: "#ccc", paddingRight: 12 },
  slotTitle: { fontSize: 15, fontWeight: "700", color: "#222", marginBottom: 14 },
  slotsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 20 },
  slotChip: {
    width: "30%", borderRadius: 12, padding: 10,
    alignItems: "center", borderWidth: 1.5,
  },
  slotAvail: { backgroundColor: "#e8f8f4", borderColor: "#1a7a68" },
  slotBooked: { backgroundColor: "#fdecea", borderColor: "#e74c3c" },
  slotTime: { fontSize: 12, fontWeight: "700" },
  slotStatus: { fontSize: 10, fontWeight: "600", marginTop: 3 },
  legendRow: { flexDirection: "row", gap: 20, justifyContent: "center" },
  legendItem: { flexDirection: "row", alignItems: "center", gap: 8 },
  legendDot: { width: 16, height: 16, borderRadius: 4 },
  legendText: { fontSize: 12, color: "#666", fontWeight: "600" },
});
