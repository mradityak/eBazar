import { useRouter } from "expo-router";
import { useState } from "react";

import * as SecureStore from "expo-secure-store";
import {
    ActivityIndicator,
    Image,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import InputField from "../../components/InputField";
import { COLORS } from "../../constants/colors";
import { loginUser } from "../../features/auth/api";

export default function Login() {
    const router = useRouter();
    const insets = useSafeAreaInsets(); // 🔥 important

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);


    const handleLogin = async () => {
        if (!email || !password) {
            alert("Enter email and password");
            return;
        }

        try {
            setLoading(true);

            const res = await loginUser({
                username: email, // 👈 important
                password,
            });



            await SecureStore.setItemAsync("token", res.accessToken);
            await SecureStore.setItemAsync("user", JSON.stringify(res));

            router.replace("/(tabs)");
        } catch (error) {
            // console.log("ERROR:", error?.response?.data);
            alert(error?.response?.data?.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: COLORS.background }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <ScrollView
                    contentContainerStyle={[
                        styles.container,
                        {
                            paddingTop: insets.top + 10,     // 🔥 notch safe
                            paddingBottom: insets.bottom + 10,
                        },
                    ]}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >

                    <Image
                        source={require("../../assets/images/icon.png")}
                        style={styles.logo}
                    />


                    <Text style={[styles.title, { color: COLORS.primary }]}>
                        Welcome Back
                    </Text>

                    <Text style={[styles.subtitle, { color: COLORS.textLight }]}>
                        Login to continue
                    </Text>


                    <InputField
                        value={email}
                        onChangeText={setEmail}
                        placeholder="Email"
                    />

                    <InputField
                        value={password}
                        onChangeText={setPassword}
                        placeholder="Password"
                        secure
                    />


                    <TouchableOpacity onPress={() => router.push("/(auth)/forget")}>
                        <Text style={styles.forgotText}>Forgot Password</Text>
                    </TouchableOpacity>


                    {/* <TouchableOpacity
                        style={[styles.button, { backgroundColor: COLORS.primary }]}
                        onPress={handleLogin}
                    >
                        <Text style={[styles.buttonText, { color: COLORS.white }]}>
                            Login
                        </Text>
                    </TouchableOpacity> */}
                    <TouchableOpacity
                        style={[styles.button, { backgroundColor: COLORS.primary }]}
                        onPress={handleLogin}
                        disabled={loading}
                    >
                        {loading ? (
                            <ActivityIndicator color={COLORS.white} />
                        ) : (
                            <Text style={[styles.buttonText, { color: COLORS.white }]}>
                                Login
                            </Text>
                        )}
                    </TouchableOpacity>


                    <TouchableOpacity onPress={() => router.push("/(auth)/register")}>
                        <Text style={styles.registerText}>
                            Don't have an account? Register
                        </Text>
                    </TouchableOpacity>
                </ScrollView>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    );
}


const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        justifyContent: "center",
        padding: 20,
    },
    logo: {
        height: 160,
        width: 160,
        borderRadius: 80,
        alignSelf: "center",
        marginBottom: 40,
    },
    title: {
        fontSize: 26,
        fontWeight: "bold",
    },
    subtitle: {
        marginBottom: 25,
    },
    button: {
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 10,
    },
    buttonText: {
        fontWeight: "bold",
    },
    forgotText: {
        color: COLORS.error,
        textAlign: "right",
        marginBottom: 15,
    },
    registerText: {
        color: COLORS.primary,
        marginTop: 15,
        textAlign: "center",
    },
});