import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity
} from "react-native";

import AppSafeAreaView from "../../components/AppSafeAreaView";
import { COLORS } from "../../constants/colors";

import Banner from "../../components/Banner";
import HomeSearchBar from "../../components/HomeSearchBar";

import {
    getCategories,
    getProducts,
    getProductsByCategory,
} from "../../features/product/api";

export default function Home() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [loading, setLoading] = useState(false);
    const [cache, setCache] = useState({});

    const delay = (ms) => new Promise((res) => setTimeout(res, ms));

    // 🔥 INITIAL LOAD
    const fetchData = async () => {
        try {
            setLoading(true);

            // 👉 categories
            const catRes = await getCategories();

            const normalized = Array.isArray(catRes)
                ? catRes.map((item) =>
                    typeof item === "string" ? item : item?.name
                )
                : [];

            setCategories(["all", ...normalized]);

            // 👉 delay (avoid 429)
            await delay(1000);

            // 👉 products
            const prodRes = await getProducts();
            setProducts(prodRes.products || []);

        } catch (err) {
            console.log("ERROR:", err?.response?.data || err);
        } finally {
            setLoading(false);
        }
    };

    // 🔥 CATEGORY CLICK
    const handleCategory = async (category) => {
        if (category === selectedCategory) return;

        setSelectedCategory(category);

        // 🔥 CACHE HIT
        if (cache[category]) {
            setProducts(cache[category]);
            return;
        }

        try {
            setLoading(true);

            let res;

            if (category === "all") {
                res = await getProducts();
            } else {
                res = await getProductsByCategory(category);
            }

            const productData =
                res?.products || res?.data?.products || [];

            setProducts(productData);

            // 🔥 SAVE TO CACHE
            setCache((prev) => ({
                ...prev,
                [category]: productData,
            }));

        } catch (err) {
            console.log("CATEGORY ERROR:", err?.response?.data || err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // 🔥 PRODUCT CARD
    const renderItem = ({ item }) => (
        <TouchableOpacity style={styles.card}>
            <Image source={{ uri: item.thumbnail }} style={styles.image} />
            <Text numberOfLines={1} style={styles.name}>
                {item.title}
            </Text>
            <Text style={styles.price}>${item.price}</Text>
        </TouchableOpacity>
    );

    return (
        <AppSafeAreaView>
            <FlatList
                data={products}
                keyExtractor={(item) => item.id.toString()}
                numColumns={2}
                columnWrapperStyle={{
                    justifyContent: "space-between",
                    paddingHorizontal: 16,
                }}
                renderItem={renderItem}
                contentContainerStyle={{ paddingTop: 15 }}

                // 🔥 HEADER SECTION
                ListHeaderComponent={
                    <>
                        <HomeSearchBar />
                        <Banner />

                        {/* 🔥 CATEGORY */}
                        <FlatList
                            data={categories}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            keyExtractor={(item, index) => index.toString()}
                            contentContainerStyle={{
                                paddingHorizontal: 16,
                                paddingVertical: 10,
                            }}
                            renderItem={({ item }) => {
                                const isActive =
                                    selectedCategory.toLowerCase() === item.toLowerCase();

                                return (
                                    <TouchableOpacity
                                        onPress={() => handleCategory(item)}
                                        style={[
                                            styles.category,
                                            isActive && styles.activeCategory,
                                        ]}
                                    >
                                        <Text
                                            numberOfLines={1}
                                            style={{
                                                color: isActive ? "#fff" : COLORS.text,
                                            }}
                                        >
                                            {item}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            }}
                        />
                    </>
                }

                // 🔥 EMPTY / LOADING
                ListEmptyComponent={
                    loading ? (
                        <ActivityIndicator size="large" color={COLORS.primary} />
                    ) : (
                        <Text style={styles.emptyText}>No Products Found</Text>
                    )
                }
            />
        </AppSafeAreaView>
    );
}

const styles = StyleSheet.create({
    // 🔥 CATEGORY
    category: {
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 20,
        backgroundColor: COLORS.surface,
        marginRight: 10,
        maxWidth: 120, // 🔥 prevent breaking
    },

    activeCategory: {
        backgroundColor: COLORS.primary,
    },

    // 🔥 PRODUCT CARD
    card: {
        width: "48%",
        backgroundColor: COLORS.surface,
        borderRadius: 15,
        padding: 10,
        marginBottom: 15,
    },

    image: {
        height: 120,
        borderRadius: 10,
    },

    name: {
        color: COLORS.text,
        marginTop: 5,
    },

    price: {
        color: COLORS.primary,
        fontWeight: "bold",
    },

    emptyText: {
        color: COLORS.text,
        textAlign: "center",
        marginTop: 50,
    },
});