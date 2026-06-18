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

type PatientStatus = "active" | "inactive";

const allPatients: {
  id: number;
  name: string;
  age: number;
  gender: string;
  location: string;
  phone: string;
  assignedDoctor: string;
  totalAppointments: number;
  lastVisit: string;
  joinedDate: string;
  status: PatientStatus;
  emoji: string;
  conditions: string;
}[] = [
  {
    id: 1, name: "Ramesh Yadav", age: 55, gender: "Male",
    location: "Raipur, CG", phone: "+91 98765 43210",
    assignedDoctor: "Dr. Sunita Devi", totalAppointments: 12,
    lastVisit: "2 days ago", joinedDate: "Jan 2024", status: "active",
    emoji: "👨", conditions: "Diabetes + Hypertension",
  },
  {
    id: 2, name: "Sunita Bai", age: 42, gender: "Female",
    location: "Bilaspur, CG", phone: "+91 87654 32109",
    assignedDoctor: "Dr. Kavya Reddy", totalAppointments: 7,
    lastVisit: "1 week ago", joinedDate: "Feb 2024", status: "active",
    emoji: "👩", conditions: "Fever, Body Pain",
  },
  {
    id: 3, name: "Deepak Kumar", age: 28, gender: "Male",
    location: "Durg, CG", phone: "+91 76543 21098",
    assignedDoctor: "Dr. Ramesh Kumar", totalAppointments: 3,
    lastVisit: "First Visit", joinedDate: "Apr 2024", status: "active",
    emoji: "👨", conditions: "Cough, Cold",
  },
  {
    id: 4, name: "Meena Devi", age: 65, gender: "Female",
    location: "Jagdalpur, CG", phone: "+91 65432 10987",
    assignedDoctor: "Dr. Vikram Sharma", totalAppointments: 18,
    lastVisit: "3 days ago", joinedDate: "Nov 2023", status: "inactive",
    emoji: "👩", conditions: "Chest Pain",
  },
  {
    id: 5, name: "Arun Sahu", age: 35, gender: "Male",
    location: "Korba, CG", phone: "+91 54321 09876",
    assignedDoctor: "Dr. Sunita Devi", totalAppointments: 5,
    lastVisit: "2 weeks ago", joinedDate: "Mar 2024", status: "active",
    emoji: "👨", conditions: "Back Pain",
  },
  {
    id: 6, name: "Kavita Singh", age: 30, gender: "Female",
    location: "Raipur, CG", phone: "+91 43210 98765",
    assignedDoctor: "Dr. Kavya Reddy", totalAppointments: 9,
    lastVisit: "5 days ago", joinedDate: "Dec 2023", status: "active",
    emoji: "👩", conditions: "Pregnancy Checkup",
  },
];

