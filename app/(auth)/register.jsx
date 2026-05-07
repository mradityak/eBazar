import { useRouter } from "expo-router";
import { useState } from "react";
import {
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

export default function Register() {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");

    const handleRegister = () => {
        if (!name || !email || !password || !confirm) {
            alert("All fields required");
            return;
        }

        if (!email.includes("@")) {
            alert("Invalid email");
            return;
        }

        if (password.length < 6) {
            alert("Password must be 6+ chars");
            return;
        }

        if (password !== confirm) {
            alert("Passwords do not match");
            return;
        }

        // 🔥 dummy success
        alert("Account Created");

        router.replace("/(tabs)");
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
                        Create Account
                    </Text>

                    <Text style={[styles.subtitle, { color: COLORS.textLight }]}>
                        Sign up to get started
                    </Text>

                    {/* INPUTS */}
                    <InputField
                        value={name}
                        onChangeText={setName}
                        placeholder="Full Name"
                    />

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

                    <InputField
                        value={confirm}
                        onChangeText={setConfirm}
                        placeholder="Confirm Password"
                        secure
                    />

                    {/* BUTTON */}
                    <TouchableOpacity
                        style={[styles.button, { backgroundColor: COLORS.primary }]}
                        onPress={handleRegister}
                    >
                        <Text style={[styles.buttonText, { color: COLORS.white }]}>
                            Register
                        </Text>
                    </TouchableOpacity>

                    {/* LOGIN LINK */}
                    <TouchableOpacity onPress={() => router.back()}>
                        <Text style={styles.loginText}>
                            Already have an account? Login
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
    loginText: {
        color: COLORS.primary,
        marginTop: 15,
        textAlign: "center",
    },
});