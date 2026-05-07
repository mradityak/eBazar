import { Image, StyleSheet, Text, View } from "react-native";
import { COLORS } from "../constants/colors";

export default function FeaturedCard({ item }) {
    return (
        <View style={styles.card}>
            <Image source={{ uri: item.thumbnail }} style={styles.image} />

            <View style={styles.badge}>
                <Text style={{ color: "#fff" }}>Bestseller</Text>
            </View>

            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.price}>${item.price}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.surface,
        borderRadius: 20,
        padding: 10,
        marginTop: 15,
    },
    image: {
        height: 180,
        borderRadius: 15,
    },
    badge: {
        position: "absolute",
        top: 10,
        right: 10,
        backgroundColor: "#000",
        padding: 6,
        borderRadius: 10,
    },
    title: {
        color: COLORS.text,
        marginTop: 10,
    },
    price: {
        color: COLORS.primary,
        fontWeight: "bold",
    },
});