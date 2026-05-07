import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { COLORS } from "../constants/colors";

const tabs = ["New arrivals", "Popular", "Daypacks", "Outdoor"];

export default function CategoryTabs({ active, setActive }) {
    return (
        <View style={styles.container}>
            {tabs.map((tab) => (
                <TouchableOpacity key={tab} onPress={() => setActive(tab)}>
                    <Text
                        style={[
                            styles.tab,
                            active === tab && styles.activeTab,
                        ]}
                    >
                        {tab}
                    </Text>
                </TouchableOpacity>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        marginTop: 10,
    },
    tab: {
        marginRight: 15,
        color: COLORS.border,
    },
    activeTab: {
        color: COLORS.surface,
        fontWeight: "bold",
        borderBottomWidth: 2,
        borderBottomColor: COLORS.primary,
    },
});