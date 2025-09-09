import React, { useEffect, useRef } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import DrawerView from "../drawer/drawerView";
import HomeScreen from "../homeScreen";
import { Animated } from "react-native";
import { AppColors } from "../../constants/appcolors";

const Tab = createBottomTabNavigator();

const CalendarScreen = () => (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Calendar</Text>
    </View>
);

const StatisticsScreen = () => (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Statistics</Text>
    </View>
);

const ProfileScreen = () => (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Profile</Text>
    </View>
);

// Tab screens config array
const tabScreens = [
    { name: "Home", component: HomeScreen, icon: "home" },
    { name: "Calendar", component: CalendarScreen, icon: "calendar-month" },
    { name: "Statistics", component: StatisticsScreen, icon: "chart-bar" },
    { name: "Profile", component: ProfileScreen, icon: "account" },
];

// Custom TabBarItem
const TabBarItem = ({ icon, label, onPress, ...props }) => {
    // Use aria-selected to determine if the tab is active
    const isSelected = props["aria-selected"] || false;

    // Animation refs
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const slideAnim = useRef(new Animated.Value(-10)).current;
    const opacityAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (isSelected) {
            // Animate to selected state
            Animated.parallel([
                Animated.spring(scaleAnim, {
                    toValue: 1.3,
                    friction: 4,
                    useNativeDriver: true,
                }),
                Animated.timing(slideAnim, {
                    toValue: 0,
                    duration: 200,
                    useNativeDriver: true,
                }),
                Animated.timing(opacityAnim, {
                    toValue: 1,
                    duration: 200,
                    useNativeDriver: true,
                }),
            ]).start();
        } else {
            // Animate to unselected state
            Animated.parallel([
                Animated.spring(scaleAnim, {
                    toValue: 1,
                    friction: 4,
                    useNativeDriver: true,
                }),
                Animated.timing(slideAnim, {
                    toValue: -10,
                    duration: 200,
                    useNativeDriver: true,
                }),
                Animated.timing(opacityAnim, {
                    toValue: 0,
                    duration: 200,
                    useNativeDriver: true,
                }),
            ]).start();
        }
    }, [isSelected]);

    return (
        <TouchableOpacity
            style={{
                flex: 1,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                margin: 10,
                padding: 5,
            }}
            onPress={onPress}
            activeOpacity={0.8}
        >
            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                <Icon
                    name={icon}
                    size={24}
                    color={isSelected ? AppColors.primary : AppColors.grey}
                />
            </Animated.View>

            {/** Slide in label */}
            <Animated.Text
                style={{
                    fontSize: 12,
                    color: AppColors.textPrimary,
                    marginLeft: 4,
                    transform: [{ translateX: slideAnim }],
                    opacity: opacityAnim,
                }}
            >
                {label}
            </Animated.Text>
        </TouchableOpacity>
    );
};

export default function TabBar() {
    return (
        <DrawerView>
            <Tab.Navigator
                screenOptions={{
                    headerShown: false,
                    tabBarStyle: {
                        position: "absolute",
                        height: 60,
                        bottom: 20,
                        marginLeft: 10,
                        marginRight: 10,
                        borderRadius: 10,
                        alignItems: "center",
                        paddingBottom: 0
                    },
                }}
            >
                {tabScreens.map((screen) => (
                    <Tab.Screen
                        key={screen.name}
                        name={screen.name}
                        component={screen.component}
                        options={{
                            tabBarButton: (props) => {
                                return (
                                    <TabBarItem
                                        {...props}
                                        icon={screen.icon}
                                        label={screen.name}
                                    />
                                );
                            }
                        }}
                    />
                ))}
            </Tab.Navigator>
        </DrawerView>

    );
}