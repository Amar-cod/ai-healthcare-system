// ========================================
// FILE: app/(patient)/medicines.tsx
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
  TextInput,
  Alert,
} from "react-native";

const categories = ["All", "Tablet", "Syrup", "Injection", "Drops", "Cream"];

const medicines = [
  {
    id: 1,
    name: "Paracetamol 500mg",
    category: "Tablet",
    brand: "Calpol",
    use: "Bukhar, Dard",
    price: "₹32",
    qty: "15 tablets",
    emoji: "💊",
    prescribed: true,
    inStock: true,
  },
  {
    id: 2,
    name: "Amoxicillin 250mg",
    category: "Tablet",
    brand: "Mox",
    use: "Infection, Bacterial",
    price: "₹85",
    qty: "10 capsules",
    emoji: "💊",
    prescribed: true,
    inStock: true,
  },
  {
    id: 3,
    name: "Azithromycin 500mg",
    category: "Tablet",
    brand: "Azee",
    use: "Chest Infection",
    price: "₹120",
    qty: "5 tablets",
    emoji: "💊",
    prescribed: false,
    inStock: true,
  },
  {
    id: 4,
    name: "Cough Syrup",
    category: "Syrup",
    brand: "Benadryl",
    use: "Khansi, Gala Dard",
    price: "₹95",
    qty: "100ml",
    emoji: "🍶",
    prescribed: false,
    inStock: true,
  },
  {
    id: 5,
    name: "Vitamin D3 Drops",
    category: "Drops",
    brand: "Uprise D3",
    use: "Vitamin D Deficiency",
    price: "₹180",
    qty: "30ml",
    emoji: "💧",
    prescribed: true,
    inStock: false,
  },
  {
    id: 6,
    name: "Metformin 500mg",
    category: "Tablet",
    brand: "Glycomet",
    use: "Diabetes, Sugar",
    price: "₹45",
    qty: "20 tablets",
    emoji: "💊",
    prescribed: true,
    inStock: true,
  },
  {
    id: 7,
    name: "Antacid Syrup",
    category: "Syrup",
    brand: "Digene",
    use: "Acidity, Pet Dard",
    price: "₹65",
    qty: "200ml",
    emoji: "🍶",
    prescribed: false,
    inStock: true,
  },
  {
    id: 8,
    name: "Betadine Cream",
    category: "Cream",
    brand: "Betadine",
    use: "Wound, Infection",
    price: "₹55",
    qty: "20g",
    emoji: "🧴",
    prescribed: false,
    inStock: true,
  },
];

