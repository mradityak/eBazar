import { Text } from "react-native";
import AppSafeAreaView from "../../components/AppSafeAreaView";
import { COLORS } from "../../constants/colors";


export default function Explore() {
    return (

        <AppSafeAreaView style={{ flex: 1, backgroundColor: COLORS.background, justifyContent: "center", alignItems: "center" }}>
            <Text style={{ color: COLORS.text }}>Explore</Text>
        </AppSafeAreaView>
    );
}