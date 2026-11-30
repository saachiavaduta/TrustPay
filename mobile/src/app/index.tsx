
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  checkApiHealth,
  HealthResponse,
} from "@/constants/api";

export default function HomeScreen() {
  const [loading, setLoading] = useState(false);
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [error, setError] = useState("");

  const handleConnectionTest = async () => {
    setLoading(true);
    setHealth(null);
    setError("");

    try {
      const result = await checkApiHealth();
      setHealth(result);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to connect"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>T</Text>
        </View>

        <Text style={styles.title}>TrustPay</Text>
        <Text style={styles.tagline}>
          Create. Deliver. Get Paid.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Backend Connection</Text>

          <Text style={styles.description}>
            Connect your TrustPay mobile app to the backend.
          </Text>

          <View style={styles.statusContainer}>
            <View
              style={[
                styles.statusDot,
                {
                  backgroundColor: health
                    ? "#16A34A"
                    : error
                      ? "#DC2626"
                      : "#D97706",
                },
              ]}
            />
            <Text style={styles.statusText}>
              {health
                ? "Connected"
                : error
                  ? "Connection failed"
                  : "Not tested yet"}
            </Text>
          </View>

          <Pressable
            style={styles.button}
            onPress={handleConnectionTest}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonText}>
                Test Backend Connection
              </Text>
            )}
          </Pressable>

          {health && (
            <View style={styles.resultBox}>
              <Text style={styles.successTitle}>
                Connection Successful!
              </Text>
              <Text style={styles.resultText}>
                {health.message}
              </Text>
              <Text style={styles.resultText}>
                Status: {health.status || "Healthy"}
              </Text>
            </View>
          )}

          {error !== "" && (
            <View style={styles.errorBox}>
              <Text style={styles.errorTitle}>
                Connection Error
              </Text>
              <Text style={styles.resultText}>{error}</Text>
            </View>
          )}
        </View>

        <Text style={styles.footer}>
          TrustPay 2.0 · Secure Payments Platform
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6FA",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  logoContainer: {
    width: 68,
    height: 68,
    borderRadius: 20,
    backgroundColor: "#172554",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },
  logo: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#172554",
  },
  tagline: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 6,
    marginBottom: 32,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#FFFFFF",
    padding: 24,
    borderRadius: 20,
    shadowColor: "#000000",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#172554",
  },
  description: {
    fontSize: 14,
    color: "#64748B",
    lineHeight: 22,
    marginTop: 10,
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 24,
    marginBottom: 20,
    gap: 9,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  statusText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#334155",
  },
  button: {
    backgroundColor: "#172554",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },
  resultBox: {
    marginTop: 20,
    padding: 14,
    backgroundColor: "#F0FDF4",
    borderRadius: 12,
  },
  successTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#15803D",
    marginBottom: 6,
  },
  errorBox: {
    marginTop: 20,
    padding: 14,
    backgroundColor: "#FEF2F2",
    borderRadius: 12,
  },
  errorTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#DC2626",
    marginBottom: 6,
  },
  resultText: {
    fontSize: 13,
    color: "#475569",
    lineHeight: 21,
  },
  footer: {
    marginTop: 32,
    color: "#94A3B8",
    fontSize: 11,
  },
});
