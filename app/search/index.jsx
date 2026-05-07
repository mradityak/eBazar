import { useEffect, useState } from "react";
import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import { useRouter } from "expo-router";
import AppSafeAreaView from "../../components/AppSafeAreaView";
import { COLORS } from "../../constants/colors";

import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native";
import { searchProducts } from "../../features/product/api";
import useDebounce from "../../hooks/useDebounce";

export default function Search() {
    const router = useRouter();

    const [query, setQuery] = useState("");
    const [products, setProducts] = useState([]);

    const debounced = useDebounce(query);

    // 🔥 SEARCH API CALL
    useEffect(() => {
        const fetch = async () => {
            if (!debounced) return;

            try {
                const res = await searchProducts(debounced);
                setProducts(res.products);
            } catch (err) {
                console.log(err);
            }
        };

        fetch();
    }, [debounced]);

    // 🔥 CATEGORY DATA (dummy for now)
    const categories = ["Phones", "Laptops", "Headphones", "Shoes"];

    return (
        <AppSafeAreaView>

            {/* HEADER */}
            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => router.back()}
                    style={styles.backButton}
                >
                    <Ionicons name="chevron-back-outline" color={COLORS.card} size={20} />
                </TouchableOpacity>
                <TextInput
                    autoFocus
                    placeholder="Search..."
                    placeholderTextColor={COLORS.textLight}
                    value={query}
                    onChangeText={setQuery}
                    style={styles.search}
                />
            </View>

            {/* 🔥 SHOW CATEGORIES (when empty) */}
            {!query ? (
                <View style={styles.categoryContainer}>
                    {categories.map((item) => (
                        <Text key={item} style={styles.category}>
                            {item}
                        </Text>
                    ))}
                </View>
            ) : (
                <FlatList
                    data={products}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <View style={styles.card}>
                            <Image source={{ uri: item.thumbnail }} style={styles.image} />
                            <View>
                                <Text style={styles.name}>{item.title}</Text>
                                <Text style={styles.price}>${item.price}</Text>
                            </View>
                        </View>
                    )}
                />
            )}
        </AppSafeAreaView>
    );
}

const styles = StyleSheet.create({
    header: {
        padding: 16,
        flexDirection: 'row'
    },
    search: {
        flex: 1,
        backgroundColor: COLORS.surface,
        padding: 12,
        borderRadius: 12,
        color: COLORS.text,
    },
    backButton: {
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 4,
        backgroundColor: COLORS.textLight,
        borderRadius: 12,
        padding: 6,
    },

    categoryContainer: {
        padding: 16,
        flexDirection: "row",
        flexWrap: "wrap",
    },
    category: {
        backgroundColor: COLORS.surface,
        padding: 10,
        borderRadius: 10,
        margin: 5,
        color: COLORS.text,
    },

    card: {
        flexDirection: "row",
        padding: 10,
        borderBottomWidth: 1,
        borderColor: COLORS.border,
    },
    image: {
        height: 60,
        width: 60,
        borderRadius: 10,
        marginRight: 10,
    },
    name: {
        color: COLORS.text,
    },
    price: {
        color: COLORS.primary,
    },
});