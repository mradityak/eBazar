import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";
import AppSafeAreaView from "../../components/AppSafeAreaView";
import { COLORS } from "../../constants/colors";

export default function Profile() {
    const router = useRouter();

    const [user, setUser] = useState(null);

    useEffect(() => {
        const loadUser = async () => {
            const data = await SecureStore.getItemAsync("user");

            if (data) {
                setUser(JSON.parse(data));
            }
        };

        loadUser();
    }, []);

    const handleLogout = async () => {
        await SecureStore.deleteItemAsync("token");
        await SecureStore.deleteItemAsync("user");

        router.replace("/(auth)/login");
    };

    if (!user) {
        return (
            <View style={styles.loader}>
                <ActivityIndicator color={COLORS.primary} />
            </View>
        );
    }

    return (
        <AppSafeAreaView style={[styles.container, { backgroundColor: COLORS.background }]}>

            {/* PROFILE IMAGE */}
            <Image source={{ uri: user.image }} style={styles.avatar} />

            {/* NAME */}
            <Text style={[styles.name, { color: COLORS.text }]}>
                {user.firstName} {user.lastName}
            </Text>

            {/* USERNAME */}
            <Text style={{ color: COLORS.textLight }}>
                @{user.username}
            </Text>

            {/* EMAIL */}
            <Text style={{ color: COLORS.textLight, marginBottom: 20 }}>
                {user.email}
            </Text>

            {/* CARD */}
            <View style={[styles.card, { backgroundColor: COLORS.surface }]}>
                <Text style={{ color: COLORS.text }}>User ID: {user.id}</Text>
                <Text style={{ color: COLORS.text }}>Gender: {user.gender}</Text>
            </View>

            {/* LOGOUT BUTTON */}
            <TouchableOpacity
                style={[styles.logoutBtn, { backgroundColor: COLORS.error }]}
                onPress={handleLogout}
            >
                <Text style={{ color: COLORS.white, fontWeight: "bold" }}>
                    Logout
                </Text>
            </TouchableOpacity>
        </AppSafeAreaView>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        paddingTop: 60,
    },
    loader: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        marginBottom: 15,
    },
    name: {
        fontSize: 20,
        fontWeight: "bold",
    },
    card: {
        width: "90%",
        padding: 15,
        borderRadius: 10,
        marginTop: 20,
    },
    logoutBtn: {
        marginTop: 30,
        padding: 15,
        borderRadius: 10,
        width: "90%",
        alignItems: "center",
    },
});