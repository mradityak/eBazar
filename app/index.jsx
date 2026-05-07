import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, Text } from "react-native";
import AppSafeAreaView from "../components/AppSafeAreaView";
import { COLORS } from "../constants/colors";

export default function Splash() {
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const token = await SecureStore.getItemAsync("token");

      if (token) {
        router.replace("/(tabs)");
      } else {
        router.replace("/(auth)/login");
      }
    };

    setTimeout(checkAuth, 1000);
  }, []);


  return (
    <AppSafeAreaView
      style={{
        flex: 1,
        backgroundColor: COLORS.background,
        justifyContent: "center",
        alignItems: "center",
      }}
    >

      <Image
        source={require("../assets/images/icon.png")}
        style={styles.logo}
      />


      <Text
        style={{
          color: COLORS.primary,
          fontSize: 28,
          fontWeight: "bold",
        }}
      >
        eBazar
      </Text>

      <ActivityIndicator
        size="large"
        color={COLORS.primary}
        style={{ marginTop: 20 }}
      />
    </AppSafeAreaView>
  );
}

const styles = StyleSheet.create({
  logo: {
    height: 160,
    width: 160,
    borderRadius: 80,
    alignSelf: "center",
    marginBottom: 40,
  },
});