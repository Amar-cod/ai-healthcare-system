import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function AdminProfile() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [autoNotify, setAutoNotify] = useState(true);
  const [selfRegistration, setSelfRegistration] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [twoFA, setTwoFA] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, []);

  const toggleMaintenance = (val: boolean) => {
    if (val) {
      Alert.alert(
        "⚠️ Enable Maintenance Mode?",
        "This will make the app unavailable to all users. Are you sure?",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Enable", style: "destructive", onPress: () => setMaintenanceMode(true) },
        ]
      );
    } else {
      setMaintenanceMode(false);
    }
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
            <Text style={styles.headerTitle}>Admin Profile</Text>
            <Text style={styles.headerSub}>Settings & Preferences</Text>
          </View>
        </View>

        {/* Admin profile card */}
        <View style={styles.adminCard}>
          <View style={styles.adminAvatar}>
            <Text style={styles.adminAvatarEmoji}>🛡️</Text>
          </View>
          <View style={styles.adminInfo}>
            <Text style={styles.adminName}>Super Admin</Text>
            <Text style={styles.adminEmail}>admin@aarogyaseva.in</Text>
            <View style={styles.adminRoleBadge}>
              <Text style={styles.adminRoleText}>🛡️ System Administrator</Text>
            </View>
          </View>
        </View>
      </Animated.View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Account Info */}
        <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
          <Text style={styles.sectionTitle}>👤 Account Information</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Text style={styles.infoIcon}>🪪</Text>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Admin ID</Text>
                <Text style={styles.infoValue}>ADM-2024-001</Text>
              </View>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoRow}>
              <Text style={styles.infoIcon}>✉️</Text>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Email</Text>
                <Text style={styles.infoValue}>admin@aarogyaseva.in</Text>
              </View>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoRow}>
              <Text style={styles.infoIcon}>📱</Text>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Phone</Text>
                <Text style={styles.infoValue}>+91 99999 00001</Text>
              </View>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoRow}>
              <Text style={styles.infoIcon}>📅</Text>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Account Created</Text>
                <Text style={styles.infoValue}>January 01, 2024</Text>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Platform Settings */}
        <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
          <Text style={styles.sectionTitle}>⚙️ Platform Settings</Text>
          <View style={styles.settingsCard}>

            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <Text style={styles.settingIcon}>🔔</Text>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Auto-notify Doctors</Text>
                  <Text style={styles.settingDesc}>Notify doctors on verification approval</Text>
                </View>
              </View>
              <Switch
                value={autoNotify}
                onValueChange={setAutoNotify}
                trackColor={{ true: "#6c63ff", false: "#ddd" }}
                thumbColor={autoNotify ? "#fff" : "#fff"}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <Text style={styles.settingIcon}>📝</Text>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Self-Registration</Text>
                  <Text style={styles.settingDesc}>Allow doctors to register themselves</Text>
                </View>
              </View>
              <Switch
                value={selfRegistration}
                onValueChange={setSelfRegistration}
                trackColor={{ true: "#6c63ff", false: "#ddd" }}
                thumbColor={selfRegistration ? "#fff" : "#fff"}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <Text style={styles.settingIcon}>🔧</Text>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Maintenance Mode</Text>
                  <Text style={[styles.settingDesc, maintenanceMode && { color: "#e74c3c" }]}>
                    {maintenanceMode ? "⚠️ App is currently offline" : "Disable app for all users"}
                  </Text>
                </View>
              </View>
              <Switch
                value={maintenanceMode}
                onValueChange={toggleMaintenance}
                trackColor={{ true: "#e74c3c", false: "#ddd" }}
                thumbColor={maintenanceMode ? "#fff" : "#fff"}
              />
            </View>
          </View>
        </Animated.View>

        {/* Security */}
        <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
          <Text style={styles.sectionTitle}>🔐 Security</Text>
          <View style={styles.settingsCard}>

            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <Text style={styles.settingIcon}>🔑</Text>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Two-Factor Auth</Text>
                  <Text style={styles.settingDesc}>OTP on each login</Text>
                </View>
              </View>
              <Switch
                value={twoFA}
                onValueChange={setTwoFA}
                trackColor={{ true: "#2baa8e", false: "#ddd" }}
                thumbColor={twoFA ? "#fff" : "#fff"}
              />
            </View>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.settingRow} activeOpacity={0.7}
              onPress={() => Alert.alert("Change Password", "Password change link has been sent to your email.")}>
              <View style={styles.settingLeft}>
                <Text style={styles.settingIcon}>🔒</Text>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Change Password</Text>
                  <Text style={styles.settingDesc}>Last changed 30 days ago</Text>
                </View>
              </View>
              <Text style={styles.arrowIcon}>›</Text>
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.settingRow} activeOpacity={0.7}
              onPress={() => Alert.alert("Activity Log", "Last login: Today at 1:29 AM from Raipur, CG")}>
              <View style={styles.settingLeft}>
                <Text style={styles.settingIcon}>📋</Text>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Login Activity Log</Text>
                  <Text style={styles.settingDesc}>View recent login history</Text>
                </View>
              </View>
              <Text style={styles.arrowIcon}>›</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Notifications */}
        <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
          <Text style={styles.sectionTitle}>🔔 Notification Preferences</Text>
          <View style={styles.settingsCard}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <Text style={styles.settingIcon}>✉️</Text>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Email Alerts</Text>
                  <Text style={styles.settingDesc}>New registrations, alerts</Text>
                </View>
              </View>
              <Switch
                value={emailAlerts}
                onValueChange={setEmailAlerts}
                trackColor={{ true: "#6c63ff", false: "#ddd" }}
                thumbColor={emailAlerts ? "#fff" : "#fff"}
              />
            </View>
            <View style={styles.divider} />
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <Text style={styles.settingIcon}>📲</Text>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>SMS Alerts</Text>
                  <Text style={styles.settingDesc}>Critical system alerts via SMS</Text>
                </View>
              </View>
              <Switch
                value={smsAlerts}
                onValueChange={setSmsAlerts}
                trackColor={{ true: "#6c63ff", false: "#ddd" }}
                thumbColor={smsAlerts ? "#fff" : "#fff"}
              />
            </View>
          </View>
        </Animated.View>

        {/* Quick Links */}
        <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
          <Text style={styles.sectionTitle}>🔗 Quick Links</Text>
          <View style={styles.settingsCard}>
            {[
              { icon: "📊", label: "View Full Reports", action: () => router.push("/(admin)/adminReports" as any) },
              { icon: "👨‍⚕️", label: "Manage Doctors", action: () => router.push("/(admin)/doctorManagement" as any) },
              { icon: "👥", label: "Manage Patients", action: () => router.push("/(admin)/patientManagement" as any) },
              { icon: "📜", label: "Terms & Privacy Policy", action: () => Alert.alert("Terms", "Terms and Privacy Policy") },
            ].map((item, i) => (
              <View key={i}>
                {i > 0 && <View style={styles.divider} />}
                <TouchableOpacity style={styles.settingRow} activeOpacity={0.7} onPress={item.action}>
                  <View style={styles.settingLeft}>
                    <Text style={styles.settingIcon}>{item.icon}</Text>
                    <Text style={styles.settingLabel}>{item.label}</Text>
                  </View>
                  <Text style={styles.arrowIcon}>›</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Logout */}
        <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
          <TouchableOpacity
            style={styles.logoutBtn}
            onPress={() => {
              Alert.alert("Logout", "Are you sure?", [
                { text: "Cancel", style: "cancel" },
                { text: "Logout", style: "destructive", onPress: () => router.replace("/") },
              ]);
            }}
          >
            <Text style={styles.logoutBtnText}>🚪 Logout</Text>
          </TouchableOpacity>
          <Text style={styles.versionText}>Aarogya Seva AI · Admin Panel v2.0.0</Text>
        </Animated.View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f2ece6" },

  header: {
    backgroundColor: "#4f3cc9",
    paddingTop: Platform.OS === "ios" ? 55 : 40,
    paddingHorizontal: 18,
    paddingBottom: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerRow: { flexDirection: "row", alignItems: "center", marginBottom: 18 },
  backBtn: {
    width: 36, height: 36, borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center", justifyContent: "center", marginRight: 10,
  },
  backIcon: { color: "#fff", fontSize: 18, fontWeight: "700" },
  headerCenter: { flex: 1 },
  headerTitle: { fontSize: 20, color: "#fff", fontWeight: "800" },
  headerSub: { fontSize: 11, color: "rgba(255,255,255,0.7)", marginTop: 2 },

  adminCard: {
    flexDirection: "row", alignItems: "center", gap: 14,
    backgroundColor: "rgba(255,255,255,0.15)", borderRadius: 18, padding: 14,
  },
  adminAvatar: {
    width: 64, height: 64, borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center", justifyContent: "center",
  },
  adminAvatarEmoji: { fontSize: 34 },
  adminInfo: { flex: 1 },
  adminName: { fontSize: 20, color: "#fff", fontWeight: "800" },
  adminEmail: { fontSize: 12, color: "rgba(255,255,255,0.75)", marginTop: 2 },
  adminRoleBadge: {
    backgroundColor: "rgba(255,255,255,0.2)", paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: 8, alignSelf: "flex-start", marginTop: 6,
  },
  adminRoleText: { fontSize: 10, color: "#fff", fontWeight: "700" },

  scroll: { padding: 16, paddingBottom: 40 },

  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 15, fontWeight: "700", color: "#222", marginBottom: 10 },

  infoCard: {
    backgroundColor: "#fff", borderRadius: 18, overflow: "hidden",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  infoRow: { flexDirection: "row", alignItems: "center", padding: 14, gap: 12 },
  infoIcon: { fontSize: 20, width: 28 },
  infoContent: { flex: 1 },
  infoLabel: { fontSize: 10, color: "#aaa", fontWeight: "600", textTransform: "uppercase", marginBottom: 2 },
  infoValue: { fontSize: 13, fontWeight: "700", color: "#333" },
  divider: { height: 1, backgroundColor: "#f5f5f5", marginHorizontal: 14 },

  settingsCard: {
    backgroundColor: "#fff", borderRadius: 18, overflow: "hidden",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  settingRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 14 },
  settingLeft: { flexDirection: "row", alignItems: "center", flex: 1, gap: 12 },
  settingIcon: { fontSize: 20, width: 28 },
  settingInfo: { flex: 1 },
  settingLabel: { fontSize: 13, fontWeight: "700", color: "#222" },
  settingDesc: { fontSize: 11, color: "#999", marginTop: 2 },
  arrowIcon: { fontSize: 22, color: "#ccc" },

  logoutBtn: {
    backgroundColor: "#e74c3c", paddingVertical: 15, borderRadius: 16,
    alignItems: "center", marginBottom: 12,
    shadowColor: "#e74c3c", shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 10, elevation: 5,
  },
  logoutBtnText: { color: "#fff", fontSize: 16, fontWeight: "800" },
  versionText: { textAlign: "center", fontSize: 11, color: "#ccc" },
});
