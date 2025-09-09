import { DrawerContentScrollView, DrawerItem } from "@react-navigation/drawer";
import { View, Text, Image, StyleSheet, SafeAreaView } from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { AppColors } from "../../constants/appcolors";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { Switch } from "@rneui/base";
import { toggleTheme } from "../../redux/slice/themeSlice";
import { AppFonts } from "../../constants/appFonts";

const CustomDrawer = (props) => {
    const { isDark } = useSelector((state) => state.theme)
    const dispatch = useDispatch()
    const drawerItems = [
        { label: "Home", icon: "home-outline", route: "Home" },
        { label: "Tasks", icon: "check-circle-outline", route: "Tasks" },
        { label: "Completed", icon: "clipboard-check-outline", route: "Completed" },
        { label: "Categories", icon: "folder-outline", route: "Categories" }, // NEW
        { label: "Reminders", icon: "bell-outline", route: "Reminders" }, // NEW
        { label: "Profile", icon: "account-outline", route: "Profile" }
    ];

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <View style={{ flex: 1 }}>
                {/* Top Profile Section */}
                <View style={[styles.profileSection, { backgroundColor: isDark ? AppColors.primaryDark : AppColors.primary }]}>
                    <View>
                        <Image
                            source={{ uri: "https://randomuser.me/api/portraits/men/41.jpg" }}
                            style={styles.profileImage}
                        />
                        <Text style={styles.profileName}>John Doe</Text>
                        <Text style={styles.profileEmail}>john.doe@example.com</Text>
                    </View>
                    <View style={{ width: 105, left: -20 }}>
                        <Text style={{ color: AppColors.textInverse, fontFamily: AppFonts.bold }}>
                            {isDark ? "Dark Mode 🌙" : "Light Mode ☀️"}
                        </Text>
                        <Switch
                            trackColor={{ false: "#767577", true: "#81b0ff" }}
                            thumbColor={isDark ? "#f5dd4b" : "#f4f3f4"}
                            onValueChange={() => {
                                dispatch(toggleTheme())
                            }}
                            value={isDark}
                        />
                    </View>
                </View>

                {/* Custom Drawer Items */}
                <DrawerContentScrollView {...props} contentContainerStyle={{ backgroundColor: isDark ? AppColors.primaryDark : AppColors.primary }}>
                    <View style={{ flex: 1 }}>
                        {drawerItems.map((item, index) => {
                            const isFocused = props.state.index === index;
                            return (
                                <View
                                    key={item.label}
                                    style={[
                                        styles.drawerItemContainer,
                                        isFocused && styles.drawerItemFocused
                                    ]}
                                >
                                    <DrawerItem
                                        label={item.label}
                                        onPress={() => props.navigation.navigate(item.route)}
                                        labelStyle={{
                                            color: isFocused ? AppColors.primary : AppColors.textInverse,
                                            fontWeight: isFocused ? "bold" : "normal"
                                        }}
                                        icon={({ size }) => (
                                            <Icon
                                                name={item.icon}
                                                size={size}
                                                color={isFocused ? AppColors.primary : AppColors.textInverse}
                                            />
                                        )}
                                        style={{ margin: 0 }}
                                    />
                                </View>
                            );
                        })}
                    </View>
                </DrawerContentScrollView>

                {/* Bottom Section */}
                <View style={styles.bottomSection}>
                    <DrawerItem
                        label="Settings"
                        onPress={() => alert("Settings pressed")}
                        labelStyle={{ color: AppColors.textInverse }}
                        icon={() => (
                            <Icon name="cog-outline" color={AppColors.textInverse} size={24} />
                        )}
                    />
                    <DrawerItem
                        label="About App"
                        onPress={() => alert("About App pressed")}
                        labelStyle={{ color: AppColors.textInverse }}
                        icon={() => (
                            <Icon name="information-outline" color={AppColors.textInverse} size={24} />
                        )}
                    />
                    <DrawerItem
                        label="Logout"
                        onPress={() => alert("Logout pressed")}
                        labelStyle={{ color: AppColors.textInverse }}
                        icon={() => (
                            <Icon name="logout" color={AppColors.textInverse} size={24} />
                        )}
                    />
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    profileSection: {
        flexDirection: "row",
        padding: 20,
        marginTop: 50,
        alignItems: "center",
        justifyContent: "space-between",
    },
    profileImage: {
        width: 70,
        height: 70,
        borderRadius: 35,
        marginBottom: 10,
    },
    profileName: {
        color: AppColors.textInverse,
        fontSize: 18,
        fontWeight: "bold",
    },
    profileEmail: {
        color: AppColors.textInverse,
        fontSize: 14,
        opacity: 0.8,
    },
    drawerItemContainer: {
        borderRadius: 10,
        marginHorizontal: 10,
        marginVertical: 4,
    },
    drawerItemFocused: {
        backgroundColor: AppColors.textInverse,
        borderRadius: 10,
    },
    bottomSection: {
        borderTopWidth: 1,
        borderTopColor: "#ccc",
        paddingBottom: 10,
        bottom: 50
    },
});

export default CustomDrawer;
