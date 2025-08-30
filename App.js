import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  BackHandler,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { WebView } from "react-native-webview";

const windowWidth = Dimensions.get("window").width;

// Configuration object for URLs
const config = {
  logisticsUrl: "https://cravii.ng/cravii/api/delivery",
  restaurantUrl: "https://cravii.ng/cravii/api/restaurant",
  investorsUrl: "https://cravii.ng/investor/investor.php",
};

export default function App() {
  const [url, setUrl] = useState(null);

  // Handle Android hardware back button
  useEffect(() => {
    const backAction = () => {
      if (url) {
        setUrl(null); // Return to home screen
        return true; // Prevent default behavior (app exit)
      }
      return false; // Allow default behavior (app exit) when on home screen
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove(); // Cleanup on unmount
  }, [url]);

  return (
    <SafeAreaView style={styles.container}>
      {!url ? (
        <View style={styles.homeContainer}>
          <Text style={styles.title}>🚀 Cravii Pro</Text>
          <Text style={styles.subtitle}>Explore our dashboards</Text>

          <View style={styles.grid}>
            <TouchableOpacity
              style={styles.card}
              onPress={() => setUrl(config.logisticsUrl)}
              accessibilityLabel="Navigate to Logistics page"
            >
              <Text style={styles.icon}>🚚</Text>
              <Text style={styles.cardText}>Logistics</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.card}
              onPress={() => setUrl(config.restaurantUrl)}
              accessibilityLabel="Navigate to Restaurant page"
            >
              <Text style={styles.icon}>🍽️</Text>
              <Text style={styles.cardText}>Restaurant</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.card}
              onPress={() => setUrl(config.investorsUrl)}
              accessibilityLabel="Navigate to Investors page"
            >
              <Text style={styles.icon}>💼</Text>
              <Text style={styles.cardText}>Investors</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setUrl(null)}
            accessibilityLabel="Go back to home screen"
          >
            <Text style={styles.backText}>⬅ Back</Text>
          </TouchableOpacity>
          <WebView
            source={{ uri: url }}
            style={{ flex: 1 }}
            onError={(syntheticEvent) => {
              const { nativeEvent } = syntheticEvent;
              console.warn("WebView error: ", nativeEvent);
            }}
            startInLoadingState={true}
            renderLoading={() => (
              <View style={styles.loadingContainer}>
                <Text style={styles.loadingText}>Loading...</Text>
              </View>
            )}
          />
        </View>
      )}
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  homeContainer: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 36,
    fontWeight: "700",
    color: "#ff5722",
    marginBottom: 12,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 18,
    color: "#fff",
    marginBottom: 48,
    textAlign: "center",
    opacity: 0.8,
  },
  grid: {
    flexDirection: "column",
    alignItems: "center",
    width: "100%",
  },
  card: {
    width: windowWidth * 0.85,
    backgroundColor: "#1a1a1a",
    paddingVertical: 32,
    marginVertical: 16,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "#ff5722",
    elevation: 8,
    shadowColor: "#ff5722",
    shadowOpacity: 0.35,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 8,
  },
  icon: {
    fontSize: 40,
    marginBottom: 12,
  },
  cardText: {
    fontSize: 20,
    fontWeight: "600",
    color: "#fff",
    letterSpacing: 0.5,
  },
  backButton: {
    backgroundColor: "#ff5722",
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#1a1a1a",
  },
  backText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
    letterSpacing: 0.5,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000",
  },
  loadingText: {
    fontSize: 18,
    color: "#fff",
    opacity: 0.8,
  },
});
