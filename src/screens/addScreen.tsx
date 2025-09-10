// DetailScreen.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withSpring,
    interpolate,
    Extrapolate,
    Easing,
} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';

export default function AddTaskScreen() {
    const navigation = useNavigation();
    const offset = useSharedValue(500); // Start off-screen right

    React.useEffect(() => {
        offset.value = withTiming(0, { duration: 500, easing: Easing.out(Easing.exp) });
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: offset.value }],
    }));

    return (
        <Animated.View style={[styles.container, animatedStyle]}>
            <Text style={styles.title}>Detail Screen</Text>

            <TouchableOpacity
                style={styles.backBtn}
                onPress={() => {
                    offset.value = withTiming(500, { duration: 400 }, () => {
                        navigation.goBack();
                    });
                }}
            >
                <Text style={styles.backText}>← Go Back</Text>
            </TouchableOpacity>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#FFF0F5',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
    title: { fontSize: 24, fontWeight: 'bold' },
    backBtn: {
        marginTop: 30,
        padding: 10,
        backgroundColor: '#3D85C6',
        borderRadius: 10,
    },
    backText: { color: 'white', fontWeight: 'bold' },
});
