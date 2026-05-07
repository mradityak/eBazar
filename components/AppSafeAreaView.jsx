import { StatusBar } from "expo-status-bar";
import { Platform, ScrollView, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS } from "../constants/colors";

export default function AppSafeAreaView({
    children,
    style,
    scroll = false,
}) {
    const insets = useSafeAreaInsets();

    const Container = scroll ? ScrollView : View;

    return (
        <SafeAreaView
            style={{
                flex: 1,
                backgroundColor: COLORS.background,
            }}
        >
            {/* 🔥 StatusBar */}
            <StatusBar style="light" />

            <Container
                style={[
                    {
                        flex: 1,
                        paddingTop: Platform.OS === "android" ? insets.top : 0,
                        paddingBottom: insets.bottom,
                    },
                    style,
                ]}
                contentContainerStyle={scroll ? { flexGrow: 1 } : undefined}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                {children}
            </Container>
        </SafeAreaView>
    );
}