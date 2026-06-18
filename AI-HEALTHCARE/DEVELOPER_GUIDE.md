# 🚀 Developer Quick Reference - AI Rural Healthcare System

## Critical Information for Next Developer

### 🔴 URGENT FIXES NEEDED (DO FIRST!)

1. **API Key Exposed** (Line 9, chatbot.tsx)
   ```typescript
   // ❌ CURRENT: const GEMINI_API_KEY = "AIzaSyCjbX3F3izBJtKpei6fD3Gz87rePrWlH4M";
   // ✅ FIX: Move to backend, hide from frontend code
   ```

2. **No Real Authentication**
   - Login accepts any email/password
   - Fix: Implement JWT + backend user management

3. **Mock Data Everywhere**
   - All appointments, doctors, medicines, reports are hardcoded
   - Fix: Connect to database/API

---

## Project Quick Facts

| Property | Value |
|----------|-------|
| **Project Type** | React Native + Expo |
| **Language** | TypeScript |
| **Main Entry** | `app/index.tsx` → LoginScreen |
| **Routing** | Expo Router (file-based) |
| **Primary Feature** | Mobile app for rural healthcare |
| **Core Users** | Patients in rural India |
| **Status** | Prototype (40% complete) |
| **Time to Production** | 4-6 months (with full team) |

---

## Key Routes/Screens

```
/ (root)
├── Login
└── /(patient)/ [PROTECTED]
    ├── /dashboard (home)
    ├── /appointments (list, book, cancel)
    ├── /bookTest (multi-step booking)
    ├── /chatbot (AI consultation - REAL API)
    ├── /doctorList (doctor discovery)
    ├── /medicines (catalog & shopping)
    ├── /reports (health records)
    └── /profile (user info)
```

---

## Feature Implementation Status

| Feature | Status | Code Location | Notes |
|---------|--------|---------------|-------|
| **Login** | Mock | `app/LoginScreen.tsx` | Accepts any credentials |
| **Dashboard** | UI Only | `app/(patient)/dashboard.tsx` | Hardcoded data |
| **Appointments** | UI Only | `app/(patient)/appointments.tsx` | No backend |
| **Book Test** | UI Only | `app/(patient)/bookTest.tsx` | Multi-step works, no API |
| **AI Chatbot** | REAL ✅ | `app/(patient)/chatbot.tsx` | Uses Gemini API (key exposed) |
| **Doctor List** | UI Only | `app/(patient)/doctorList.tsx` | Hardcoded doctors |
| **Medicines** | UI Only | `app/(patient)/medicines.tsx` | Cart works, no checkout |
| **Reports** | UI Only | `app/(patient)/reports.tsx` | Mock health records |
| **Profile** | UI Only | `app/(patient)/profile.tsx` | Read-only data |

---

## Code Structure Patterns

### 1. Every Screen Follows This Pattern:
```typescript
// Imports
import { useState, useRef, useEffect } from "react";
import { router } from "expo-router";
import { View, Text, StyleSheet, Animated, ... } from "react-native";

// Constants (hardcoded data)
const data = [
  { id: 1, name: "Item", ... },
];

// Component
export default function ScreenName() {
  // Animation setup
  const fadeAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.parallel([...]).start();
  }, []);
  
  // Render
  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#2baa8e" />
      {/* Content */}
    </View>
  );
}

// Styles
const styles = StyleSheet.create({...});
```

### 2. Navigation Pattern:
```typescript
// Go back
<TouchableOpacity onPress={() => router.back()}>
  <Text>←</Text>
</TouchableOpacity>

// Navigate to screen
<TouchableOpacity onPress={() => router.push("/(patient)/dashboard")}>
  <Text>Go Dashboard</Text>
</TouchableOpacity>
```

### 3. State Management:
```typescript
// Simple useState for local state
const [activeTab, setActiveTab] = useState("Upcoming");
const [filtered, setFiltered] = useState([]);

// Filtering pattern
const filtered = data.filter(item => 
  item.status === activeTab && item.name.includes(search)
);
```

---

## Critical Data Models (To Be Created in DB)

```typescript
// User
{
  _id: ObjectId,
  email: string,
  password: string (hashed),
  phone: string,
  name: string,
  age: number,
  bloodGroup: string,
  gender: string,
  address: string,
  createdAt: Date,
  updatedAt: Date
}

// Appointment
{
  _id: ObjectId,
  userId: ObjectId (ref),
  doctorId: ObjectId (ref),
  date: Date,
  time: string,
  type: "Video Call" | "In-Person",
  fee: number,
  status: "Upcoming" | "Completed" | "Cancelled",
  createdAt: Date
}

// Test
{
  _id: ObjectId,
  name: string,
  category: string,
  price: number,
  reportTime: string,
  description: string
}

// TestBooking
{
  _id: ObjectId,
  userId: ObjectId (ref),
  testId: ObjectId (ref),
  collectionType: "home" | "lab",
  date: Date,
  time: string,
  status: "Pending" | "Completed",
  result: JSON,
  createdAt: Date
}

// Medicine
{
  _id: ObjectId,
  name: string,
  brand: string,
  category: string,
  price: number,
  quantity: number,
  inStock: boolean,
  requiresPrescription: boolean
}

// MedicineOrder
{
  _id: ObjectId,
  userId: ObjectId (ref),
  medicines: [{ medicineId, qty, price }],
  totalPrice: number,
  deliveryDate: Date,
  status: "Pending" | "Shipped" | "Delivered",
  paymentId: string,
  createdAt: Date
}

// ChatConversation
{
  _id: ObjectId,
  userId: ObjectId (ref),
  messages: [
    { role: "user", content: string, timestamp: Date },
    { role: "assistant", content: string, timestamp: Date }
  ],
  createdAt: Date
}

// HealthReport
{
  _id: ObjectId,
  userId: ObjectId (ref),
  name: string,
  category: string,
  date: Date,
  doctorId: ObjectId (ref),
  labId: ObjectId (ref),
  results: JSON,
  status: "Normal" | "High" | "Low",
  fileUrl: string (S3)
}

// Doctor
{
  _id: ObjectId,
  name: string,
  email: string,
  phone: string,
  specialization: string,
  degree: string,
  experience: number,
  languages: [string],
  consultationFee: number,
  availability: [
    { day: string, startTime: string, endTime: string }
  ],
  verified: boolean,
  active: boolean
}

// Lab
{
  _id: ObjectId,
  name: string,
  email: string,
  phone: string,
  address: string,
  tests: [ObjectId],
  accredited: boolean,
  active: boolean
}

// Payment
{
  _id: ObjectId,
  userId: ObjectId (ref),
  orderId: string,
  amount: number,
  method: "razorpay" | "upi" | "card",
  status: "pending" | "success" | "failed",
  transactionId: string,
  createdAt: Date
}
```

