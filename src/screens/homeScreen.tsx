import React, { useEffect, useState } from "react";
import {
    StatusBar,
    Text,
    View,
    FlatList,
    TouchableOpacity,
    StyleSheet,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { AppColors } from "../constants/appcolors";
import { Icon, SearchBar, Button } from "@rneui/base";
import { AppFonts } from "../constants/appFonts";
import { useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";

const ToggleCard = ({ item, isExpanded, onToggle }) => {

    const height = useSharedValue(isExpanded ? 80 : 0)
    const opacity = useSharedValue(isExpanded ? 1 : 0)

    useEffect(() => {
        height.value = withTiming(isExpanded ? 80 : 0, { duration: 300 })
        opacity.value = withTiming(isExpanded ? 1 : 0, { duration: 300 })
    }, [isExpanded])

    const animatedStyle = useAnimatedStyle(() => ({
        height: height.value,
        opacity: opacity.value,
        overflow: 'hidden',
    }))

    return (
        <TouchableOpacity
            activeOpacity={0.9}
            style={styles.card}
            onPress={() => onToggle(item.id)}
        >
            <View style={styles.cardHeader}>
                <Text style={styles.taskTitle}>{item.title}</Text>
                <Icon
                    type="material"
                    name={isExpanded ? "expand-less" : "expand-more"}
                    size={24}
                    color={AppColors.textPrimary}
                />
            </View>

            <Animated.View style={[styles.cardContent, animatedStyle]}>
                <Text style={styles.taskDescription}>{item.description}</Text>
                <View style={styles.actionsRow}>
                    <Button
                        title="Complete"
                        type="outline"
                        buttonStyle={styles.actionButton}
                        titleStyle={styles.actionButtonText}
                        onPress={() => console.log("Mark completed")}
                        icon={{ name: "check", color: AppColors.success }}
                    />
                    <Button
                        title="Edit"
                        type="outline"
                        buttonStyle={styles.actionButton}
                        titleStyle={styles.actionButtonText}
                        onPress={() => console.log("Edit task")}
                        icon={{ name: "edit", color: AppColors.warning }}
                    />
                    <Button
                        title="Delete"
                        type="outline"
                        buttonStyle={styles.actionButton}
                        titleStyle={styles.actionButtonText}
                        onPress={() => console.log("Delete task")}
                        icon={{ name: "delete", color: AppColors.error }}
                    />
                </View>
            </Animated.View>
        </TouchableOpacity>
    )
}

const HomeScreen = () => {
    const navigation = useNavigation();
    const [search, setSearch] = useState("");
    const [expandedId, setExpandedId] = useState(null);
    const { isDark } = useSelector((state) => state.theme);

    // Dummy task list
    const tasks = [
        { id: "1", title: "Buy groceries", description: "Milk, Eggs, Bread, Fruits" },
        { id: "2", title: "Walk the dog", description: "Evening walk in the park for 30 mins" },
        { id: "3", title: "Finish React Native project", description: "Complete UI screens and API integration" },
        { id: "4", title: "Read a book", description: "Read at least 20 pages of 'Atomic Habits'" },
    ];

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    const renderItem = ({ item }) => {
        const isExpanded = expandedId === item.id;

        return (
            <ToggleCard
                item={item}
                isExpanded={isExpanded}
                onToggle={() => toggleExpand(item.id)}
            />
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor={AppColors.primary} barStyle="light-content" />

            {/* Search Bar */}
            <SearchBar
                placeholder="Search tasks..."
                value={search}
                onChangeText={setSearch}
                containerStyle={styles.searchBarContainer}
                inputContainerStyle={styles.searchBarInput}
                inputStyle={{ color: AppColors.textPrimary }}
                lightTheme={!isDark}
                round
            />

            {/* Task List */}
            <FlatList
                data={tasks.filter((item) =>
                    item.title.toLowerCase().includes(search.toLowerCase())
                )}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>No tasks found</Text>
                }
                contentContainerStyle={{ paddingBottom: 120 }}
            />

            {/* Floating Action Button */}
            <TouchableOpacity
                style={styles.fab}
                onPress={() => navigation.navigate("AddTaskScreen")}
            >
                <Icon type="material" name="add" size={28} color={AppColors.textInverse} />
            </TouchableOpacity>
        </SafeAreaView>
    );
};

export default HomeScreen;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: AppColors.background,
    },
    searchBarContainer: {
        backgroundColor: "transparent",
        borderBottomColor: "transparent",
        borderTopColor: "transparent",
        margin: 10,
    },
    searchBarInput: {
        backgroundColor: AppColors.backgroundLight,
        height: 45,
        borderRadius: 8,
    },
    card: {
        backgroundColor: AppColors.primaryLight,
        marginHorizontal: 16,
        marginVertical: 8,
        borderRadius: 10,
        paddingHorizontal: 16,
        paddingTop: 16,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    taskTitle: {
        fontSize: 16,
        color: AppColors.textPrimary,
        fontFamily: AppFonts.bold,
        flex: 1,
    },
    cardContent: {
        marginTop: 12,
    },
    taskDescription: {
        fontSize: 14,
        color: AppColors.textSecondary,
        marginBottom: 10,
        fontFamily: AppFonts.normal,
    },
    actionsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    actionButton: {
        paddingHorizontal: 10,
        borderColor: AppColors.border,
        borderWidth: 1,
        borderRadius: 5,
        marginRight: 8,
    },
    actionButtonText: {
        fontSize: 12,
        color: AppColors.textPrimary,
        marginLeft: 4,
    },
    emptyText: {
        textAlign: "center",
        marginTop: 20,
        color: AppColors.textSecondary,
    },
    fab: {
        position: "absolute",
        bottom: 100,
        right: 20,
        backgroundColor: AppColors.primary,
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: "center",
        alignItems: "center",
        elevation: 5,
    },
});
