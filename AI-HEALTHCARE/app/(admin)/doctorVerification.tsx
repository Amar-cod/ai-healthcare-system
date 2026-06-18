import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  Modal,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// Detailed doctor data for verification view
const doctorData = {
  name: "Dr. Ramesh Kumar",
  specialization: "MBBS, Rural Health Specialist",
  license: "NMC-2021-RH-33012",
  licenseExpiry: "Mar 2025",
  nmcRegistration: "NMC/REG/2021/087654",
  hospital: "Primary Health Centre, Raipur",
  address: "Ward 12, Raipur, Chhattisgarh - 492001",
  phone: "+91 87654 32109",
  email: "dr.ramesh@phcraipur.in",
  experience: "5 years",
  qualification: "MBBS (2019), MD Rural Health (2021)",
  university: "Pt. Jawaharlal Nehru Medical College",
  joinedDate: "March 05, 2024",
  emoji: "👨‍⚕️",
  gender: "Male",
  dob: "14 Aug 1993",
  status: "pending" as "pending" | "verified" | "rejected",
  documents: [
    { label: "Medical License", uploaded: true, icon: "📄" },
    { label: "MBBS Certificate", uploaded: true, icon: "🎓" },
    { label: "NMC Registration", uploaded: true, icon: "🏛️" },
    { label: "ID Proof (Aadhaar)", uploaded: true, icon: "🪪" },
    { label: "Hospital Affiliation Letter", uploaded: false, icon: "🏥" },
  ],
};

