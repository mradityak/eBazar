import { useRouter } from 'expo-router';
import { StyleSheet, TextInput, View } from 'react-native';
import { COLORS } from '../constants/colors';


const HomeSearchBar = () => {
    const router = useRouter();
    return (
        <View style={styles.header}>
            <TextInput
                placeholder="Search products..."
                placeholderTextColor={COLORS.textLight}
                style={styles.search}
                onFocus={() => router.push("/search")}
            />
        </View>
    )
}

export default HomeSearchBar

const styles = StyleSheet.create({
    header: {
        padding: 16,
    },
    search: {
        backgroundColor: COLORS.surface,
        padding: 12,
        borderRadius: 12,
        color: COLORS.text,
    },
});