export default function MedicinesScreen() {
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState("All");
  const [showPrescribed, setShowPrescribed] = useState(false);
  const [cart, setCart] = useState<number[]>([]);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 60, friction: 8, useNativeDriver: true }),
    ]).start();
  }, []);

  const filtered = medicines.filter((m) => {
    const matchSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.brand.toLowerCase().includes(search.toLowerCase()) ||
      m.use.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCat === "All" || m.category === selectedCat;
    const matchPrescribed = showPrescribed ? m.prescribed : true;
    return matchSearch && matchCat && matchPrescribed;
  });

  const toggleCart = (id: number) => {
    if (cart.includes(id)) {
      setCart(cart.filter((c) => c !== id));
    } else {
      setCart([...cart, id]);
    }
  };

  const handleOrder = () => {
    if (cart.length === 0) {
      Alert.alert("Cart Empty!", "Pehle koi medicine add karein.");
      return;
    }
    const cartItems = medicines.filter((m) => cart.includes(m.id));
    const total = cartItems.reduce((sum, m) => {
      return sum + parseInt(m.price.replace("₹", ""));
    }, 0);

    Alert.alert(
      "🛒 Order Confirm",
      `${cart.length} medicines\nTotal: ₹${total}\n\nGhar pe delivery 2-3 din mein!`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Order Karo",
          onPress: () => {
            setCart([]);
            Alert.alert("✅ Order Placed!", "Aapka order place ho gaya. 2-3 din mein delivery hogi!");
          },
        },
      ]
    );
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
          <Text style={styles.headerTitle}>💊 Medicines</Text>
          <Text style={styles.headerSub}>Online order karein ghar baithe</Text>
        </View>
        {/* Cart button */}
        <TouchableOpacity style={styles.cartBtn} onPress={handleOrder}>
          <Text style={styles.cartEmoji}>🛒</Text>
          {cart.length > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cart.length}</Text>
            </View>
          )}
        </TouchableOpacity>
      </Animated.View>

      {/* Search */}
      <Animated.View style={[styles.searchWrap, { opacity: fadeAnim }]}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Medicine ya bimari search karein..."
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

        {/* Prescribed toggle */}
        <TouchableOpacity
          style={styles.toggleRow}
          onPress={() => setShowPrescribed(!showPrescribed)}
        >
          <View style={[styles.toggle, showPrescribed && styles.toggleActive]}>
            <View style={[styles.toggleDot, showPrescribed && styles.toggleDotActive]} />
          </View>
          <Text style={styles.toggleText}>📋 Prescribed Medicines Only</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Medicine List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {/* Prescription Banner */}
        <Animated.View style={[styles.prescriptionBanner, { opacity: fadeAnim }]}>
          <Text style={styles.bannerEmoji}>📋</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerTitle}>Doctor ki prescription hai?</Text>
            <Text style={styles.bannerSub}>Prescribed medicines easily order karein</Text>
          </View>
          <TouchableOpacity style={styles.bannerBtn}>
            <Text style={styles.bannerBtnText}>Upload</Text>
          </TouchableOpacity>
        </Animated.View>

        {filtered.length === 0 ? (
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyEmoji}>💊</Text>
            <Text style={styles.emptyText}>Koi medicine nahi mili</Text>
            <Text style={styles.emptySub}>Search ya filter change karein</Text>
          </View>
        ) : (
          filtered.map((med) => (
            <Animated.View
              key={med.id}
              style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
            >
              <View style={[styles.medCard, !med.inStock && styles.medCardOutOfStock]}>
                {/* Prescribed badge */}
                {med.prescribed && (
                  <View style={styles.prescribedBadge}>
                    <Text style={styles.prescribedText}>📋 Prescribed</Text>
                  </View>
                )}

                <View style={styles.cardTop}>
                  <View style={styles.medEmojiWrap}>
                    <Text style={styles.medEmoji}>{med.emoji}</Text>
                  </View>
                  <View style={styles.medInfo}>
                    <Text style={styles.medName}>{med.name}</Text>
                    <Text style={styles.medBrand}>Brand: {med.brand}</Text>
                    <Text style={styles.medUse}>✅ {med.use}</Text>
                    <Text style={styles.medQty}>📦 {med.qty}</Text>
                  </View>
                  <View style={styles.medRight}>
                    <Text style={styles.medPrice}>{med.price}</Text>
                    {!med.inStock && (
                      <Text style={styles.outOfStock}>Out of Stock</Text>
                    )}
                  </View>
                </View>

                <TouchableOpacity
                  style={[
                    styles.addBtn,
                    cart.includes(med.id) && styles.addBtnActive,
                    !med.inStock && styles.addBtnDisabled,
                  ]}
                  onPress={() => med.inStock && toggleCart(med.id)}
                  disabled={!med.inStock}
                  activeOpacity={0.85}
                >
                  <Text style={[
                    styles.addBtnText,
                    cart.includes(med.id) && styles.addBtnTextActive,
                  ]}>
                    {!med.inStock
                      ? "❌ Out of Stock"
                      : cart.includes(med.id)
                      ? "✓ Cart mein hai"
                      : "+ Cart mein Daalo"}
                  </Text>
                </TouchableOpacity>
              </View>
            </Animated.View>
          ))
        )}
      </ScrollView>

      {/* Bottom Order Button */}
      {cart.length > 0 && (
        <TouchableOpacity style={styles.orderBtn} onPress={handleOrder} activeOpacity={0.85}>
          <Text style={styles.orderBtnText}>
            🛒 Order Karo — {cart.length} items
          </Text>
        </TouchableOpacity>
      )}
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
  cartBtn: { position: "relative", padding: 4 },
  cartEmoji: { fontSize: 26 },
  cartBadge: {
    position: "absolute", top: 0, right: 0,
    backgroundColor: "#f4a261", borderRadius: 10,
    width: 18, height: 18, alignItems: "center", justifyContent: "center",
  },
  cartBadgeText: { color: "#fff", fontSize: 10, fontWeight: "800" },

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
  catRow: { paddingHorizontal: 14, paddingBottom: 10, gap: 8 },
  catChip: {
    paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: 20, backgroundColor: "#fff",
    borderWidth: 1.5, borderColor: "#e0e0e0",
  },
  catChipActive: { backgroundColor: "#2baa8e", borderColor: "#2baa8e" },
  catText: { fontSize: 12, color: "#666", fontWeight: "600" },
  catTextActive: { color: "#fff" },
  toggleRow: {
    flexDirection: "row", alignItems: "center",
    paddingHorizontal: 16, marginBottom: 8, gap: 10,
  },
  toggle: {
    width: 40, height: 22, borderRadius: 11,
    backgroundColor: "#ddd", justifyContent: "center", padding: 2,
  },
  toggleActive: { backgroundColor: "#2baa8e" },
  toggleDot: { width: 18, height: 18, borderRadius: 9, backgroundColor: "#fff" },
  toggleDotActive: { alignSelf: "flex-end" },
  toggleText: { fontSize: 13, color: "#555", fontWeight: "600" },

  // ── List ──
  list: { paddingHorizontal: 14, paddingBottom: 100 },

  // ── Prescription Banner ──
  prescriptionBanner: {
    backgroundColor: "#fff8ec", borderRadius: 16,
    padding: 14, flexDirection: "row",
    alignItems: "center", gap: 10, marginBottom: 14,
    borderLeftWidth: 4, borderLeftColor: "#f4a261",
  },
  bannerEmoji: { fontSize: 28 },
  bannerTitle: { fontSize: 13, fontWeight: "700", color: "#222" },
  bannerSub: { fontSize: 11, color: "#888", marginTop: 2 },
  bannerBtn: {
    backgroundColor: "#f4a261", paddingHorizontal: 14,
    paddingVertical: 8, borderRadius: 10,
  },
  bannerBtnText: { color: "#fff", fontSize: 12, fontWeight: "700" },

  // ── Medicine Card ──
  medCard: {
    backgroundColor: "#fff", borderRadius: 18,
    padding: 14, marginBottom: 12,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 10, elevation: 4,
  },
  medCardOutOfStock: { opacity: 0.6 },
  prescribedBadge: {
    backgroundColor: "#e8f8f4", alignSelf: "flex-start",
    paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: 8, marginBottom: 10,
  },
  prescribedText: { fontSize: 10, color: "#2baa8e", fontWeight: "700" },
  cardTop: { flexDirection: "row", marginBottom: 12 },
  medEmojiWrap: {
    width: 52, height: 52, borderRadius: 14,
    backgroundColor: "#f0faf7",
    alignItems: "center", justifyContent: "center",
    marginRight: 12,
  },
  medEmoji: { fontSize: 28 },
  medInfo: { flex: 1 },
  medName: { fontSize: 14, fontWeight: "800", color: "#111" },
  medBrand: { fontSize: 11, color: "#888", marginTop: 2 },
  medUse: { fontSize: 11, color: "#2baa8e", marginTop: 3, fontWeight: "600" },
  medQty: { fontSize: 11, color: "#888", marginTop: 2 },
  medRight: { alignItems: "flex-end" },
  medPrice: { fontSize: 16, fontWeight: "800", color: "#2baa8e" },
  outOfStock: { fontSize: 10, color: "#e74c3c", fontWeight: "700", marginTop: 4 },

  // ── Add Button ──
  addBtn: {
    backgroundColor: "#f0faf7", paddingVertical: 10,
    borderRadius: 10, alignItems: "center",
    borderWidth: 1.5, borderColor: "#2baa8e",
  },
  addBtnActive: { backgroundColor: "#2baa8e" },
  addBtnDisabled: { backgroundColor: "#f5f5f5", borderColor: "#e0e0e0" },
  addBtnText: { fontSize: 13, color: "#2baa8e", fontWeight: "700" },
  addBtnTextActive: { color: "#fff" },

  // ── Empty ──
  emptyWrap: { alignItems: "center", paddingTop: 60 },
  emptyEmoji: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 16, fontWeight: "700", color: "#333" },
  emptySub: { fontSize: 13, color: "#888", marginTop: 4 },

  // ── Order Button ──
  orderBtn: {
    position: "absolute", bottom: 20, left: 20, right: 20,
    backgroundColor: "#2baa8e", paddingVertical: 16,
    borderRadius: 16, alignItems: "center",
    shadowColor: "#2baa8e", shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4, shadowRadius: 12, elevation: 8,
  },
  orderBtnText: { color: "#fff", fontSize: 16, fontWeight: "800" },
});
