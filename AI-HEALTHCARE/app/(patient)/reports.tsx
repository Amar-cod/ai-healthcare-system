// ========================================
// FILE: app/(patient)/reports.tsx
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
  Dimensions,
} from "react-native";

const { width } = Dimensions.get("window");

const categories = ["All", "Blood", "Sugar", "BP", "X-Ray", "Others"];

const reports = [
  {
    id: 1,
    name: "Complete Blood Count",
    category: "Blood",
    date: "12 Mar 2026",
    doctor: "Dr. Sunita Devi",
    status: "Normal",
    statusColor: "#2baa8e",
    emoji: "🩸",
    details: [
      { label: "Hemoglobin", value: "13.5 g/dL", normal: true },
      { label: "WBC", value: "7,200 /μL", normal: true },
      { label: "Platelets", value: "2.5 lakh /μL", normal: true },
    ],
  },
  {
    id: 2,
    name: "Blood Sugar (Fasting)",
    category: "Sugar",
    date: "08 Mar 2026",
    doctor: "Dr. Ramesh Kumar",
    status: "High",
    statusColor: "#f4a261",
    emoji: "📊",
    details: [
      { label: "Fasting Sugar", value: "126 mg/dL", normal: false },
      { label: "Normal Range", value: "70-100 mg/dL", normal: true },
    ],
  },
  {
    id: 3,
    name: "Blood Pressure Check",
    category: "BP",
    date: "01 Mar 2026",
    doctor: "Dr. Anil Verma",
    status: "Normal",
    statusColor: "#2baa8e",
    emoji: "❤️",
    details: [
      { label: "Systolic", value: "118 mmHg", normal: true },
      { label: "Diastolic", value: "76 mmHg", normal: true },
    ],
  },
  {
    id: 4,
    name: "Chest X-Ray",
    category: "X-Ray",
    date: "20 Feb 2026",
    doctor: "Dr. Priya Singh",
    status: "Normal",
    statusColor: "#2baa8e",
    emoji: "🫁",
    details: [
      { label: "Lungs", value: "Clear", normal: true },
      { label: "Heart Size", value: "Normal", normal: true },
    ],
  },
  {
    id: 5,
    name: "HbA1c Test",
    category: "Sugar",
    date: "15 Feb 2026",
    doctor: "Dr. Ramesh Kumar",
    status: "High",
    statusColor: "#e74c3c",
    emoji: "🧪",
    details: [
      { label: "HbA1c", value: "7.2%", normal: false },
      { label: "Normal Range", value: "Below 5.7%", normal: true },
    ],
  },
];

