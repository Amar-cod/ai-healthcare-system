
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
    Alert,
    Animated,
    Platform,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";


const slides = [
  { emoji: "🏥", desc: "Doorstep healthcare for every village — no travel needed." },
  { emoji: "👩‍⚕️", desc: "Certified ASHA & ANM workers visit for safe sample collection." },
  { emoji: "📊", desc: "Get digital health reports in your language on WhatsApp." },
  { emoji: "🌿", desc: "WHO-standard hygiene protocols at every step." },
];

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [loading, setLoading] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  const cardAnim = useRef(new Animated.Value(0)).current;
  const emojiScale = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 60, friction: 8, useNativeDriver: true }),
      Animated.timing(cardAnim, { toValue: 1, duration: 800, delay: 200, useNativeDriver: true }),
    ]).start();

    const t = setInterval(() => {
      setActiveSlide((s) => (s + 1) % slides.length);
    }, 3000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    Animated.sequence([
      Animated.timing(emojiScale, { toValue: 0.7, duration: 150, useNativeDriver: true }),
      Animated.spring(emojiScale, { toValue: 1, tension: 80, friction: 5, useNativeDriver: true }),
    ]).start();
  }, [activeSlide]);

  const handleSignIn = () => {
    if (!email || !password) {
      Alert.alert("Oops!", "Please enter email and password.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Role based redirect
      if (email === "admin@gmail.com") {
        router.push("/(admin)/dashboard" as any);
      } else if (email === "doctor@gmail.com") {
        router.push("/(doctor)/dashboard" as any);
      } else {
        router.push("/(patient)/dashboard" as any);
      }
    }, 1400);
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#f2ece6" />

      <Animated.View
        style={[styles.slideSection, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}
      >
        <Animated.View style={[styles.emojiCard, { transform: [{ scale: emojiScale }] }]}>
          <Text style={styles.emojiText}>{slides[activeSlide].emoji}</Text>
        </Animated.View>

        <Text style={styles.slideDesc}>{slides[activeSlide].desc}</Text>

        <View style={styles.dotsRow}>
          {slides.map((_, i) => (
            <TouchableOpacity key={i} onPress={() => setActiveSlide(i)}>
              <View style={[styles.dot, i === activeSlide && styles.dotActive]} />
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>

      <View style={styles.waveContainer}>
        <View style={styles.wave} />
      </View>

      <Animated.View style={[styles.card, { opacity: cardAnim }]}>
        <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">

          <View style={styles.brandRow}>
            <Text style={styles.brandIcon}>🩺</Text>
            <View>
              <Text style={styles.brandName}>
                Aarogya Seva <Text style={styles.brandAI}>AI</Text>
              </Text>
              <Text style={styles.brandSub}>RURAL HEALTHCARE REIMAGINED</Text>
            </View>
          </View>

          <Text style={styles.label}>Email</Text>
          <View style={styles.inputBox}>
            <Text style={styles.inputIcon}>✉️</Text>
            <TextInput
              style={styles.input}
              placeholder="you@example.com"
              placeholderTextColor="#b0b0b0"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <Text style={styles.label}>Password</Text>
          <View style={styles.inputBox}>
            <Text style={styles.inputIcon}>🔒</Text>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="Password"
              placeholderTextColor="#b0b0b0"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPass}
            />
            <TouchableOpacity onPress={() => setShowPass(!showPass)} style={styles.eyeBtn}>
              <Text style={styles.eyeIcon}>{showPass ? "🙈" : "👁️"}</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.forgotWrap}>
            <Text style={styles.forgotText}>Forgot password?</Text>
          </TouchableOpacity>

          {/* Demo credentials hint */}
          <View style={styles.demoHint}>
            <Text style={styles.demoHintTitle}>🧪 Demo Credentials</Text>
            <Text style={styles.demoHintText}>👤 Patient: any email</Text>
            <Text style={styles.demoHintText}>👨‍⚕️ Doctor: doctor@gmail.com</Text>
            <Text style={styles.demoHintText}>🛡️ Admin: admin@gmail.com</Text>
          </View>

          <TouchableOpacity
            style={[styles.signInBtn, (!email || !password) && styles.signInBtnDisabled]}
            onPress={handleSignIn}
            disabled={!email || !password || loading}
            activeOpacity={0.85}
          >
            <Text style={styles.signInText}>
              {loading ? "Signing in…" : "Sign In"}
            </Text>
          </TouchableOpacity>

          <View style={styles.dividerRow}>
            <View style={styles.divLine} />
            <Text style={styles.divText}>or</Text>
            <View style={styles.divLine} />
          </View>

          <TouchableOpacity style={styles.googleBtn} activeOpacity={0.8}>
            <Text style={styles.googleG}>G</Text>
            <Text style={styles.googleText}>Continue with Google</Text>
          </TouchableOpacity>

          <Text style={styles.footer}>
            ©2025 Aarogya Seva AI.{" "}
            <Text style={styles.footerLink}>T&Cs</Text>
            {" · "}
            <Text style={styles.footerLink}>Privacy Policy</Text>
          </Text>

        </ScrollView>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f2ece6" },
  slideSection: {
    paddingTop: Platform.OS === "ios" ? 60 : 40,
    paddingHorizontal: 28,
    paddingBottom: 16,
    alignItems: "center",
    flex: 0.42,
    justifyContent: "center",
  },
  emojiCard: {
    width: 90, height: 90, borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.7)",
    alignItems: "center", justifyContent: "center",
    marginBottom: 16,
    shadowColor: "#2baa8e",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18, shadowRadius: 20, elevation: 6,
  },
  emojiText: { fontSize: 42 },
  slideDesc: {
    textAlign: "center", fontSize: 14, color: "#555",
    lineHeight: 22, fontWeight: "400", marginBottom: 16, paddingHorizontal: 10,
  },
  dotsRow: { flexDirection: "row", gap: 6, alignItems: "center" },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#ccc", marginHorizontal: 3 },
  dotActive: { width: 22, backgroundColor: "#2baa8e" },
  waveContainer: { height: 30, overflow: "hidden" },
  wave: {
    position: "absolute", bottom: 0, left: -20, right: -20, height: 60,
    backgroundColor: "#fff", borderTopLeftRadius: 40, borderTopRightRadius: 40,
  },
  card: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 24, paddingTop: 4, paddingBottom: 20 },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 22, marginTop: 4 },
  brandIcon: { fontSize: 34 },
  brandName: { fontSize: 20, fontWeight: "700", color: "#111", letterSpacing: 0.2 },
  brandAI: { color: "#2baa8e", fontStyle: "italic" },
  brandSub: { fontSize: 9, letterSpacing: 2, color: "#b0b0b0", fontWeight: "600", marginTop: 3 },
  label: { fontSize: 12, fontWeight: "600", color: "#555", marginBottom: 7 },
  inputBox: {
    flexDirection: "row", alignItems: "center",
    borderWidth: 1.5, borderColor: "#e6e6e6", borderRadius: 13,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === "ios" ? 13 : 10,
    backgroundColor: "#fafafa", marginBottom: 16,
  },
  inputIcon: { fontSize: 17, marginRight: 10 },
  input: { flex: 1, fontSize: 14, color: "#333" },
  eyeBtn: { padding: 4 },
  eyeIcon: { fontSize: 18 },
  forgotWrap: { alignSelf: "flex-end", marginBottom: 20, marginTop: -8 },
  forgotText: { fontSize: 12, color: "#2baa8e", fontWeight: "600" },
  signInBtn: {
    backgroundColor: "#2baa8e", paddingVertical: 15, borderRadius: 14, alignItems: "center",
    shadowColor: "#2baa8e", shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35, shadowRadius: 14, elevation: 6, marginBottom: 6,
  },
  signInBtnDisabled: { opacity: 0.5, elevation: 0, shadowOpacity: 0 },
  signInText: { color: "#fff", fontSize: 16, fontWeight: "700", letterSpacing: 0.3 },
  dividerRow: { flexDirection: "row", alignItems: "center", marginVertical: 16, gap: 10 },
  divLine: { flex: 1, height: 1, backgroundColor: "#eee" },
  divText: { fontSize: 11, color: "#bbb", fontWeight: "500" },
  googleBtn: {
    flexDirection: "row", alignItems: "center", justifyContent: "center",
    gap: 10, paddingVertical: 13, borderRadius: 14,
    borderWidth: 1.5, borderColor: "#e6e6e6", backgroundColor: "#fff", marginBottom: 20,
  },
  googleG: { fontSize: 16, fontWeight: "800", color: "#4285F4" },
  googleText: { fontSize: 14, fontWeight: "600", color: "#333" },
  footer: { textAlign: "center", fontSize: 10, color: "#c0c0c0", lineHeight: 18, marginBottom: 10 },
  footerLink: { color: "#2baa8e", fontWeight: "600" },
  demoHint: {
    backgroundColor: "#f8f4ff", borderRadius: 12, padding: 12,
    marginBottom: 16, borderWidth: 1, borderColor: "#e8e0ff",
  },
  demoHintTitle: { fontSize: 11, fontWeight: "700", color: "#6c63ff", marginBottom: 6 },
  demoHintText: { fontSize: 11, color: "#555", marginBottom: 2, fontWeight: "500" },
});