export default function DoctorVerification() {
  const params = useLocalSearchParams();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [status, setStatus] = useState(doctorData.status);
  const [rejectModal, setRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [approveModal, setApproveModal] = useState(false);

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, []);

  const handleApprove = () => {
    setApproveModal(false);
    setStatus("verified");
    Alert.alert("✅ Doctor Verified", `${doctorData.name} has been successfully verified.`);
  };

  const handleReject = () => {
    if (!rejectReason.trim()) {
      Alert.alert("Please enter a rejection reason.");
      return;
    }
    setRejectModal(false);
    setStatus("rejected");
    Alert.alert("❌ Doctor Rejected", `${doctorData.name} has been rejected.\nReason: ${rejectReason}`);
    setRejectReason("");
  };

  const statusConfig = {
    verified: { color: "#2baa8e", bg: "#e8f8f4", label: "✅ Verified" },
    pending: { color: "#f4a261", bg: "#fff5ee", label: "⏳ Pending Review" },
    rejected: { color: "#e74c3c", bg: "#fdecea", label: "❌ Rejected" },
  };
  const cfg = statusConfig[status];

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
            <Text style={styles.headerTitle}>Verification Review</Text>
            <Text style={styles.headerSub}>Admin — License & Credentials Check</Text>
          </View>
          <View style={[styles.statusPill, { backgroundColor: cfg.bg }]}>
            <Text style={[styles.statusPillText, { color: cfg.color }]}>{cfg.label}</Text>
          </View>
        </View>
      </Animated.View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Doctor Profile Card */}
        <Animated.View style={[styles.profileCard, { opacity: fadeAnim }]}>
          <View style={styles.profileTop}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarEmoji}>{doctorData.emoji}</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{doctorData.name}</Text>
              <Text style={styles.profileSpec}>{doctorData.specialization}</Text>
              <Text style={styles.profileHospital}>🏥 {doctorData.hospital}</Text>
            </View>
          </View>
          <View style={styles.profileGrid}>
            <View style={styles.profileGridItem}>
              <Text style={styles.pgLabel}>Date of Birth</Text>
              <Text style={styles.pgValue}>{doctorData.dob}</Text>
            </View>
            <View style={styles.profileGridItem}>
              <Text style={styles.pgLabel}>Gender</Text>
              <Text style={styles.pgValue}>{doctorData.gender}</Text>
            </View>
            <View style={styles.profileGridItem}>
              <Text style={styles.pgLabel}>Experience</Text>
              <Text style={styles.pgValue}>{doctorData.experience}</Text>
            </View>
            <View style={styles.profileGridItem}>
              <Text style={styles.pgLabel}>Joined</Text>
              <Text style={styles.pgValue}>{doctorData.joinedDate}</Text>
            </View>
          </View>
        </Animated.View>

        {/* License Section */}
        <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
          <Text style={styles.sectionTitle}>🪪 License & Registration</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={styles.infoCol}>
                <Text style={styles.infoLabel}>License Number</Text>
                <Text style={styles.infoValue}>{doctorData.license}</Text>
              </View>
              <View style={styles.infoCol}>
                <Text style={styles.infoLabel}>Expiry Date</Text>
                <Text style={[styles.infoValue, { color: "#e74c3c" }]}>{doctorData.licenseExpiry}</Text>
              </View>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoRow}>
              <View style={styles.infoCol}>
                <Text style={styles.infoLabel}>NMC Registration</Text>
                <Text style={styles.infoValue}>{doctorData.nmcRegistration}</Text>
              </View>
              <View style={styles.infoCol}>
                <Text style={styles.infoLabel}>License Status</Text>
                <View style={styles.licenseStatus}>
                  <View style={styles.expiredDot} />
                  <Text style={styles.expiredText}>⚠️ Expired</Text>
                </View>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Qualifications */}
        <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
          <Text style={styles.sectionTitle}>🎓 Qualifications</Text>
          <View style={styles.infoCard}>
            <Text style={styles.qualLabel}>Degree</Text>
            <Text style={styles.qualValue}>{doctorData.qualification}</Text>
            <View style={styles.divider} />
            <Text style={styles.qualLabel}>University / Institute</Text>
            <Text style={styles.qualValue}>{doctorData.university}</Text>
          </View>
        </Animated.View>

        {/* Contact */}
        <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
          <Text style={styles.sectionTitle}>📞 Contact Info</Text>
          <View style={styles.infoCard}>
            <View style={styles.contactRow}>
              <Text style={styles.contactIcon}>📱</Text>
              <Text style={styles.contactText}>{doctorData.phone}</Text>
            </View>
            <View style={styles.contactRow}>
              <Text style={styles.contactIcon}>✉️</Text>
              <Text style={styles.contactText}>{doctorData.email}</Text>
            </View>
            <View style={styles.contactRow}>
              <Text style={styles.contactIcon}>📍</Text>
              <Text style={styles.contactText}>{doctorData.address}</Text>
            </View>
          </View>
        </Animated.View>

        {/* Documents */}
        <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
          <Text style={styles.sectionTitle}>📂 Submitted Documents</Text>
          {doctorData.documents.map((doc, i) => (
            <View key={i} style={styles.docRow}>
              <View style={[styles.docIconBox, { backgroundColor: doc.uploaded ? "#e8f8f4" : "#fdecea" }]}>
                <Text style={styles.docIconText}>{doc.icon}</Text>
              </View>
              <Text style={styles.docLabel}>{doc.label}</Text>
              <View style={[styles.docStatus, { backgroundColor: doc.uploaded ? "#e8f8f4" : "#fdecea" }]}>
                <Text style={[styles.docStatusText, { color: doc.uploaded ? "#2baa8e" : "#e74c3c" }]}>
                  {doc.uploaded ? "✅ Uploaded" : "❌ Missing"}
                </Text>
              </View>
            </View>
          ))}
        </Animated.View>

        {/* Admin Actions */}
        {status === "pending" && (
          <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
            <Text style={styles.sectionTitle}>⚙️ Admin Actions</Text>
            <TouchableOpacity style={styles.approveBtn} onPress={() => setApproveModal(true)}>
              <Text style={styles.approveBtnText}>✅ Approve & Verify Doctor</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.rejectBtn} onPress={() => setRejectModal(true)}>
              <Text style={styles.rejectBtnText}>❌ Reject — Request More Info</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.moreInfoBtn}>
              <Text style={styles.moreInfoBtnText}>📩 Request Additional Documents</Text>
            </TouchableOpacity>
          </Animated.View>
        )}

        {status !== "pending" && (
          <View style={[styles.finalStatus, { backgroundColor: cfg.bg }]}>
            <Text style={[styles.finalStatusText, { color: cfg.color }]}>
              {cfg.label} — No further action needed
            </Text>
          </View>
        )}

      </ScrollView>

      {/* Approve Confirm Modal */}
      <Modal visible={approveModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalEmoji}>✅</Text>
            <Text style={styles.modalTitle}>Confirm Approval</Text>
            <Text style={styles.modalSub}>
              You are about to verify {doctorData.name} as a licensed practitioner on Aarogya Seva AI.
            </Text>
            <TouchableOpacity style={styles.modalApprove} onPress={handleApprove}>
              <Text style={styles.modalApproveText}>Yes, Verify Doctor</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalCancel} onPress={() => setApproveModal(false)}>
              <Text style={styles.modalCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Reject Modal with reason */}
      <Modal visible={rejectModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { width: "90%" }]}>
            <Text style={styles.modalEmoji}>❌</Text>
            <Text style={styles.modalTitle}>Reject Doctor</Text>
            <Text style={styles.modalSub}>Please provide a reason for rejection:</Text>
            <TextInput
              style={styles.reasonInput}
              placeholder="e.g. License expired, documents missing…"
              placeholderTextColor="#bbb"
              value={rejectReason}
              onChangeText={setRejectReason}
              multiline
              numberOfLines={3}
            />
            <TouchableOpacity style={styles.modalDanger} onPress={handleReject}>
              <Text style={styles.modalDangerText}>Submit Rejection</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalCancel} onPress={() => setRejectModal(false)}>
              <Text style={styles.modalCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  statusPill: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10 },
  statusPillText: { fontSize: 10, fontWeight: "700" },

  scroll: { padding: 16, paddingBottom: 40 },

  profileCard: {
    backgroundColor: "#fff", borderRadius: 20, padding: 16, marginBottom: 16,
    shadowColor: "#6c63ff", shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1, shadowRadius: 12, elevation: 5,
    borderTopWidth: 3, borderTopColor: "#6c63ff",
  },
  profileTop: { flexDirection: "row", marginBottom: 14 },
  avatarCircle: {
    width: 64, height: 64, borderRadius: 20,
    backgroundColor: "#f0eeff", alignItems: "center", justifyContent: "center", marginRight: 12,
  },
  avatarEmoji: { fontSize: 36 },
  profileInfo: { flex: 1, justifyContent: "center" },
  profileName: { fontSize: 18, fontWeight: "800", color: "#111" },
  profileSpec: { fontSize: 12, color: "#888", marginTop: 2 },
  profileHospital: { fontSize: 12, color: "#6c63ff", marginTop: 4, fontWeight: "600" },
  profileGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  profileGridItem: { width: "47%", backgroundColor: "#f8f8f8", borderRadius: 10, padding: 10 },
  pgLabel: { fontSize: 9, color: "#aaa", fontWeight: "600", textTransform: "uppercase", marginBottom: 3 },
  pgValue: { fontSize: 12, fontWeight: "700", color: "#333" },

  section: { marginBottom: 16 },
  sectionTitle: { fontSize: 15, fontWeight: "700", color: "#222", marginBottom: 10 },

  infoCard: {
    backgroundColor: "#fff", borderRadius: 16, padding: 16,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  infoRow: { flexDirection: "row", gap: 12 },
  infoCol: { flex: 1 },
  infoLabel: { fontSize: 10, color: "#aaa", fontWeight: "600", textTransform: "uppercase", marginBottom: 4 },
  infoValue: { fontSize: 13, fontWeight: "700", color: "#333" },
  divider: { height: 1, backgroundColor: "#f0f0f0", marginVertical: 12 },
  licenseStatus: { flexDirection: "row", alignItems: "center", gap: 4 },
  expiredDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#e74c3c" },
  expiredText: { fontSize: 12, color: "#e74c3c", fontWeight: "700" },

  qualLabel: { fontSize: 10, color: "#aaa", fontWeight: "600", textTransform: "uppercase", marginBottom: 4 },
  qualValue: { fontSize: 13, fontWeight: "600", color: "#333", lineHeight: 20 },

  contactRow: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 10 },
  contactIcon: { fontSize: 18, width: 26 },
  contactText: { fontSize: 13, color: "#444", fontWeight: "500", flex: 1 },

  docRow: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#fff", borderRadius: 12, padding: 12, marginBottom: 8,
    gap: 10,
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04, shadowRadius: 4, elevation: 2,
  },
  docIconBox: { width: 38, height: 38, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  docIconText: { fontSize: 20 },
  docLabel: { flex: 1, fontSize: 13, fontWeight: "600", color: "#333" },
  docStatus: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  docStatusText: { fontSize: 10, fontWeight: "700" },

  approveBtn: {
    backgroundColor: "#2baa8e", paddingVertical: 15, borderRadius: 14,
    alignItems: "center", marginBottom: 10,
    shadowColor: "#2baa8e", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 5,
  },
  approveBtnText: { color: "#fff", fontWeight: "800", fontSize: 15 },
  rejectBtn: {
    paddingVertical: 14, borderRadius: 14, alignItems: "center", marginBottom: 10,
    borderWidth: 2, borderColor: "#e74c3c",
  },
  rejectBtnText: { color: "#e74c3c", fontWeight: "700", fontSize: 14 },
  moreInfoBtn: {
    paddingVertical: 14, borderRadius: 14, alignItems: "center",
    borderWidth: 2, borderColor: "#6c63ff",
  },
  moreInfoBtnText: { color: "#6c63ff", fontWeight: "700", fontSize: 14 },

  finalStatus: { borderRadius: 14, padding: 16, alignItems: "center", marginBottom: 10 },
  finalStatusText: { fontSize: 14, fontWeight: "700" },

  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", alignItems: "center" },
  modalCard: {
    backgroundColor: "#fff", borderRadius: 24, padding: 28, width: "80%", alignItems: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.2, shadowRadius: 30, elevation: 10,
  },
  modalEmoji: { fontSize: 44, marginBottom: 12 },
  modalTitle: { fontSize: 20, fontWeight: "800", color: "#222", marginBottom: 8 },
  modalSub: { fontSize: 13, color: "#888", textAlign: "center", lineHeight: 20, marginBottom: 16 },
  reasonInput: {
    width: "100%", borderWidth: 1.5, borderColor: "#e0e0e0", borderRadius: 12,
    padding: 12, fontSize: 13, color: "#333", textAlignVertical: "top", marginBottom: 16,
  },
  modalApprove: {
    width: "100%", backgroundColor: "#2baa8e", paddingVertical: 14,
    borderRadius: 14, alignItems: "center", marginBottom: 10,
  },
  modalApproveText: { color: "#fff", fontWeight: "700", fontSize: 15 },
  modalDanger: {
    width: "100%", backgroundColor: "#e74c3c", paddingVertical: 14,
    borderRadius: 14, alignItems: "center", marginBottom: 10,
  },
  modalDangerText: { color: "#fff", fontWeight: "700", fontSize: 15 },
  modalCancel: { width: "100%", paddingVertical: 14, borderRadius: 14, alignItems: "center", borderWidth: 1.5, borderColor: "#eee" },
  modalCancelText: { color: "#666", fontWeight: "600", fontSize: 15 },
});
