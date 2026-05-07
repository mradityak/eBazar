import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";

import AppSafeAreaView from "../../components/AppSafeAreaView";
import { COLORS } from "../../constants/colors";
import { getProductById } from "../../features/products/api";

export default function ProductDetails() {
    const { id } = useLocalSearchParams();

    const [product, setProduct] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            const res = await getProductById(id);
            setProduct(res);
        };

        fetchProduct();
    }, []);

    if (!product) return null;

    return (
        <AppSafeAreaView scroll>
            <View style={styles.container}>
                <Image source={{ uri: product.thumbnail }} style={styles.image} />

                <Text style={styles.title}>{product.title}</Text>
                <Text style={styles.price}>${product.price}</Text>

                <Text style={styles.desc}>{product.description}</Text>
            </View>
        </AppSafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
    },
    image: {
        height: 300,
        borderRadius: 20,
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        color: COLORS.text,
        marginTop: 15,
    },
    price: {
        color: COLORS.primary,
        fontSize: 18,
    },
    tags: {
        flexDirection: "row",
        marginVertical: 10,
    },
    tag: {
        backgroundColor: COLORS.surface,
        color: COLORS.text,
        padding: 8,
        borderRadius: 10,
        marginRight: 8,
    },
    desc: {
        color: COLORS.textLight,
    },
});