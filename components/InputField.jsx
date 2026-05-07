import { useState } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { COLORS } from "../constants/colors";

export default function InputField({
    value,
    onChangeText,
    placeholder,
    secure,
}) {
    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    return (
        <View
            style={[
                styles.container,
                {
                    borderColor: isFocused ? COLORS.primary : COLORS.border,
                    backgroundColor: COLORS.surface,
                },
            ]}
        >
            <TextInput
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor={COLORS.textLight}
                secureTextEntry={secure && !showPassword}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                style={{ flex: 1, color: COLORS.text }}
            />

            {/* 👁 Toggle */}
            {secure && (
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                    <Text style={{ color: COLORS.primary }}>
                        {showPassword ? "Hide" : "Show"}
                    </Text>
                </TouchableOpacity>
            )}
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        padding: 14,
        borderRadius: 10,
        borderWidth: 1,
        marginBottom: 15,
        flexDirection: "row",
        alignItems: "center",
    },
});