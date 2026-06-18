import { router } from "expo-router";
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

type VerifyStatus = "verified" | "pending" | "rejected";

const allDoctors: {
  id: number;
  name: string;
  specialization: string;
  license: string;
  licenseExpiry: string;
  hospital: string;
  experience: string;
  status: VerifyStatus;
  emoji: string;
  phone: string;
  joinedDate: string;
  licenseUploaded: boolean;
}[] = [
  {
    id: 1,
    name: "Dr. Sunita Devi",
    specialization: "General Physician",
    license: "NMC-2019-GH-48291",
    licenseExpiry: "Dec 2026",
    hospital: "Aarogya Rural Clinic",
    experience: "7 years",
    status: "verified",
    emoji: "👩‍⚕️",
    phone: "+91 98765 43210",
    joinedDate: "Jan 12, 2024",
    licenseUploaded: true,
  },
  {
    id: 2,
    name: "Dr. Ramesh Kumar",
    specialization: "MBBS, Rural Health",
    license: "NMC-2021-RH-33012",
    licenseExpiry: "Mar 2025",
    hospital: "Primary Health Centre",
    experience: "5 years",
    status: "pending",
    emoji: "👨‍⚕️",
    phone: "+91 87654 32109",
    joinedDate: "Mar 05, 2024",
    licenseUploaded: true,
  },
  {
    id: 3,
    name: "Dr. Priya Singh",
    specialization: "Lab Specialist",
    license: "NMC-2020-LS-77654",
    licenseExpiry: "Jun 2027",
    hospital: "District Hospital",
    experience: "6 years",
    status: "pending",
    emoji: "🔬",
    phone: "+91 76543 21098",
    joinedDate: "Apr 18, 2024",
    licenseUploaded: false,
  },
  {
    id: 4,
    name: "Dr. Ajay Mishra",
    specialization: "Pediatrics",
    license: "NMC-2018-PD-20945",
    licenseExpiry: "Jan 2024",
    hospital: "Child Care Clinic",
    experience: "9 years",
    status: "rejected",
    emoji: "👶",
    phone: "+91 65432 10987",
    joinedDate: "Feb 28, 2024",
    licenseUploaded: true,
  },
  {
    id: 5,
    name: "Dr. Kavya Reddy",
    specialization: "Gynaecology",
    license: "NMC-2022-GY-55312",
    licenseExpiry: "Aug 2028",
    hospital: "Women's Health Centre",
    experience: "4 years",
    status: "verified",
    emoji: "👩‍⚕️",
    phone: "+91 54321 09876",
    joinedDate: "May 01, 2024",
    licenseUploaded: true,
  },
  {
    id: 6,
    name: "Dr. Vikram Sharma",
    specialization: "Orthopaedics",
    license: "NMC-2017-OR-10234",
    licenseExpiry: "Nov 2025",
    hospital: "Bone & Joint Clinic",
    experience: "11 years",
    status: "pending",
    emoji: "🦴",
    phone: "+91 43210 98765",
    joinedDate: "Jun 10, 2024",
    licenseUploaded: true,
  },
];

const statusConfig: Record<VerifyStatus, { color: string; bg: string; label: string; icon: string }> = {
  verified: { color: "#2baa8e", bg: "#e8f8f4", label: "Verified", icon: "✅" },
  pending: { color: "#f4a261", bg: "#fff5ee", label: "Pending", icon: "⏳" },
  rejected: { color: "#e74c3c", bg: "#fdecea", label: "Rejected", icon: "❌" },
};