---

## Dependencies to Know

```json
{
  "react": "19.1.0",
  "react-native": "0.81.5",
  "expo": "54.0.33",
  "expo-router": "6.0.23",
  "react-native-reanimated": "4.1.1",
  "typescript": "5.9.2"
}
```

---

## Important Hardcoded Values

| Component | Value | Location |
|-----------|-------|----------|
| Gemini API Key | `AIzaSyCjbX3F3izBJtKpei6fD3Gz87rePrWlH4M` | `chatbot.tsx:9` |
| Primary Color | `#2baa8e` | All stylesheets |
| Max Chat Tokens | `300` | `chatbot.tsx:50` |
| Chat Temperature | `0.7` | `chatbot.tsx:48` |
| Mock User Name | `"Amar Ji"` | `dashboard.tsx:4` |
| Mock User Email | `"lora@gmail.com"` | `profile.tsx:14` |

---

## Testing the App

### Development Mode
```bash
npm install
npx expo start

# Options:
# - Press 's' for web
# - Press 'a' for Android
# - Press 'i' for iOS
```

### Building APK (Android)
```bash
eas build --platform android
```

### Building for iOS
```bash
eas build --platform ios
```

---

## What Works ✅

1. UI/UX - Professional animations, smooth navigation
2. AI Chatbot - Real integration with Gemini API
3. Responsive Design - Works on all device sizes
4. Multi-step Forms - Test booking works smoothly
5. Search & Filter - All listing screens have search

---

## What Doesn't Work ❌

1. Authentication - Mock login only
2. Data Persistence - Resets on app close
3. Appointments - Can't actually book
4. Medicines - Can't actually order
5. Payments - No payment system
6. Doctor Calls - Video call buttons non-functional
7. Reports - Can't download
8. Prescriptions - Upload button doesn't work

---

## Security Issues to Fix

1. **API Key Hardcoded** - Move to secure backend
2. **No HTTPS Validation** - Add certificate pinning
3. **No Encryption** - Data should be encrypted at rest
4. **Session Hijacking** - Implement secure token storage
5. **SQL Injection** - Use parameterized queries in backend
6. **No Rate Limiting** - Add per-user API limits

---

## Performance Optimizations Needed

1. Lazy load medicine/test list (only show 20 at a time)
2. Memoize filtered results with `useMemo`
3. Use `FlatList` instead of `ScrollView` for large lists
4. Cache API responses locally
5. Implement image optimization
6. Code splitting for faster app startup

---

## Next Developer Checklist

- [ ] Read PROJECT_ANALYSIS.md completely
- [ ] Run app locally (`npm install` → `expo start`)
- [ ] Test AI chatbot (open chatbot.tsx and check API calls)
- [ ] Review authentication flow (LoginScreen.tsx)
- [ ] Understand hardcoded data structure
- [ ] Plan database schema (use provided models)
- [ ] Set up Node.js backend project
- [ ] Create API endpoints for each feature
- [ ] Connect frontend to backend APIs
- [ ] Implement real authentication
- [ ] Add payment integration
- [ ] Security audit
- [ ] Prepare for production

---

## Common Questions

**Q: How do I change the app name?**
A: Edit `app.json` → `expo.name`

**Q: How do I add a new screen?**
A: Create file in `app/(patient)/screenname.tsx` with Stack export

**Q: How do I integrate real backend?**
A: Replace all `hardcoded data` with `fetch()` calls to your backend API

**Q: Where do I hide the API key?**
A: Move Gemini API calls to backend, frontend only calls backend endpoint

**Q: How do I add new languages?**
A: Create `constants/strings.ts` with language files, use i18n library

**Q: How do I test on actual phone?**
A: Download Expo Go app, scan QR code from `expo start`

---

## Resources

- **Expo Docs:** https://docs.expo.dev
- **React Native:** https://reactnative.dev
- **TypeScript:** https://www.typescriptlang.org
- **Google Gemini API:** https://ai.google.dev
- **Razorpay Integration:** https://razorpay.com/docs
- **MongoDB Guide:** https://docs.mongodb.com

---

## Emergency Contacts / Support

If stuck on:
- **Frontend UI Issues:** Check StyleSheet, Dimensions API
- **Navigation Issues:** Check route naming in `_layout.tsx`
- **API Issues:** Log response in console, check network tab
- **Performance Issues:** Use React DevTools Profiler
- **TypeScript Errors:** Check type definitions, hover for hints

---

**Created:** May 2026  
**For:** Next Developer Taking Over Project  
**Status:** Ready for Backend Development
