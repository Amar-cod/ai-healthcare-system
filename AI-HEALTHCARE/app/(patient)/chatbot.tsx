

import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
    ActivityIndicator,
    Animated,
    FlatList,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const GEMINI_API_KEY = "AIzaSyCjbX3F3izBJtKpei6fD3Gz87rePrWlH4M";

const SYSTEM_PROMPT = `You are Aarogya AI, a helpful rural healthcare assistant for India. 
You help patients in rural areas with:
- General health questions and symptoms
- Medicine information
- When to see a doctor
- Basic first aid advice
- Health tips in simple language

Always respond in simple, easy-to-understand language. 
If the patient writes in Hindi or Hinglish, respond in Hinglish.
If symptoms are serious, always recommend seeing a doctor immediately.
Keep responses concise and helpful.
Never diagnose serious conditions — always suggest professional medical help for serious issues.`;

type Message = {
  id: string;
  text: string;
  isUser: boolean;
  time: string;
};

const quickQuestions = [
  "Mujhe bukhar hai 🤒",
  "Sar dard ho raha hai",
  "Pet mein dard hai",
  "BP check karna hai",
];

export default function ChatbotScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Namaste! 🙏 Main Aarogya AI hoon. Aapki health se related koi bhi sawaal poochh sakte hain. Main 24/7 available hoon!",
      isUser: false,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const flatListRef = useRef<FlatList>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const sendMessage = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      isUser: true,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-001:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `${SYSTEM_PROMPT}\n\nPatient: ${messageText}`,
                  },
                ],
              },
            ],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 300,
            },
          }),
        }
      );

      const data = await response.json();
      console.log("FULL RESPONSE:", JSON.stringify(data));
      console.log("STATUS:", response.status);
      const aiText =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Maafi chahta hoon, abhi response nahi de pa raha. Thodi der baad try karein.";

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiText,
        isUser: false,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "Network error hai. Internet connection check karein aur dobara try karein. 🙏",
        isUser: false,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const renderMessage = ({ item }: { item: Message }) => (
    <View style={[styles.messageRow, item.isUser && styles.messageRowUser]}>
      {!item.isUser && (
        <View style={styles.aiAvatar}>
          <Text style={styles.aiAvatarText}>🤖</Text>
        </View>
      )}
      <View style={[styles.bubble, item.isUser ? styles.userBubble : styles.aiBubble]}>
        <Text style={[styles.bubbleText, item.isUser && styles.userBubbleText]}>
          {item.text}
        </Text>
        <Text style={[styles.timeText, item.isUser && styles.userTimeText]}>
          {item.time}
        </Text>
      </View>
    </View>
  );

  return (
    <Animated.View style={[styles.root, { opacity: fadeAnim }]}>
      <StatusBar barStyle="light-content" backgroundColor="#2baa8e" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>🤖 Aarogya AI</Text>
          <View style={styles.onlineRow}>
            <View style={styles.onlineDot} />
            <Text style={styles.onlineText}>Online — 24/7</Text>
          </View>
        </View>
        <View style={styles.headerRight} />
      </View>

      {/* Disclaimer */}
      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerText}>
          ⚕️ Yeh AI health tips deta hai — doctor ki jagah nahi le sakta
        </Text>
      </View>

      {/* Messages */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messagesList}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={
            loading ? (
              <View style={styles.typingRow}>
                <View style={styles.aiAvatar}>
                  <Text style={styles.aiAvatarText}>🤖</Text>
                </View>
                <View style={styles.typingBubble}>
                  <ActivityIndicator size="small" color="#2baa8e" />
                  <Text style={styles.typingText}>Soch raha hoon...</Text>
                </View>
              </View>
            ) : null
          }
        />

        {/* Quick Questions */}
        {messages.length <= 1 && (
          <View style={styles.quickWrap}>
            <Text style={styles.quickTitle}>Jaldi poochho:</Text>
            <View style={styles.quickRow}>
              {quickQuestions.map((q, i) => (
                <TouchableOpacity
                  key={i}
                  style={styles.quickChip}
                  onPress={() => sendMessage(q)}
                >
                  <Text style={styles.quickChipText}>{q}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Input */}
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Apna sawaal likhein..."
            placeholderTextColor="#b0b0b0"
            value={input}
            onChangeText={setInput}
            multiline
            maxLength={500}
          />
          <TouchableOpacity
            style={[styles.sendBtn, (!input.trim() || loading) && styles.sendBtnDisabled]}
            onPress={() => sendMessage()}
            disabled={!input.trim() || loading}
          >
            <Text style={styles.sendIcon}>➤</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Animated.View>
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
  onlineRow: { flexDirection: "row", alignItems: "center", gap: 5, marginTop: 3 },
  onlineDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#90ee90" },
  onlineText: { fontSize: 11, color: "rgba(255,255,255,0.85)", fontWeight: "500" },
  headerRight: { width: 36 },

  // ── Disclaimer ──
  disclaimer: {
    backgroundColor: "#fff8ec",
    paddingVertical: 8, paddingHorizontal: 16,
    borderBottomWidth: 1, borderBottomColor: "#f0e8d8",
  },
  disclaimerText: { fontSize: 11, color: "#888", textAlign: "center" },

  // ── Messages ──
  messagesList: { padding: 16, paddingBottom: 8 },
  messageRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: 12,
  },
  messageRowUser: { flexDirection: "row-reverse" },
  aiAvatar: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: "#e8f8f4",
    alignItems: "center", justifyContent: "center",
    marginRight: 8,
  },
  aiAvatarText: { fontSize: 18 },
  bubble: {
    maxWidth: "75%",
    borderRadius: 18,
    padding: 12,
    paddingBottom: 8,
  },
  aiBubble: {
    backgroundColor: "#fff",
    borderBottomLeftRadius: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  userBubble: {
    backgroundColor: "#2baa8e",
    borderBottomRightRadius: 4,
  },
  bubbleText: { fontSize: 14, color: "#333", lineHeight: 20 },
  userBubbleText: { color: "#fff" },
  timeText: { fontSize: 10, color: "#bbb", marginTop: 4, textAlign: "right" },
  userTimeText: { color: "rgba(255,255,255,0.7)" },

  // ── Typing ──
  typingRow: {
    flexDirection: "row", alignItems: "center",
    paddingHorizontal: 16, marginBottom: 8,
  },
  typingBubble: {
    flexDirection: "row", alignItems: "center", gap: 8,
    backgroundColor: "#fff", borderRadius: 18,
    padding: 12, borderBottomLeftRadius: 4,
  },
  typingText: { fontSize: 13, color: "#888" },

  // ── Quick Questions ──
  quickWrap: { paddingHorizontal: 16, paddingBottom: 8 },
  quickTitle: { fontSize: 12, color: "#888", fontWeight: "600", marginBottom: 8 },
  quickRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  quickChip: {
    backgroundColor: "#fff",
    borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8,
    borderWidth: 1.5, borderColor: "#2baa8e",
  },
  quickChipText: { fontSize: 12, color: "#2baa8e", fontWeight: "600" },

  // ── Input ──
  inputRow: {
    flexDirection: "row", alignItems: "flex-end",
    padding: 12, paddingBottom: Platform.OS === "ios" ? 28 : 12,
    backgroundColor: "#fff",
    borderTopWidth: 1, borderTopColor: "#f0f0f0",
    gap: 10,
  },
  input: {
    flex: 1, backgroundColor: "#f5f5f5",
    borderRadius: 24, paddingHorizontal: 16,
    paddingVertical: 10, fontSize: 14, color: "#333",
    maxHeight: 100,
  },
  sendBtn: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: "#2baa8e",
    alignItems: "center", justifyContent: "center",
  },
  sendBtnDisabled: { backgroundColor: "#ccc" },
  sendIcon: { color: "#fff", fontSize: 18 },
});