export default function PatientManagement() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [filter, setFilter] = useState<"All" | PatientStatus>("All");
  const [search, setSearch] = useState("");
  const [patients, setPatients] = useState(allPatients);
  const [selectedPatient, setSelectedPatient] = useState<null | (typeof allPatients)[0]>(null);
  const [detailModal, setDetailModal] = useState(false);

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, []);

  const filtered = patients.filter((p) => {
    const matchFilter = filter === "All" || p.status === filter;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const toggleStatus = (id: number) => {
    setPatients((prev) =>
      prev.map((p) => p.id === id ? { ...p, status: p.status === "active" ? "inactive" : "active" } : p)
    );
  };

  const openDetail = (p: (typeof allPatients)[0]) => {
    setSelectedPatient(p);
    setDetailModal(true);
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
            <Text style={styles.headerTitle}>Patient Management</Text>
            <Text style={styles.headerSub}>{patients.length} patients registered</Text>
          </View>
        </View>

        {/* Stats mini */}
        <View style={styles.miniStats}>
          <View style={styles.miniStatItem}>
            <Text style={styles.miniStatNum}>{patients.filter((p) => p.status === "active").length}</Text>
            <Text style={styles.miniStatLabel}>Active</Text>
          </View>
          <View style={styles.miniStatDivider} />
          <View style={styles.miniStatItem}>
            <Text style={styles.miniStatNum}>{patients.filter((p) => p.status === "inactive").length}</Text>
            <Text style={styles.miniStatLabel}>Inactive</Text>
          </View>
          <View style={styles.miniStatDivider} />
          <View style={styles.miniStatItem}>
            <Text style={styles.miniStatNum}>{patients.reduce((acc, p) => acc + p.totalAppointments, 0)}</Text>
            <Text style={styles.miniStatLabel}>Total Appts</Text>
          </View>
        </View>

        {/* Search */}
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name or location…"
            placeholderTextColor="rgba(255,255,255,0.6)"
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </Animated.View>

      {/* Filter */}
      <View style={styles.filterRow}>
        {(["All", "active", "inactive"] as const).map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterChip, filter === f && styles.filterChipActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
              {f === "All" ? "All Patients" : f === "active" ? "🟢 Active" : "🔴 Inactive"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {filtered.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={styles.emptyText}>No patients found</Text>
          </View>
        )}
        {filtered.map((patient) => (
          <Animated.View key={patient.id} style={[styles.patientCard, { opacity: fadeAnim }]}>
            <View style={[styles.statusBar, { backgroundColor: patient.status === "active" ? "#2baa8e" : "#e74c3c" }]} />
            <View style={styles.cardBody}>
              <View style={styles.cardTop}>
                <View style={[styles.avatar, { backgroundColor: patient.status === "active" ? "#e8f8f4" : "#fdecea" }]}>
                  <Text style={styles.avatarEmoji}>{patient.emoji}</Text>
                </View>
                <View style={styles.patientInfo}>
                  <Text style={styles.patientName}>{patient.name}</Text>
                  <Text style={styles.patientMeta}>Age: {patient.age} · {patient.gender}</Text>
                  <Text style={styles.patientLocation}>📍 {patient.location}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: patient.status === "active" ? "#e8f8f4" : "#fdecea" }]}>
                  <Text style={[styles.statusText, { color: patient.status === "active" ? "#2baa8e" : "#e74c3c" }]}>
                    {patient.status === "active" ? "🟢 Active" : "🔴 Inactive"}
                  </Text>
                </View>
              </View>

              <View style={styles.infoRow}>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>Assigned Doctor</Text>
                  <Text style={styles.infoValue}>{patient.assignedDoctor}</Text>
                </View>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>Total Appts</Text>
                  <Text style={styles.infoValue}>{patient.totalAppointments}</Text>
                </View>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>Last Visit</Text>
                  <Text style={styles.infoValue}>{patient.lastVisit}</Text>
                </View>
              </View>

              <View style={styles.conditionTag}>
                <Text style={styles.conditionText}>🏥 {patient.conditions}</Text>
              </View>

              <View style={styles.actionsRow}>
                <TouchableOpacity style={styles.viewBtn} onPress={() => openDetail(patient)}>
                  <Text style={styles.viewBtnText}>👁️ View Details</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.toggleBtn, { borderColor: patient.status === "active" ? "#e74c3c" : "#2baa8e" }]}
                  onPress={() => toggleStatus(patient.id)}
                >
                  <Text style={[styles.toggleBtnText, { color: patient.status === "active" ? "#e74c3c" : "#2baa8e" }]}>
                    {patient.status === "active" ? "🚫 Deactivate" : "✅ Activate"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </Animated.View>
        ))}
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
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navEmoji}>👥</Text>
          <Text style={[styles.navLabel, { color: "#6c63ff" }]}>Patients</Text>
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

      {/* Patient Detail Modal */}
      <Modal visible={detailModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.detailModal}>
            <View style={styles.detailHeader}>
              <Text style={styles.detailEmoji}>{selectedPatient?.emoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.detailName}>{selectedPatient?.name}</Text>
                <Text style={styles.detailMeta}>Age {selectedPatient?.age} · {selectedPatient?.gender}</Text>
              </View>
              <TouchableOpacity onPress={() => setDetailModal(false)}>
                <Text style={styles.closeBtn}>✕</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.detailGrid}>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Phone</Text>
                <Text style={styles.detailValue}>{selectedPatient?.phone}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Location</Text>
                <Text style={styles.detailValue}>{selectedPatient?.location}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Joined</Text>
                <Text style={styles.detailValue}>{selectedPatient?.joinedDate}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Total Appointments</Text>
                <Text style={styles.detailValue}>{selectedPatient?.totalAppointments}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Assigned Doctor</Text>
                <Text style={styles.detailValue}>{selectedPatient?.assignedDoctor}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Conditions</Text>
                <Text style={styles.detailValue}>{selectedPatient?.conditions}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.closeModalBtn} onPress={() => setDetailModal(false)}>
              <Text style={styles.closeModalBtnText}>Close</Text>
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

  miniStats: {
    flexDirection: "row", backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 14, padding: 10, marginBottom: 12, justifyContent: "space-around",
  },
  miniStatItem: { alignItems: "center" },
  miniStatNum: { fontSize: 20, color: "#fff", fontWeight: "800" },
  miniStatLabel: { fontSize: 10, color: "rgba(255,255,255,0.7)", marginTop: 2 },
  miniStatDivider: { width: 1, backgroundColor: "rgba(255,255,255,0.2)" },

  searchBox: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10,
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, color: "#fff", fontSize: 13 },

  filterRow: { flexDirection: "row", paddingHorizontal: 16, paddingVertical: 12, gap: 8 },
  filterChip: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20,
    backgroundColor: "#fff", borderWidth: 1.5, borderColor: "#e0e0e0",
  },
  filterChipActive: { backgroundColor: "#4f3cc9", borderColor: "#4f3cc9" },
  filterText: { fontSize: 12, color: "#666", fontWeight: "600" },
  filterTextActive: { color: "#fff" },

  scroll: { padding: 16, paddingBottom: 30 },
  emptyState: { alignItems: "center", paddingTop: 60 },
  emptyEmoji: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 16, color: "#999", fontWeight: "600" },

  patientCard: {
    backgroundColor: "#fff", borderRadius: 18, marginBottom: 12,
    flexDirection: "row", overflow: "hidden",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 10, elevation: 4,
  },
  statusBar: { width: 5 },
  cardBody: { flex: 1, padding: 14 },
  cardTop: { flexDirection: "row", marginBottom: 10 },
  avatar: { width: 50, height: 50, borderRadius: 14, alignItems: "center", justifyContent: "center", marginRight: 10 },
  avatarEmoji: { fontSize: 28 },
  patientInfo: { flex: 1 },
  patientName: { fontSize: 15, fontWeight: "800", color: "#111" },
  patientMeta: { fontSize: 11, color: "#888", marginTop: 2 },
  patientLocation: { fontSize: 11, color: "#555", marginTop: 3 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, alignSelf: "flex-start" },
  statusText: { fontSize: 10, fontWeight: "700" },

  infoRow: { flexDirection: "row", backgroundColor: "#f8f8f8", borderRadius: 10, padding: 10, gap: 8, marginBottom: 10 },
  infoItem: { flex: 1 },
  infoLabel: { fontSize: 9, color: "#aaa", fontWeight: "600", textTransform: "uppercase", marginBottom: 2 },
  infoValue: { fontSize: 11, fontWeight: "700", color: "#333" },

  conditionTag: {
    backgroundColor: "#f0eeff", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5,
    alignSelf: "flex-start", marginBottom: 10,
  },
  conditionText: { fontSize: 11, color: "#6c63ff", fontWeight: "600" },

  actionsRow: { flexDirection: "row", gap: 8 },
  viewBtn: {
    flex: 1, backgroundColor: "#f0eeff", paddingVertical: 9, borderRadius: 9, alignItems: "center",
  },
  viewBtnText: { color: "#6c63ff", fontWeight: "700", fontSize: 12 },
  toggleBtn: {
    flex: 1, paddingVertical: 9, borderRadius: 9, alignItems: "center",
    borderWidth: 1.5,
  },
  toggleBtnText: { fontWeight: "700", fontSize: 12 },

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

  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "flex-end" },
  detailModal: {
    backgroundColor: "#fff", borderTopLeftRadius: 28, borderTopRightRadius: 28,
    padding: 24, paddingBottom: Platform.OS === "ios" ? 40 : 24,
  },
  detailHeader: { flexDirection: "row", alignItems: "center", marginBottom: 20, gap: 12 },
  detailEmoji: { fontSize: 40 },
  detailName: { fontSize: 18, fontWeight: "800", color: "#111" },
  detailMeta: { fontSize: 12, color: "#888", marginTop: 2 },
  closeBtn: { fontSize: 20, color: "#999", padding: 4 },
  detailGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  detailItem: { width: "47%", backgroundColor: "#f8f8f8", borderRadius: 12, padding: 12 },
  detailLabel: { fontSize: 10, color: "#aaa", fontWeight: "600", textTransform: "uppercase", marginBottom: 4 },
  detailValue: { fontSize: 13, fontWeight: "700", color: "#333" },
  closeModalBtn: {
    marginTop: 20, backgroundColor: "#4f3cc9", paddingVertical: 14,
    borderRadius: 14, alignItems: "center",
  },
  closeModalBtnText: { color: "#fff", fontWeight: "700", fontSize: 15 },
});