export default function ReportsScreen() {
  const [selectedCat, setSelectedCat] = useState("All");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 60, friction: 8, useNativeDriver: true }),
    ]).start();
  }, []);

  const filtered = reports.filter((r) =>
    selectedCat === "All" ? true : r.category === selectedCat
  );

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  // Summary stats
  const totalReports = reports.length;
  const normalCount = reports.filter((r) => r.status === "Normal").length;
  const highCount = reports.filter((r) => r.status === "High").length;

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#2baa8e" />

      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>📋 My Reports</Text>
          <Text style={styles.headerSub}>{totalReports} total reports</Text>
        </View>
        <View style={styles.headerRight} />
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Summary Cards */}
        <Animated.View style={[styles.summaryRow, { opacity: fadeAnim }]}>
          <View style={[styles.summaryCard, { backgroundColor: "#e8f8f4" }]}>
            <Text style={styles.summaryNum}>{totalReports}</Text>
            <Text style={styles.summaryLabel}>Total</Text>
          </View>
          <View style={[styles.summaryCard, { backgroundColor: "#e8f8f4" }]}>
            <Text style={[styles.summaryNum, { color: "#2baa8e" }]}>{normalCount}</Text>
            <Text style={styles.summaryLabel}>Normal ✅</Text>
          </View>
          <View style={[styles.summaryCard, { backgroundColor: "#fff5ee" }]}>
            <Text style={[styles.summaryNum, { color: "#f4a261" }]}>{highCount}</Text>
            <Text style={styles.summaryLabel}>Abnormal ⚠️</Text>
          </View>
        </Animated.View>

        {/* Category Filter */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.catRow}
          >
            {categories.map((cat, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.catChip, selectedCat === cat && styles.catChipActive]}
                onPress={() => setSelectedCat(cat)}
              >
                <Text style={[styles.catText, selectedCat === cat && styles.catTextActive]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Reports List */}
        {filtered.map((report) => (
          <Animated.View
            key={report.id}
            style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
          >
            <TouchableOpacity
              style={styles.reportCard}
              onPress={() => toggleExpand(report.id)}
              activeOpacity={0.85}
            >
              {/* Card Top */}
              <View style={styles.cardTop}>
                <View style={[styles.reportIconWrap, { backgroundColor: report.statusColor + "20" }]}>
                  <Text style={styles.reportEmoji}>{report.emoji}</Text>
                </View>
                <View style={styles.reportInfo}>
                  <Text style={styles.reportName}>{report.name}</Text>
                  <Text style={styles.reportDoctor}>👨‍⚕️ {report.doctor}</Text>
                  <Text style={styles.reportDate}>📅 {report.date}</Text>
                </View>
                <View style={styles.cardRight}>
                  <View style={[styles.statusBadge, { backgroundColor: report.statusColor + "20" }]}>
                    <Text style={[styles.statusText, { color: report.statusColor }]}>
                      {report.status}
                    </Text>
                  </View>
                  <Text style={styles.expandIcon}>
                    {expandedId === report.id ? "▲" : "▼"}
                  </Text>
                </View>
              </View>

              {/* Expanded Details */}
              {expandedId === report.id && (
                <View style={styles.detailsWrap}>
                  <View style={styles.divider} />
                  {report.details.map((detail, i) => (
                    <View key={i} style={styles.detailRow}>
                      <Text style={styles.detailLabel}>{detail.label}</Text>
                      <Text style={[
                        styles.detailValue,
                        { color: detail.normal ? "#2baa8e" : "#e74c3c" }
                      ]}>
                        {detail.value} {detail.normal ? "✓" : "⚠️"}
                      </Text>
                    </View>
                  ))}
                  <TouchableOpacity style={styles.downloadBtn}>
                    <Text style={styles.downloadText}>📥 Download Report</Text>
                  </TouchableOpacity>
                </View>
              )}
            </TouchableOpacity>
          </Animated.View>
        ))}

        {/* Empty state */}
        {filtered.length === 0 && (
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyEmoji}>📋</Text>
            <Text style={styles.emptyText}>Is category mein koi report nahi</Text>
          </View>
        )}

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

  // ── Scroll ──
  scroll: { padding: 14, paddingBottom: 30 },

  // ── Summary ──
  summaryRow: {
    flexDirection: "row", gap: 10, marginBottom: 16,
  },
  summaryCard: {
    flex: 1, borderRadius: 14, padding: 14,
    alignItems: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 3,
  },
  summaryNum: { fontSize: 24, fontWeight: "800", color: "#333" },
  summaryLabel: { fontSize: 11, color: "#666", marginTop: 4, fontWeight: "600" },

  // ── Category ──
  catRow: { paddingBottom: 14, gap: 8 },
  catChip: {
    paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: 20, backgroundColor: "#fff",
    borderWidth: 1.5, borderColor: "#e0e0e0",
  },
  catChipActive: { backgroundColor: "#2baa8e", borderColor: "#2baa8e" },
  catText: { fontSize: 12, color: "#666", fontWeight: "600" },
  catTextActive: { color: "#fff" },

  // ── Report Card ──
  reportCard: {
    backgroundColor: "#fff", borderRadius: 18,
    padding: 16, marginBottom: 12,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 10, elevation: 4,
  },
  cardTop: { flexDirection: "row", alignItems: "center" },
  reportIconWrap: {
    width: 52, height: 52, borderRadius: 14,
    alignItems: "center", justifyContent: "center",
    marginRight: 12,
  },
  reportEmoji: { fontSize: 28 },
  reportInfo: { flex: 1 },
  reportName: { fontSize: 14, fontWeight: "800", color: "#111" },
  reportDoctor: { fontSize: 11, color: "#888", marginTop: 3 },
  reportDate: { fontSize: 11, color: "#888", marginTop: 2 },
  cardRight: { alignItems: "center", gap: 8 },
  statusBadge: {
    paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20,
  },
  statusText: { fontSize: 11, fontWeight: "700" },
  expandIcon: { fontSize: 12, color: "#aaa" },

  // ── Expanded ──
  detailsWrap: { marginTop: 12 },
  divider: { height: 1, backgroundColor: "#f0f0f0", marginBottom: 12 },
  detailRow: {
    flexDirection: "row", justifyContent: "space-between",
    alignItems: "center", marginBottom: 8,
  },
  detailLabel: { fontSize: 13, color: "#555", fontWeight: "500" },
  detailValue: { fontSize: 13, fontWeight: "700" },
  downloadBtn: {
    marginTop: 10, backgroundColor: "#f0faf7",
    borderRadius: 10, padding: 12,
    alignItems: "center",
    borderWidth: 1.5, borderColor: "#2baa8e",
  },
  downloadText: { color: "#2baa8e", fontSize: 13, fontWeight: "700" },

  // ── Empty ──
  emptyWrap: { alignItems: "center", paddingTop: 60 },
  emptyEmoji: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 15, color: "#888", fontWeight: "600" },
});
