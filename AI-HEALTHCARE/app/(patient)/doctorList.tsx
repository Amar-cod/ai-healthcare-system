// ========================================
// FILE: app/(patient)/DoctorScreen.tsx
// ========================================

import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
    Animated,
    Dimensions,
    Platform,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const { width } = Dimensions.get("window");

const specializations = ["All", "General", "Cardiology", "Pediatrics", "Orthopedic", "Gynecology"];

const doctors = [
  {
    id: 1,
    name: "Dr. Sunita Devi",
    spec: "General",
    degree: "MBBS, MD",
    exp: "8 years",
    dist: "0.8 km",
    rating: 4.8,
    reviews: 124,
    emoji: "👩‍⚕️",
    available: true,
    fee: "₹200",
    lang: "Hindi, English",
  },
  {
    id: 2,
    name: "Dr. Ramesh Kumar",
    spec: "General",
    degree: "MBBS",
    exp: "5 years",
    dist: "1.2 km",
    rating: 4.5,
    reviews: 89,
    emoji: "👨‍⚕️",
    available: true,
    fee: "₹150",
    lang: "Hindi, Chhattisgarhi",
  },
  {
    id: 3,
    name: "Dr. Priya Singh",
    spec: "Gynecology",
    degree: "MBBS, MS",
    exp: "10 years",
    dist: "2.1 km",
    rating: 4.9,
    reviews: 210,
    emoji: "👩‍⚕️",
    available: false,
    fee: "₹300",
    lang: "Hindi, English",
  },
  {
    id: 4,
    name: "Dr. Anil Verma",
    spec: "Cardiology",
    degree: "MBBS, DM",
    exp: "15 years",
    dist: "3.5 km",
    rating: 4.7,
    reviews: 178,
    emoji: "👨‍⚕️",
    available: true,
    fee: "₹500",
    lang: "Hindi, English",
  },
  {
    id: 5,
    name: "Dr. Meena Patel",
    spec: "Pediatrics",
    degree: "MBBS, DCH",
    exp: "7 years",
    dist: "1.8 km",
    rating: 4.6,
    reviews: 95,
    emoji: "👩‍⚕️",
    available: true,
    fee: "₹250",
    lang: "Hindi, Gujarati",
  },
  {
    id: 6,
    name: "Dr. Suresh Yadav",
    spec: "Orthopedic",
    degree: "MBBS, MS",
    exp: "12 years",
    dist: "4.0 km",
    rating: 4.4,
    reviews: 143,
    emoji: "👨‍⚕️",
    available: false,
    fee: "₹400",
    lang: "Hindi",
  },
];