export default function DoctorManagement() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [filter, setFilter] = useState<"All" | VerifyStatus>("All");
  const [search, setSearch] = useState("");
  const [doctors, setDoctors] = useState(allDoctors);
  const [deleteModal, setDeleteModal] = useState<null | (typeof allDoctors)[0]>(null);
  const [addModal, setAddModal] = useState(false);

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, []);

  const filters: ("All" | VerifyStatus)[] = ["All", "verified", "pending", "rejected"];

  const filtered = doctors.filter((d) => {
    const matchFilter = filter === "All" || d.status === filter;
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.specialization.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const handleVerify = (id: number) => {
    setDoctors((prev) => prev.map((d) => d.id === id ? { ...d, status: "verified" } : d));
  };
  const handleReject = (id: number) => {
    setDoctors((prev) => prev.map((d) => d.id === id ? { ...d, status: "rejected" } : d));
  };
  const handleDelete = (id: number) => {
    setDoctors((prev) => prev.filter((d) => d.id !== id));
    setDeleteModal(null);
  };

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
            <Text style={styles.headerTitle}>Doctor Management</Text>
            <Text style={styles.headerSub}>{doctors.length} doctors registered</Text>
          </View>
          <TouchableOpacity style={styles.addBtn} onPress={() => setAddModal(true)}>
            <Text style={styles.addBtnText}>+ Add</Text>
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name or specialization…"
            placeholderTextColor="rgba(255,255,255,0.6)"
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </Animated.View>

      {/* Filter tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
        {filters.map((f) => {
          const cfg = f !== "All" ? statusConfig[f] : null;
          return (
            <TouchableOpacity
              key={f}
              style={[styles.filterChip, filter === f && styles.filterChipActive]}
              onPress={() => setFilter(f)}
            >
              <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
                {cfg ? `${cfg.icon} ` : ""}{f === "All" ? "All" : cfg?.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {filtered.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={styles.emptyText}>No doctors found</Text>
          </View>
        )}

        {filtered.map((doc) => {
          const cfg = statusConfig[doc.status];
          return (
            <Animated.View key={doc.id} style={[styles.doctorCard, { opacity: fadeAnim }]}>
              <View style={[styles.statusBar, { backgroundColor: cfg.color }]} />
              <View style={styles.cardBody}>
                {/* Top row */}
                <View style={styles.cardTop}>
                  <View style={[styles.docAvatar, { backgroundColor: cfg.bg }]}>
                    <Text style={styles.docEmoji}>{doc.emoji}</Text>
                  </View>
                  <View style={styles.docInfo}>
                    <Text style={styles.docName}>{doc.name}</Text>
                    <Text style={styles.docSpec}>{doc.specialization}</Text>
                    <Text style={styles.docHospital}>🏥 {doc.hospital}</Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: cfg.bg }]}>
                    <Text style={[styles.statusText, { color: cfg.color }]}>{cfg.icon} {cfg.label}</Text>
                  </View>
                </View>

                {/* Info row */}
                <View style={styles.infoRow}>
                  <View style={styles.infoItem}>
                    <Text style={styles.infoLabel}>License No.</Text>
                    <Text style={styles.infoValue}>{doc.license}</Text>
                  </View>
                  <View style={styles.infoItem}>
                    <Text style={styles.infoLabel}>Expiry</Text>
                    <Text style={[styles.infoValue, { color: doc.licenseExpiry.includes("2024") ? "#e74c3c" : "#2baa8e" }]}>
                      {doc.licenseExpiry}
                    </Text>
                  </View>
                  <View style={styles.infoItem}>
                    <Text style={styles.infoLabel}>Experience</Text>
                    <Text style={styles.infoValue}>{doc.experience}</Text>
                  </View>
                </View>

                {/* License upload status */}
                <View style={styles.licenseRow}>
                  <Text style={styles.licenseTag}>
                    {doc.licenseUploaded ? "📄 License Uploaded" : "⚠️ License Not Uploaded"}
                  </Text>
                  <Text style={styles.joinedText}>Joined: {doc.joinedDate}</Text>
                </View>

                {/* Actions */}
                <View style={styles.actionsRow}>
                  <TouchableOpacity
                    style={styles.viewBtn}
                    onPress={() => router.push({ pathname: "/(admin)/doctorVerification" as any, params: { id: doc.id } })}
                  >
                    <Text style={styles.viewBtnText}>👁️ View</Text>
                  </TouchableOpacity>
                  {doc.status !== "verified" && (
                    <TouchableOpacity style={styles.approveBtn} onPress={() => handleVerify(doc.id)}>
                      <Text style={styles.approveBtnText}>✅ Approve</Text>
                    </TouchableOpacity>
                  )}
                  {doc.status !== "rejected" && (
                    <TouchableOpacity style={styles.rejectBtn} onPress={() => handleReject(doc.id)}>
                      <Text style={styles.rejectBtnText}>❌ Reject</Text>
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity style={styles.deleteBtn} onPress={() => setDeleteModal(doc)}>
                    <Text style={styles.deleteBtnText}>🗑️</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Animated.View>
          );
        })}
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push("/(admin)/dashboard" as any)}>
          <Text style={styles.navEmoji}>🏠</Text>
          <Text style={styles.navLabel}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navEmoji}>👨‍⚕️</Text>
          <Text style={[styles.navLabel, { color: "#6c63ff" }]}>Doctors</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push("/(admin)/patientManagement" as any)}>
          <Text style={styles.navEmoji}>👥</Text>
          <Text style={styles.navLabel}>Patients</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push("/(admin)/adminReports" as any)}>
          <Text style={styles.navEmoji}>📊</Text>
          <Text style={styles.navLabel}>Reports</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.replace("/")}>
          <Text style={styles.navEmoji}>🚪</Text>
          <Text style={styles.navLabel}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Delete Confirm Modal */}
      <Modal visible={!!deleteModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalEmoji}>🗑️</Text>
            <Text style={styles.modalTitle}>Remove Doctor?</Text>
            <Text style={styles.modalSub}>
              Are you sure you want to remove {deleteModal?.name} from the platform? This action cannot be undone.
            </Text>
            <TouchableOpacity style={styles.modalDanger} onPress={() => deleteModal && handleDelete(deleteModal.id)}>
              <Text style={styles.modalDangerText}>Yes, Remove</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalCancel} onPress={() => setDeleteModal(null)}>
              <Text style={styles.modalCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Add Doctor Modal */}
      <Modal visible={addModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { width: "92%" }]}>
            <Text style={styles.modalEmoji}>➕</Text>
            <Text style={styles.modalTitle}>Add New Doctor</Text>
            <Text style={styles.modalSub}>
              In the live version, this will open a full form. For now, tap below to simulate.
            </Text>
            <TouchableOpacity
              style={[styles.modalDanger, { backgroundColor: "#6c63ff" }]}
              onPress={() => { setAddModal(false); Alert.alert("✅ Doctor Added", "Dr. New Doctor has been added successfully!"); }}
            >
              <Text style={styles.modalDangerText}>+ Add Doctor (Demo)</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalCancel} onPress={() => setAddModal(false)}>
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
    paddingBottom: 16,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerRow: { flexDirection: "row", alignItems: "center", marginBottom: 14 },
  backBtn: {
    width: 36, height: 36, borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center", justifyContent: "center", marginRight: 10,
  },
  backIcon: { color: "#fff", fontSize: 18, fontWeight: "700" },
  headerCenter: { flex: 1 },
  headerTitle: { fontSize: 20, color: "#fff", fontWeight: "800" },
  headerSub: { fontSize: 11, color: "rgba(255,255,255,0.7)", marginTop: 2 },
  addBtn: {
    backgroundColor: "rgba(255,255,255,0.25)",
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10,
  },
  addBtnText: { color: "#fff", fontWeight: "700", fontSize: 13 },

  searchBox: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10,
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, color: "#fff", fontSize: 13 },

  filterRow: { paddingHorizontal: 16, paddingVertical: 12, gap: 8 },
  filterChip: {
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20,
    backgroundColor: "#fff", borderWidth: 1.5, borderColor: "#e0e0e0",
  },
  filterChipActive: { backgroundColor: "#4f3cc9", borderColor: "#4f3cc9" },
  filterText: { fontSize: 12, color: "#666", fontWeight: "600" },
  filterTextActive: { color: "#fff" },

  scroll: { padding: 16, paddingBottom: 30 },

  emptyState: { alignItems: "center", paddingTop: 60 },
  emptyEmoji: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 16, color: "#999", fontWeight: "600" },

  doctorCard: {
    backgroundColor: "#fff", borderRadius: 18, marginBottom: 14,
    flexDirection: "row", overflow: "hidden",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 10, elevation: 4,
  },
  statusBar: { width: 5 },
  cardBody: { flex: 1, padding: 14 },
  cardTop: { flexDirection: "row", marginBottom: 12 },
  docAvatar: { width: 52, height: 52, borderRadius: 14, alignItems: "center", justifyContent: "center", marginRight: 10 },
  docEmoji: { fontSize: 28 },
  docInfo: { flex: 1 },
  docName: { fontSize: 15, fontWeight: "800", color: "#111" },
  docSpec: { fontSize: 11, color: "#888", marginTop: 2 },
  docHospital: { fontSize: 11, color: "#555", marginTop: 3, fontWeight: "500" },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, alignSelf: "flex-start" },
  statusText: { fontSize: 10, fontWeight: "700" },

  infoRow: { flexDirection: "row", backgroundColor: "#f8f8f8", borderRadius: 10, padding: 10, marginBottom: 10, gap: 8 },
  infoItem: { flex: 1 },
  infoLabel: { fontSize: 9, color: "#aaa", fontWeight: "600", marginBottom: 2, textTransform: "uppercase" },
  infoValue: { fontSize: 11, fontWeight: "700", color: "#333" },

  licenseRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12, alignItems: "center" },
  licenseTag: { fontSize: 11, color: "#666", fontWeight: "500" },
  joinedText: { fontSize: 10, color: "#aaa" },

  actionsRow: { flexDirection: "row", gap: 6 },
  viewBtn: {
    paddingHorizontal: 10, paddingVertical: 8, borderRadius: 9,
    borderWidth: 1.5, borderColor: "#6c63ff",
  },
  viewBtnText: { fontSize: 11, color: "#6c63ff", fontWeight: "700" },
  approveBtn: {
    flex: 1, backgroundColor: "#2baa8e", paddingVertical: 8, borderRadius: 9, alignItems: "center",
  },
  approveBtnText: { color: "#fff", fontSize: 11, fontWeight: "700" },
  rejectBtn: {
    paddingHorizontal: 10, paddingVertical: 8, borderRadius: 9,
    borderWidth: 1.5, borderColor: "#e74c3c",
  },
  rejectBtnText: { fontSize: 11, color: "#e74c3c", fontWeight: "700" },
  deleteBtn: {
    paddingHorizontal: 10, paddingVertical: 8, borderRadius: 9,
    backgroundColor: "#fdecea",
  },
  deleteBtnText: { fontSize: 14 },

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

  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", alignItems: "center" },
  modalCard: {
    backgroundColor: "#fff", borderRadius: 24, padding: 28, width: "80%", alignItems: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.2, shadowRadius: 30, elevation: 10,
  },
  modalEmoji: { fontSize: 44, marginBottom: 12 },
  modalTitle: { fontSize: 20, fontWeight: "800", color: "#222", marginBottom: 8 },
  modalSub: { fontSize: 13, color: "#888", textAlign: "center", lineHeight: 20, marginBottom: 24 },
  modalDanger: {
    width: "100%", backgroundColor: "#e74c3c", paddingVertical: 14,
    borderRadius: 14, alignItems: "center", marginBottom: 10,
  },
  modalDangerText: { color: "#fff", fontWeight: "700", fontSize: 15 },
  modalCancel: { width: "100%", paddingVertical: 14, borderRadius: 14, alignItems: "center", borderWidth: 1.5, borderColor: "#eee" },
  modalCancelText: { color: "#666", fontWeight: "600", fontSize: 15 },
});
