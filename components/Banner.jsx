import { useEffect, useState } from "react";
import { ActivityIndicator, Image, StyleSheet, View } from "react-native";
import { COLORS } from "../constants/colors";
import { getBanner } from "../features/banner/api";

export default function Banner() {
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadBanner = async () => {
            try {
                const res = await getBanner();
                setImage(res);
            } catch (err) {
                console.log("Banner Error:", err);
            } finally {
                setLoading(false);
            }
        };

        loadBanner();
    }, []);

    if (loading) {
        return (
            <View style={styles.loader}>
                <ActivityIndicator color={COLORS.primary} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Image source={{ uri: image }} style={styles.image} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginHorizontal: 16,
        marginVertical: 10,
    },
    image: {
        width: "100%",
        height: 150,
        borderRadius: 15,
    },
    loader: {
        height: 150,
        justifyContent: "center",
        alignItems: "center",
    },
});