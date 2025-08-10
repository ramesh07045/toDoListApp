import React, { useEffect, useRef } from "react";
import { View, Text, Animated, StyleSheet, StatusBar } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { AppColors } from "../constants/appcolors";

export default function SplashScreen() {
    const navigation = useNavigation();
    const fadeAnim = useRef(new Animated.Value(0)).current; // start transparent
    const scaleAnim = useRef(new Animated.Value(0.8)).current; // start smaller

    useEffect(() => {
        // Run animations in parallel
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                friction: 4,
                useNativeDriver: true,
            }),
        ]).start(() => {
            // Wait 1 second, then navigate
            setTimeout(() => {
                navigation.replace("MainDrawer"); // Replace with your main screen name
            }, 1000);
        });
    }, [fadeAnim, scaleAnim, navigation]);

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor={AppColors.primary} />
            <Animated.View
                style={{
                    opacity: fadeAnim,
                    transform: [{ scale: scaleAnim }],
                }}
            >
                <Text style={styles.logo}>📝 ToDo App</Text>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: AppColors.primary,
        justifyContent: "center",
        alignItems: "center",
    },
    logo: {
        fontSize: 32,
        fontWeight: "bold",
        color: AppColors.textInverse,
    },
});
