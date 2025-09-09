import React, { useState } from "react";
import {
    StatusBar,
    Text,
    View,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    LayoutAnimation,
    UIManager,
    Platform
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { AppColors } from "../constants/appcolors";
import { Icon, SearchBar } from "@rneui/base";
import DrawerView from "./drawer/drawerView";
import { AppFonts } from "../constants/appFonts";
import { useSelector } from "react-redux";

// Enable LayoutAnimation on Android
if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const HomeScreen = () => {
    const navigation = useNavigation();
    const [search, setSearch] = useState("");
    const [expandedId, setExpandedId] = useState(null);
    const { isDark } = useSelector((state) => state.theme)

    // Dummy list data with description
    const tasks = [
        { id: "1", title: "Buy groceries", description: "Milk, Eggs, Bread, Fruits" },
        { id: "2", title: "Walk the dog", description: "Evening walk in the park for 30 mins" },
        { id: "3", title: "Finish React Native project", description: "Complete UI screens and API integration" },
        { id: "4", title: "Read a book", description: "Read at least 20 pages of 'Atomic Habits'" },
    ];

    const toggleExpand = (id) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setExpandedId(expandedId === id ? null : id);
    };

    return (
        <View style={[styles.container, { backgroundColor: isDark ? AppColors?.darkBackgroundLight : AppColors?.background }]}>
            <StatusBar backgroundColor={AppColors?.primary} barStyle="light-content" />
            {/* Header with Drawer Icon */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.openDrawer()}>
                    <Icon type="material" name="menu" size={28} color={AppColors?.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>My Tasks</Text>
            </View>

            {/* Search Bar */}
            <SearchBar
                placeholder="Search tasks..."
                onChangeText={setSearch}
                value={search}
                containerStyle={styles.searchBarContainer}
                inputContainerStyle={styles.searchBarInput}
                lightTheme
                round
                inputStyle={{
                    fontFamily: AppFonts.normal,
                }}
            />

            {/* Task List */}
            <FlatList
                data={tasks.filter((item) =>
                    item.title.toLowerCase().includes(search.toLowerCase())
                )}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => {
                    const isExpanded = expandedId === item.id;
                    return (
                        <TouchableOpacity
                            style={styles.taskItem}
                            onPress={() => toggleExpand(item.id)}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.taskText}>{item.title}</Text>
                            {isExpanded && (
                                <Text style={styles.taskDescription}>{item.description}</Text>
                            )}
                        </TouchableOpacity>
                    );
                }}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>No tasks found</Text>
                }
            />

            {/* Floating Action Button */}
            <TouchableOpacity
                style={styles.fab}
                onPress={() => console.log("Add Task Pressed")}
            >
                <Icon type="material" name="add" size={28} color={AppColors?.textInverse} />
            </TouchableOpacity>
        </View>

    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        padding: 16,
        marginTop: 20,
    },
    headerTitle: {
        color: AppColors?.textPrimary,
        fontSize: 20,
        marginLeft: 10,
        fontFamily: AppFonts.bold,
    },
    searchBarContainer: {
        backgroundColor: "transparent",
        borderBottomColor: "transparent",
        borderTopColor: "transparent",
    },
    searchBarInput: {
        backgroundColor: AppColors?.backgroundLight,
        height: 45,
    },
    taskItem: {
        backgroundColor: AppColors?.primaryLight,
        padding: 15,
        marginHorizontal: 10,
        marginVertical: 5,
        borderRadius: 8,
    },
    taskText: {
        fontSize: 16,
        color: AppColors?.textPrimary,
        fontFamily: AppFonts.italic
    },
    taskDescription: {
        fontSize: 14,
        color: AppColors?.textSecondary,
        marginTop: 5,
    },
    emptyText: {
        textAlign: "center",
        marginTop: 20,
        color: AppColors?.textSecondary,
    },
    fab: {
        position: "absolute",
        bottom: 100,
        right: 20,
        backgroundColor: AppColors?.primary,
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: "center",
        alignItems: "center",
        elevation: 5,
    },
});
