import { createDrawerNavigator } from "@react-navigation/drawer";
import HomeScreen from "../homeScreen";
import CustomDrawer from "./customDrawer";
import { AppColors } from "../../constants/appcolors";
import TabBar from "../tabBar/tabBar";
import { useSelector } from "react-redux";



function DrawerNavigator() {

    const { isDark } = useSelector((state) => state.theme)
    const Drawer = createDrawerNavigator()
    return (
        <Drawer.Navigator
            screenOptions={{
                headerShown: false,
                drawerStyle: {
                    width: 260,
                    backgroundColor: isDark ? AppColors.primaryDark : AppColors.primary,
                },
                drawerType: 'slide',
                overlayColor: "transparent",
                swipeEdgeWidth: 180,
                sceneStyle: {
                    backgroundColor: isDark ? AppColors.primaryDark : AppColors.primary
                }
            }}

            drawerContent={(props) => <CustomDrawer {...props} />}
        >
            <Drawer.Screen name="Home" component={TabBar} />
            {/* <Drawer.Screen name="Add Task" component={AddTaskScreen} />
            <Drawer.Screen name="Settings" component={SettingsScreen} /> */}
        </Drawer.Navigator>
    );
}

export default DrawerNavigator