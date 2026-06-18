// ========================================
// FILE: app/(patient)/bookTest.tsx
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

const testCategories = [
  {
    id: 1,
    name: "Blood Test",
    emoji: "🩸",
    desc: "CBC, Sugar, Cholesterol, etc.",
    color: "#ff6b6b",
    bgColor: "#fff5f5",
    tests: [
      { name: "Complete Blood Count (CBC)", price: "₹200", time: "24 hrs" },
      { name: "Blood Sugar (Fasting)", price: "₹80", time: "4 hrs" },
      { name: "HbA1c", price: "₹350", time: "24 hrs" },
      { name: "Cholesterol Panel", price: "₹450", time: "24 hrs" },
      { name: "Thyroid (TSH)", price: "₹300", time: "24 hrs" },
    ],
  },
  {
    id: 2,
    name: "Urine Test",
    emoji: "🧪",
    desc: "Routine, Culture, etc.",
    color: "#f4a261",
    bgColor: "#fff8f0",
    tests: [
      { name: "Urine Routine & Microscopy", price: "₹100", time: "4 hrs" },
      { name: "Urine Culture", price: "₹400", time: "48 hrs" },
      { name: "Urine Pregnancy Test", price: "₹50", time: "1 hr" },
    ],
  },
  {
    id: 3,
    name: "X-Ray",
    emoji: "🫁",
    desc: "Chest, Spine, Limbs, etc.",
    color: "#4a90d9",
    bgColor: "#f0f7ff",
    tests: [
      { name: "Chest X-Ray", price: "₹300", time: "2 hrs" },
      { name: "Spine X-Ray", price: "₹400", time: "2 hrs" },
      { name: "Hand/Foot X-Ray", price: "₹250", time: "2 hrs" },
    ],
  },
  {
    id: 4,
    name: "BP & Heart",
    emoji: "❤️",
    desc: "BP Check, ECG, etc.",
    color: "#e74c3c",
    bgColor: "#fff0f0",
    tests: [
      { name: "Blood Pressure Check", price: "₹50", time: "Instant" },
      { name: "ECG", price: "₹200", time: "1 hr" },
      { name: "Echo Cardiogram", price: "₹800", time: "2 hrs" },
    ],
  },
  {
    id: 5,
    name: "Sugar Test",
    emoji: "📊",
    desc: "Fasting, PP, Random, etc.",
    color: "#9b59b6",
    bgColor: "#f9f0ff",
    tests: [
      { name: "Fasting Blood Sugar", price: "₹80", time: "4 hrs" },
      { name: "Post Prandial Sugar", price: "₹80", time: "4 hrs" },
      { name: "Random Blood Sugar", price: "₹60", time: "2 hrs" },
      { name: "Glucose Tolerance Test", price: "₹200", time: "6 hrs" },
    ],
  },
  {
    id: 6,
    name: "Other Tests",
    emoji: "🔬",
    desc: "Stool, Sputum, Biopsy, etc.",
    color: "#2baa8e",
    bgColor: "#f0faf7",
    tests: [
      { name: "Stool Routine", price: "₹100", time: "4 hrs" },
      { name: "Sputum Test", price: "₹150", time: "24 hrs" },
      { name: "Malaria Test", price: "₹120", time: "2 hrs" },
      { name: "Dengue Test", price: "₹500", time: "6 hrs" },
    ],
  },
];

const collectionTypes = [
  { id: "home", emoji: "🏠", label: "Home Collection", desc: "Sample lene ghar aayenge" },
  { id: "lab", emoji: "🏥", label: "Visit Lab", desc: "Lab mein aake test karwao" },
];

const timeSlots = [
  "7:00 AM", "8:00 AM", "9:00 AM", "10:00 AM",
  "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM",
  "4:00 PM", "5:00 PM",
];

const dates = [
  { label: "Aaj", value: "Today" },
  { label: "Kal", value: "Tomorrow" },
  { label: "23 Mar", value: "23 Mar" },
  { label: "24 Mar", value: "24 Mar" },
  { label: "25 Mar", value: "25 Mar" },
];