export default function DoctorScreen() {
  const [search, setSearch] = useState("");
  const [selectedSpec, setSelectedSpec] = useState("All");
  const [showAvailable, setShowAvailable] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 60, friction: 8, useNativeDriver: true }),
    ]).start();
  }, []);

  const filtered = doctors.filter((d) => {
    const matchSearch =
      d.name.toLowerCase().replace(/\s+/g, "").includes(search.toLowerCase().replace(/\s+/g, "")) ||
      d.spec.toLowerCase().includes(search.toLowerCase()) ||
      d.degree.toLowerCase().includes(search.toLowerCase());
    const matchSpec = selectedSpec === "All" || d.spec === selectedSpec;
    const matchAvail = showAvailable ? d.available : true;
    return matchSearch && matchSpec && matchAvail;
  });

  const renderStars = (rating: number) => {
    return "⭐".repeat(Math.floor(rating));
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#2baa8e" />

      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>👨‍⚕️ Nearby Doctors</Text>
          <Text style={styles.headerSub}>{filtered.length} doctors found</Text>
        </View>
        <View style={styles.headerRight} />
      </Animated.View>

      {/* Search */}
      <Animated.View style={[styles.searchWrap, { opacity: fadeAnim }]}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Doctor ka naam search karein..."
          placeholderTextColor="#b0b0b0"
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch("")}>
            <Text style={styles.clearBtn}>✕</Text>
          </TouchableOpacity>
        )}
      </Animated.View>

      {/* Filters */}
      <Animated.View style={{ opacity: fadeAnim }}>
        {/* Specialization filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.specRow}
        >
          {specializations.map((spec, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.specChip, selectedSpec === spec && styles.specChipActive]}
              onPress={() => setSelectedSpec(spec)}
            >
              <Text style={[styles.specText, selectedSpec === spec && styles.specTextActive]}>
                {spec}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Available only toggle */}
        <TouchableOpacity
          style={styles.availToggle}
          onPress={() => setShowAvailable(!showAvailable)}
        >
          <View style={[styles.toggle, showAvailable && styles.toggleActive]}>
            <View style={[styles.toggleDot, showAvailable && styles.toggleDotActive]} />
          </View>
          <Text style={styles.availText}>Available Only</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Doctor List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {filtered.length === 0 ? (
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={styles.emptyText}>Koi doctor nahi mila</Text>
            <Text style={styles.emptySub}>Search ya filter change karein</Text>
          </View>
        ) : (
          filtered.map((doc, i) => (
            <Animated.View
              key={doc.id}
              style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
            >
              <View style={styles.doctorCard}>
                {/* Top row */}
                <View style={styles.cardTop}>
                  <View style={styles.avatarWrap}>
                    <Text style={styles.avatarEmoji}>{doc.emoji}</Text>
                  </View>
                  <View style={styles.docInfo}>
                    <Text style={styles.docName}>{doc.name}</Text>
                    <Text style={styles.docDegree}>{doc.degree}</Text>
                    <Text style={styles.docSpec}>{doc.spec} · {doc.exp} exp</Text>
                    <View style={styles.ratingRow}>
                      <Text style={styles.stars}>{renderStars(doc.rating)}</Text>
                      <Text style={styles.ratingText}>{doc.rating} ({doc.reviews})</Text>
                    </View>
                  </View>
                  <View style={[styles.availBadge, !doc.available && styles.unavailBadge]}>
                    <Text style={[styles.availBadgeText, !doc.available && styles.unavailBadgeText]}>
                      {doc.available ? "Available" : "Busy"}
                    </Text>
                  </View>
                </View>

                {/* Details row */}
                <View style={styles.detailsRow}>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailIcon}>📍</Text>
                    <Text style={styles.detailText}>{doc.dist}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailIcon}>💰</Text>
                    <Text style={styles.detailText}>{doc.fee}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailIcon}>🗣️</Text>
                    <Text style={styles.detailText}>{doc.lang}</Text>
                  </View>
                </View>

                {/* Action buttons */}
                <View style={styles.actionRow}>
                  <TouchableOpacity
                    style={[styles.consultBtn, !doc.available && styles.consultBtnDisabled]}
                    disabled={!doc.available}
                    activeOpacity={0.85}
                  >
                    <Text style={styles.consultBtnText}>
                      {doc.available ? "📞 Consult Now" : "⏰ Not Available"}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.appointBtn} activeOpacity={0.85}>
                    <Text style={styles.appointBtnText}>📅 Appointment</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Animated.View>
          ))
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

  // ── Search ──
  searchWrap: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#fff", margin: 14, borderRadius: 14,
    paddingHorizontal: 14, paddingVertical: 10,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  searchIcon: { fontSize: 18, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, color: "#333" },
  clearBtn: { fontSize: 16, color: "#aaa", paddingHorizontal: 4 },

  // ── Filters ──
  specRow: { paddingHorizontal: 14, paddingBottom: 10, gap: 8 },
  specChip: {
    paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: 20, backgroundColor: "#fff",
    borderWidth: 1.5, borderColor: "#e0e0e0",
  },
  specChipActive: { backgroundColor: "#2baa8e", borderColor: "#2baa8e" },
  specText: { fontSize: 12, color: "#666", fontWeight: "600" },
  specTextActive: { color: "#fff" },

  availToggle: {
    flexDirection: "row", alignItems: "center",
    paddingHorizontal: 16, marginBottom: 10, gap: 10,
  },
  toggle: {
    width: 40, height: 22, borderRadius: 11,
    backgroundColor: "#ddd", justifyContent: "center", padding: 2,
  },
  toggleActive: { backgroundColor: "#2baa8e" },
  toggleDot: {
    width: 18, height: 18, borderRadius: 9,
    backgroundColor: "#fff",
  },
  toggleDotActive: { alignSelf: "flex-end" },
  availText: { fontSize: 13, color: "#555", fontWeight: "600" },

  // ── List ──
  list: { paddingHorizontal: 14, paddingBottom: 30 },

  // ── Doctor Card ──
  doctorCard: {
    backgroundColor: "#fff", borderRadius: 18,
    padding: 16, marginBottom: 14,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 10, elevation: 4,
  },
  cardTop: { flexDirection: "row", marginBottom: 12 },
  avatarWrap: {
    width: 60, height: 60, borderRadius: 16,
    backgroundColor: "#e8f8f4",
    alignItems: "center", justifyContent: "center",
    marginRight: 12,
  },
  avatarEmoji: { fontSize: 36 },
  docInfo: { flex: 1 },
  docName: { fontSize: 15, fontWeight: "800", color: "#111" },
  docDegree: { fontSize: 11, color: "#888", marginTop: 2 },
  docSpec: { fontSize: 12, color: "#2baa8e", fontWeight: "600", marginTop: 3 },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 4 },
  stars: { fontSize: 10 },
  ratingText: { fontSize: 11, color: "#888" },
  availBadge: {
    backgroundColor: "#e8f8f4", paddingHorizontal: 10,
    paddingVertical: 5, borderRadius: 20, alignSelf: "flex-start",
  },
  unavailBadge: { backgroundColor: "#ffeee8" },
  availBadgeText: { fontSize: 11, color: "#2baa8e", fontWeight: "700" },
  unavailBadgeText: { color: "#f4a261" },

  // Details
  detailsRow: {
    flexDirection: "row", gap: 16,
    paddingVertical: 10,
    borderTopWidth: 1, borderBottomWidth: 1,
    borderColor: "#f0f0f0", marginBottom: 12,
  },
  detailItem: { flexDirection: "row", alignItems: "center", gap: 4 },
  detailIcon: { fontSize: 13 },
  detailText: { fontSize: 11, color: "#666", fontWeight: "500" },

  // Actions
  actionRow: { flexDirection: "row", gap: 10 },
  consultBtn: {
    flex: 1, backgroundColor: "#2baa8e",
    paddingVertical: 12, borderRadius: 12,
    alignItems: "center",
    shadowColor: "#2baa8e", shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 8, elevation: 4,
  },
  consultBtnDisabled: {
    backgroundColor: "#e0e0e0",
    shadowOpacity: 0, elevation: 0,
  },
  consultBtnText: { color: "#fff", fontSize: 13, fontWeight: "700" },
  appointBtn: {
    flex: 1, backgroundColor: "#fff",
    paddingVertical: 12, borderRadius: 12,
    alignItems: "center",
    borderWidth: 1.5, borderColor: "#2baa8e",
  },
  appointBtnText: { color: "#2baa8e", fontSize: 13, fontWeight: "700" },

  // Empty
  emptyWrap: { alignItems: "center", paddingTop: 60 },
  emptyEmoji: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 16, fontWeight: "700", color: "#333" },
  emptySub: { fontSize: 13, color: "#888", marginTop: 4 },
});
