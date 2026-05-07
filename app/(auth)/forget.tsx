import { useRouter } from "expo-router";
import { useState } from "react";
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
    TouchableWithoutFeedback,
} from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import InputField from "../../components/InputField";
import { COLORS } from "../../constants/colors";

export default function ForgetPassword() {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

    const handleReset = async () => {
        if (!email) {
            alert("Please enter email");
            return;
        }

        if (!email.includes("@")) {
            alert("Invalid email");
            return;
        }

        setLoading(true);

        // 🔥 simulate API call
        setTimeout(() => {
            setLoading(false);
            alert("Reset link sent to your email 📩");
            router.back();
        }, 1500);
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
                            paddingTop: insets.top + 10,
                            paddingBottom: insets.bottom + 10,
                        },
                    ]}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    {/* LOGO */}
                    <Image
                        source={require("../../assets/images/icon.png")}
                        style={styles.logo}
                    />

                    {/* TITLE */}
                    <Text style={[styles.title, { color: COLORS.primary }]}>
                        Forgot Password
                    </Text>

                    <Text style={[styles.subtitle, { color: COLORS.textLight }]}>
                        Enter your email to receive reset link
                    </Text>

                    {/* INPUT */}
                    <InputField
                        value={email}
                        onChangeText={setEmail}
                        placeholder="Email"
                    />

                    {/* BUTTON */}
                    <TouchableOpacity
                        style={[styles.button, { backgroundColor: COLORS.primary }]}
                        onPress={handleReset}
                        disabled={loading}
                    >
                        {loading ? (
                            <ActivityIndicator color={COLORS.white} />
                        ) : (
                            <Text style={[styles.buttonText, { color: COLORS.white }]}>
                                Send Reset Link
                            </Text>
                        )}
                    </TouchableOpacity>

                    {/* BACK TO LOGIN */}
                    <TouchableOpacity onPress={() => router.back()}>
                        <Text style={styles.backText}>Back to Login</Text>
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
        height: 140,
        width: 140,
        borderRadius: 70,
        alignSelf: "center",
        marginBottom: 30,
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
    backText: {
        color: COLORS.primary,
        marginTop: 15,
        textAlign: "center",
    },
});