export default function BookTestScreen() {
  const [step, setStep] = useState(1); // 1: Select Test, 2: Select Details, 3: Confirm
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [selectedTest, setSelectedTest] = useState<any>(null);
  const [collectionType, setCollectionType] = useState("home");
  const [selectedDate, setSelectedDate] = useState("Tomorrow");
  const [selectedTime, setSelectedTime] = useState("10:00 AM");
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 60, friction: 8, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleCategorySelect = (cat: any) => {
    setSelectedCategory(cat);
    setSelectedTest(null);
  };

  const handleTestSelect = (test: any) => {
    setSelectedTest(test);
    setStep(2);
  };

  const handleConfirm = () => {
    Alert.alert(
      "✅ Booking Confirmed!",
      `${selectedTest.name}\n${selectedDate} at ${selectedTime}\n${collectionType === "home" ? "Home Collection" : "Lab Visit"}\n\nAapko SMS confirmation bheja jayega!`,
      [
        {
          text: "OK",
          onPress: () => router.push("/(patient)/appointments" as any),
        },
      ]
    );
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#2baa8e" />

      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <TouchableOpacity
          onPress={() => {
            if (step === 1) router.back();
            else setStep(step - 1);
          }}
          style={styles.backBtn}
        >
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>🧪 Book a Test</Text>
          <Text style={styles.headerSub}>
            {step === 1 ? "Test category chunein" : step === 2 ? "Details bharein" : "Confirm karein"}
          </Text>
        </View>
        <View style={styles.headerRight} />
      </Animated.View>

      {/* Step Indicator */}
      <Animated.View style={[styles.stepRow, { opacity: fadeAnim }]}>
        {[1, 2, 3].map((s) => (
          <View key={s} style={styles.stepItem}>
            <View style={[styles.stepCircle, step >= s && styles.stepCircleActive]}>
              <Text style={[styles.stepNum, step >= s && styles.stepNumActive]}>{s}</Text>
            </View>
            <Text style={[styles.stepLabel, step >= s && styles.stepLabelActive]}>
              {s === 1 ? "Test" : s === 2 ? "Details" : "Confirm"}
            </Text>
            {s < 3 && <View style={[styles.stepLine, step > s && styles.stepLineActive]} />}
          </View>
        ))}
      </Animated.View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* STEP 1 — Select Test */}
        {step === 1 && (
          <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
            <Text style={styles.sectionTitle}>Category chunein:</Text>

            {/* Category Grid */}
            <View style={styles.categoryGrid}>
              {testCategories.map((cat) => (
                <TouchableOpacity
                  key={cat.id}
                  style={[
                    styles.categoryCard,
                    { backgroundColor: cat.bgColor },
                    selectedCategory?.id === cat.id && styles.categoryCardSelected,
                    selectedCategory?.id === cat.id && { borderColor: cat.color },
                  ]}
                  onPress={() => handleCategorySelect(cat)}
                  activeOpacity={0.85}
                >
                  <Text style={styles.categoryEmoji}>{cat.emoji}</Text>
                  <Text style={styles.categoryName}>{cat.name}</Text>
                  <Text style={styles.categoryDesc}>{cat.desc}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Tests List */}
            {selectedCategory && (
              <View style={styles.testsWrap}>
                <Text style={styles.sectionTitle}>{selectedCategory.name} — Test chunein:</Text>
                {selectedCategory.tests.map((test: any, i: number) => (
                  <TouchableOpacity
                    key={i}
                    style={styles.testItem}
                    onPress={() => handleTestSelect(test)}
                    activeOpacity={0.85}
                  >
                    <View style={styles.testInfo}>
                      <Text style={styles.testName}>{test.name}</Text>
                      <Text style={styles.testTime}>⏱️ Report: {test.time}</Text>
                    </View>
                    <View style={styles.testRight}>
                      <Text style={styles.testPrice}>{test.price}</Text>
                      <Text style={styles.testArrow}>→</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </Animated.View>
        )}

        {/* STEP 2 — Details */}
        {step === 2 && selectedTest && (
          <Animated.View style={{ opacity: fadeAnim }}>
            {/* Selected Test Summary */}
            <View style={styles.selectedTestCard}>
              <Text style={styles.selectedTestEmoji}>{selectedCategory.emoji}</Text>
              <View>
                <Text style={styles.selectedTestName}>{selectedTest.name}</Text>
                <Text style={styles.selectedTestPrice}>{selectedTest.price} · Report in {selectedTest.time}</Text>
              </View>
            </View>

            {/* Collection Type */}
            <Text style={styles.sectionTitle}>Collection Type:</Text>
            <View style={styles.collectionRow}>
              {collectionTypes.map((type) => (
                <TouchableOpacity
                  key={type.id}
                  style={[
                    styles.collectionCard,
                    collectionType === type.id && styles.collectionCardActive,
                  ]}
                  onPress={() => setCollectionType(type.id)}
                  activeOpacity={0.85}
                >
                  <Text style={styles.collectionEmoji}>{type.emoji}</Text>
                  <Text style={[styles.collectionLabel, collectionType === type.id && styles.collectionLabelActive]}>
                    {type.label}
                  </Text>
                  <Text style={styles.collectionDesc}>{type.desc}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Date Selection */}
            <Text style={styles.sectionTitle}>Date chunein:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dateRow}>
              {dates.map((date) => (
                <TouchableOpacity
                  key={date.value}
                  style={[styles.dateChip, selectedDate === date.value && styles.dateChipActive]}
                  onPress={() => setSelectedDate(date.value)}
                >
                  <Text style={[styles.dateText, selectedDate === date.value && styles.dateTextActive]}>
                    {date.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Time Selection */}
            <Text style={styles.sectionTitle}>Time chunein:</Text>
            <View style={styles.timeGrid}>
              {timeSlots.map((time) => (
                <TouchableOpacity
                  key={time}
                  style={[styles.timeChip, selectedTime === time && styles.timeChipActive]}
                  onPress={() => setSelectedTime(time)}
                >
                  <Text style={[styles.timeText, selectedTime === time && styles.timeTextActive]}>
                    {time}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              style={styles.nextBtn}
              onPress={() => setStep(3)}
              activeOpacity={0.85}
            >
              <Text style={styles.nextBtnText}>Next → Confirm</Text>
            </TouchableOpacity>
          </Animated.View>
        )}

        {/* STEP 3 — Confirm */}
        {step === 3 && (
          <Animated.View style={{ opacity: fadeAnim }}>
            <Text style={styles.sectionTitle}>Booking Summary:</Text>

            <View style={styles.summaryCard}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryIcon}>🧪</Text>
                <Text style={styles.summaryLabel}>Test</Text>
                <Text style={styles.summaryValue}>{selectedTest?.name}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryIcon}>📅</Text>
                <Text style={styles.summaryLabel}>Date</Text>
                <Text style={styles.summaryValue}>{selectedDate}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryIcon}>🕐</Text>
                <Text style={styles.summaryLabel}>Time</Text>
                <Text style={styles.summaryValue}>{selectedTime}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryIcon}>{collectionType === "home" ? "🏠" : "🏥"}</Text>
                <Text style={styles.summaryLabel}>Type</Text>
                <Text style={styles.summaryValue}>
                  {collectionType === "home" ? "Home Collection" : "Lab Visit"}
                </Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryIcon}>💰</Text>
                <Text style={styles.summaryLabel}>Fee</Text>
                <Text style={[styles.summaryValue, { color: "#2baa8e", fontWeight: "800" }]}>
                  {selectedTest?.price}
                </Text>
              </View>
            </View>

            <View style={styles.noteCard}>
              <Text style={styles.noteText}>
                📌 Note: Home collection ke liye trained health worker aayega. Fasting required test ke liye khana mat khao.
              </Text>
            </View>

            <TouchableOpacity
              style={styles.confirmBtn}
              onPress={handleConfirm}
              activeOpacity={0.85}
            >
              <Text style={styles.confirmBtnText}>✅ Confirm Booking</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.editBtn}
              onPress={() => setStep(2)}
              activeOpacity={0.85}
            >
              <Text style={styles.editBtnText}>✏️ Edit Details</Text>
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

  // ── Steps ──
  stepRow: {
    flexDirection: "row", alignItems: "center",
    justifyContent: "center", padding: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1, borderBottomColor: "#f0f0f0",
  },
  stepItem: { flexDirection: "row", alignItems: "center" },
  stepCircle: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: "#e0e0e0",
    alignItems: "center", justifyContent: "center",
  },
  stepCircleActive: { backgroundColor: "#2baa8e" },
  stepNum: { fontSize: 12, fontWeight: "800", color: "#aaa" },
  stepNumActive: { color: "#fff" },
  stepLabel: { fontSize: 10, color: "#aaa", marginLeft: 6, fontWeight: "600" },
  stepLabelActive: { color: "#2baa8e" },
  stepLine: { width: 30, height: 2, backgroundColor: "#e0e0e0", marginHorizontal: 6 },
  stepLineActive: { backgroundColor: "#2baa8e" },

  // ── Scroll ──
  scroll: { padding: 16, paddingBottom: 40 },
  sectionTitle: { fontSize: 15, fontWeight: "700", color: "#222", marginBottom: 12, marginTop: 8 },

  // ── Category Grid ──
  categoryGrid: {
    flexDirection: "row", flexWrap: "wrap",
    gap: 10, marginBottom: 20,
  },
  categoryCard: {
    width: "47%", borderRadius: 16, padding: 14,
    borderWidth: 2, borderColor: "transparent",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
  },
  categoryCardSelected: { borderWidth: 2 },
  categoryEmoji: { fontSize: 32, marginBottom: 8 },
  categoryName: { fontSize: 13, fontWeight: "800", color: "#222" },
  categoryDesc: { fontSize: 10, color: "#888", marginTop: 3 },

  // ── Tests List ──
  testsWrap: { marginBottom: 20 },
  testItem: {
    backgroundColor: "#fff", borderRadius: 14,
    padding: 14, marginBottom: 10,
    flexDirection: "row", alignItems: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
  },
  testInfo: { flex: 1 },
  testName: { fontSize: 13, fontWeight: "700", color: "#222" },
  testTime: { fontSize: 11, color: "#888", marginTop: 3 },
  testRight: { alignItems: "flex-end", gap: 4 },
  testPrice: { fontSize: 14, fontWeight: "800", color: "#2baa8e" },
  testArrow: { fontSize: 16, color: "#2baa8e" },

  // ── Selected Test ──
  selectedTestCard: {
    backgroundColor: "#e8f8f4", borderRadius: 14,
    padding: 14, flexDirection: "row",
    alignItems: "center", gap: 12, marginBottom: 20,
    borderWidth: 1.5, borderColor: "#2baa8e",
  },
  selectedTestEmoji: { fontSize: 32 },
  selectedTestName: { fontSize: 14, fontWeight: "800", color: "#111" },
  selectedTestPrice: { fontSize: 12, color: "#2baa8e", marginTop: 3, fontWeight: "600" },

  // ── Collection ──
  collectionRow: { flexDirection: "row", gap: 10, marginBottom: 20 },
  collectionCard: {
    flex: 1, backgroundColor: "#fff", borderRadius: 14,
    padding: 14, alignItems: "center",
    borderWidth: 2, borderColor: "#e0e0e0",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
  },
  collectionCardActive: { borderColor: "#2baa8e", backgroundColor: "#e8f8f4" },
  collectionEmoji: { fontSize: 28, marginBottom: 6 },
  collectionLabel: { fontSize: 13, fontWeight: "700", color: "#333" },
  collectionLabelActive: { color: "#2baa8e" },
  collectionDesc: { fontSize: 10, color: "#888", marginTop: 3, textAlign: "center" },

  // ── Date ──
  dateRow: { marginBottom: 20 },
  dateChip: {
    paddingHorizontal: 18, paddingVertical: 10,
    borderRadius: 12, backgroundColor: "#fff",
    borderWidth: 1.5, borderColor: "#e0e0e0",
    marginRight: 8,
  },
  dateChipActive: { backgroundColor: "#2baa8e", borderColor: "#2baa8e" },
  dateText: { fontSize: 13, fontWeight: "600", color: "#555" },
  dateTextActive: { color: "#fff" },

  // ── Time ──
  timeGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 24 },
  timeChip: {
    paddingHorizontal: 14, paddingVertical: 9,
    borderRadius: 10, backgroundColor: "#fff",
    borderWidth: 1.5, borderColor: "#e0e0e0",
  },
  timeChipActive: { backgroundColor: "#2baa8e", borderColor: "#2baa8e" },
  timeText: { fontSize: 12, fontWeight: "600", color: "#555" },
  timeTextActive: { color: "#fff" },

  // ── Next Button ──
  nextBtn: {
    backgroundColor: "#2baa8e", paddingVertical: 15,
    borderRadius: 14, alignItems: "center",
    shadowColor: "#2baa8e", shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3, shadowRadius: 10, elevation: 5,
  },
  nextBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },

  // ── Summary Card ──
  summaryCard: {
    backgroundColor: "#fff", borderRadius: 18,
    padding: 16, marginBottom: 14,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 10, elevation: 4,
  },
  summaryRow: { flexDirection: "row", alignItems: "center", paddingVertical: 8 },
  summaryIcon: { fontSize: 20, marginRight: 12 },
  summaryLabel: { flex: 1, fontSize: 13, color: "#888", fontWeight: "500" },
  summaryValue: { fontSize: 13, color: "#222", fontWeight: "700" },
  divider: { height: 1, backgroundColor: "#f5f5f5" },

  // ── Note ──
  noteCard: {
    backgroundColor: "#fff8ec", borderRadius: 14,
    padding: 14, marginBottom: 20,
    borderLeftWidth: 4, borderLeftColor: "#f4a261",
  },
  noteText: { fontSize: 12, color: "#666", lineHeight: 18 },

  // ── Confirm ──
  confirmBtn: {
    backgroundColor: "#2baa8e", paddingVertical: 15,
    borderRadius: 14, alignItems: "center",
    shadowColor: "#2baa8e", shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3, shadowRadius: 10, elevation: 5,
    marginBottom: 10,
  },
  confirmBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  editBtn: {
    paddingVertical: 14, borderRadius: 14,
    alignItems: "center", borderWidth: 1.5,
    borderColor: "#2baa8e",
  },
  editBtnText: { color: "#2baa8e", fontSize: 14, fontWeight: "700" },
});
