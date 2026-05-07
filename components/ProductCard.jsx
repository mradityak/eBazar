import { Image, StyleSheet, Text, View } from "react-native";
import { COLORS } from "../constants/colors";

export default function ProductCard({ item }) {
    return (
        <View style={styles.card}>
            <Image source={{ uri: item.thumbnail }} style={styles.image} />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.price}>${item.price}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        width: 140,
        backgroundColor: COLORS.surface,
        borderRadius: 15,
        padding: 10,
        marginRight: 10,
    },
    image: {
        height: 100,
        borderRadius: 10,
    },
    title: {
        color: COLORS.text,
        marginTop: 5,
    },
    price: {
        color: COLORS.primary,
        fontWeight: "bold",
    },
});