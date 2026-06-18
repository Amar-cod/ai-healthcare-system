// ========================================
// FILE: app/(doctor)/prescription.tsx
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
  TextInput,
  Alert,
} from "react-native";

const commonMedicines = [
  "Paracetamol 500mg",
  "Amoxicillin 250mg",
  "Metformin 500mg",
  "Amlodipine 5mg",
  "Azithromycin 500mg",
  "Pantoprazole 40mg",
  "Cetirizine 10mg",
  "Aspirin 75mg",
  "Ibuprofen 400mg",
  "Vitamin D3 60K",
];

const doseOptions = ["1-0-0", "0-1-0", "0-0-1", "1-0-1", "1-1-0", "0-1-1", "1-1-1"];
const durationOptions = ["3 days", "5 days", "7 days", "10 days", "15 days", "30 days", "3 months"];

type Medicine = {
  id: number;
  name: string;
  dose: string;
  duration: string;
  instructions: string;
};

export default function PrescriptionScreen() {
  const [medicines, setMedicines] = useState<Medicine[]>([
    { id: 1, name: "", dose: "1-0-1", duration: "7 days", instructions: "After food" },
  ]);
  const [diagnosis, setDiagnosis] = useState("");
  const [advice, setAdvice] = useState("");
  const [followUp, setFollowUp] = useState("1 week");
  const [showMedSuggestions, setShowMedSuggestions] = useState<number | null>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, []);

  const addMedicine = () => {
    setMedicines([
      ...medicines,
      { id: Date.now(), name: "", dose: "1-0-1", duration: "7 days", instructions: "After food" },
    ]);
  };

  const removeMedicine = (id: number) => {
    if (medicines.length === 1) {
      Alert.alert("Error", "Kam se kam ek medicine honi chahiye!");
      return;
    }
    setMedicines(medicines.filter((m) => m.id !== id));
  };

  const updateMedicine = (id: number, field: keyof Medicine, value: string) => {
    setMedicines(medicines.map((m) => (m.id === id ? { ...m, [field]: value } : m)));
  };

  const handleSave = () => {
    if (!diagnosis) {
      Alert.alert("Error", "Diagnosis likhna zaroori hai!");
      return;
    }
    const emptyMed = medicines.find((m) => !m.name);
    if (emptyMed) {
      Alert.alert("Error", "Sabhi medicines ka naam bharein!");
      return;
    }
    Alert.alert(
      "✅ Prescription Saved!",
      "Prescription patient ke paas bhej di gayi hai. Patient ko SMS notification milega.",
      [{ text: "OK", onPress: () => router.back() }]
    );
  };

  const followUpOptions = ["3 days", "1 week", "2 weeks", "1 month", "3 months", "As needed"];

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#1a7a68" />

      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>📋 Write Prescription</Text>
        <TouchableOpacity style={styles.saveHeaderBtn} onPress={handleSave}>
          <Text style={styles.saveHeaderText}>Save</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Patient Info Banner */}
      <Animated.View style={[styles.patientBanner, { opacity: fadeAnim }]}>
        <Text style={styles.bannerEmoji}>👨</Text>
        <View>
          <Text style={styles.bannerName}>Ramesh Yadav</Text>
          <Text style={styles.bannerMeta}>55 yrs • Male • O+ • Diabetes + BP</Text>
        </View>
        <Text style={styles.bannerDate}>
          {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
        </Text>
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >

        {/* Diagnosis */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <Text style={styles.sectionTitle}>🏥 Diagnosis *</Text>
          <TextInput
            style={styles.diagnosisInput}
            placeholder="e.g. Type 2 Diabetes with Hypertension..."
            placeholderTextColor="#b0b0b0"
            value={diagnosis}
            onChangeText={setDiagnosis}
            multiline
            numberOfLines={3}
          />
        </Animated.View>

        {/* Medicines */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>💊 Medicines</Text>
            <TouchableOpacity style={styles.addMedBtn} onPress={addMedicine}>
              <Text style={styles.addMedText}>+ Add</Text>
            </TouchableOpacity>
          </View>

          {medicines.map((med, index) => (
            <View key={med.id} style={styles.medCard}>
              {/* Medicine Number & Remove */}
              <View style={styles.medHeader}>
                <View style={styles.medNumBadge}>
                  <Text style={styles.medNumText}>#{index + 1}</Text>
                </View>
                <TouchableOpacity
                  onPress={() => removeMedicine(med.id)}
                  style={styles.removeBtn}
                >
                  <Text style={styles.removeBtnText}>✕ Remove</Text>
                </TouchableOpacity>
              </View>

              {/* Medicine Name */}
              <Text style={styles.fieldLabel}>Medicine Name *</Text>
              <TextInput
                style={styles.fieldInput}
                placeholder="Medicine name likhein..."
                placeholderTextColor="#b0b0b0"
                value={med.name}
                onChangeText={(val) => {
                  updateMedicine(med.id, "name", val);
                  setShowMedSuggestions(val.length > 1 ? med.id : null);
                }}
              />

              {/* Suggestions */}
              {showMedSuggestions === med.id && med.name.length > 1 && (
                <View style={styles.suggestions}>
                  {commonMedicines
                    .filter((m) => m.toLowerCase().includes(med.name.toLowerCase()))
                    .slice(0, 4)
                    .map((suggestion, i) => (
                      <TouchableOpacity
                        key={i}
                        style={styles.suggestionItem}
                        onPress={() => {
                          updateMedicine(med.id, "name", suggestion);
                          setShowMedSuggestions(null);
                        }}
                      >
                        <Text style={styles.suggestionText}>💊 {suggestion}</Text>
                      </TouchableOpacity>
                    ))}
                </View>
              )}

              {/* Dose */}
              <Text style={styles.fieldLabel}>Dose (Morning-Afternoon-Night)</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.optionRow}>
                {doseOptions.map((dose) => (
                  <TouchableOpacity
                    key={dose}
                    style={[styles.optionChip, med.dose === dose && styles.optionChipActive]}
                    onPress={() => updateMedicine(med.id, "dose", dose)}
                  >
                    <Text style={[styles.optionText, med.dose === dose && styles.optionTextActive]}>
                      {dose}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              {/* Duration */}
              <Text style={styles.fieldLabel}>Duration</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.optionRow}>
                {durationOptions.map((dur) => (
                  <TouchableOpacity
                    key={dur}
                    style={[styles.optionChip, med.duration === dur && styles.optionChipActive]}
                    onPress={() => updateMedicine(med.id, "duration", dur)}
                  >
                    <Text style={[styles.optionText, med.duration === dur && styles.optionTextActive]}>
                      {dur}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              {/* Instructions */}
              <Text style={styles.fieldLabel}>Instructions</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.optionRow}>
                {["After food", "Before food", "With water", "At bedtime", "Empty stomach"].map((inst) => (
                  <TouchableOpacity
                    key={inst}
                    style={[styles.optionChip, med.instructions === inst && styles.optionChipActive]}
                    onPress={() => updateMedicine(med.id, "instructions", inst)}
                  >
                    <Text style={[styles.optionText, med.instructions === inst && styles.optionTextActive]}>
                      {inst}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          ))}
        </Animated.View>

        {/* Advice */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <Text style={styles.sectionTitle}>📝 Doctor Advice</Text>
          <TextInput
            style={styles.diagnosisInput}
            placeholder="e.g. Rest karo, paani zyada piyo, namak kam khao..."
            placeholderTextColor="#b0b0b0"
            value={advice}
            onChangeText={setAdvice}
            multiline
            numberOfLines={3}
          />
        </Animated.View>

        {/* Follow Up */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <Text style={styles.sectionTitle}>📅 Follow Up</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.optionRow}>
            {followUpOptions.map((opt) => (
              <TouchableOpacity
                key={opt}
                style={[styles.optionChip, followUp === opt && styles.optionChipActive]}
                onPress={() => setFollowUp(opt)}
              >
                <Text style={[styles.optionText, followUp === opt && styles.optionTextActive]}>
                  {opt}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave} activeOpacity={0.85}>
          <Text style={styles.saveBtnText}>✅ Save & Send to Patient</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.previewBtn} activeOpacity={0.85}>
          <Text style={styles.previewBtnText}>👁️ Preview Prescription</Text>
        </TouchableOpacity>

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
  headerTitle: { fontSize: 16, color: "#fff", fontWeight: "800" },
  saveHeaderBtn: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20,
  },
  saveHeaderText: { color: "#fff", fontSize: 13, fontWeight: "700" },

  // ── Patient Banner ──
  patientBanner: {
    backgroundColor: "#1a7a68",
    paddingHorizontal: 16, paddingBottom: 16,
    flexDirection: "row", alignItems: "center",
    gap: 12,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
  },
  bannerEmoji: { fontSize: 36 },
  bannerName: { fontSize: 16, color: "#fff", fontWeight: "800" },
  bannerMeta: { fontSize: 11, color: "rgba(255,255,255,0.75)", marginTop: 2 },
  bannerDate: { fontSize: 11, color: "rgba(255,255,255,0.75)", marginLeft: "auto" },

  // ── Scroll ──
  scroll: { padding: 16, paddingBottom: 40 },
  sectionTitle: { fontSize: 15, fontWeight: "700", color: "#222", marginBottom: 10, marginTop: 8 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  addMedBtn: {
    backgroundColor: "#1a7a68", paddingHorizontal: 14,
    paddingVertical: 7, borderRadius: 20,
  },
  addMedText: { color: "#fff", fontSize: 13, fontWeight: "700" },

  // ── Diagnosis ──
  diagnosisInput: {
    backgroundColor: "#fff", borderRadius: 14,
    padding: 14, fontSize: 14, color: "#333",
    borderWidth: 1.5, borderColor: "#e0e0e0",
    minHeight: 80, textAlignVertical: "top",
    marginBottom: 20,
  },

  // ── Medicine Card ──
  medCard: {
    backgroundColor: "#fff", borderRadius: 18,
    padding: 16, marginBottom: 14,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 10, elevation: 4,
  },
  medHeader: {
    flexDirection: "row", justifyContent: "space-between",
    alignItems: "center", marginBottom: 12,
  },
  medNumBadge: {
    backgroundColor: "#e8f8f4", paddingHorizontal: 10,
    paddingVertical: 4, borderRadius: 8,
  },
  medNumText: { color: "#1a7a68", fontSize: 12, fontWeight: "800" },
  removeBtn: {
    backgroundColor: "#fdecea", paddingHorizontal: 10,
    paddingVertical: 4, borderRadius: 8,
  },
  removeBtnText: { color: "#e74c3c", fontSize: 12, fontWeight: "700" },

  // Fields
  fieldLabel: { fontSize: 12, fontWeight: "600", color: "#555", marginBottom: 6 },
  fieldInput: {
    backgroundColor: "#fafafa", borderRadius: 10,
    padding: 12, fontSize: 14, color: "#333",
    borderWidth: 1.5, borderColor: "#e0e0e0",
    marginBottom: 12,
  },

  // Suggestions
  suggestions: {
    backgroundColor: "#fff", borderRadius: 10,
    borderWidth: 1, borderColor: "#e0e0e0",
    marginBottom: 12, overflow: "hidden",
  },
  suggestionItem: {
    padding: 12, borderBottomWidth: 1, borderBottomColor: "#f5f5f5",
  },
  suggestionText: { fontSize: 13, color: "#333" },

  // Options
  optionRow: { marginBottom: 12 },
  optionChip: {
    paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: 20, backgroundColor: "#f5f5f5",
    borderWidth: 1.5, borderColor: "#e0e0e0",
    marginRight: 8,
  },
  optionChipActive: { backgroundColor: "#1a7a68", borderColor: "#1a7a68" },
  optionText: { fontSize: 12, color: "#555", fontWeight: "600" },
  optionTextActive: { color: "#fff" },

  // ── Buttons ──
  saveBtn: {
    backgroundColor: "#1a7a68", paddingVertical: 16,
    borderRadius: 16, alignItems: "center",
    shadowColor: "#1a7a68", shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3, shadowRadius: 10, elevation: 5,
    marginTop: 8, marginBottom: 10,
  },
  saveBtnText: { color: "#fff", fontSize: 16, fontWeight: "800" },
  previewBtn: {
    paddingVertical: 14, borderRadius: 16,
    alignItems: "center", borderWidth: 2,
    borderColor: "#1a7a68",
  },
  previewBtnText: { color: "#1a7a68", fontSize: 14, fontWeight: "700" },
});
