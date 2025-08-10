import { createDrawerNavigator } from "@react-navigation/drawer";
import HomeScreen from "../homeScreen";
import CustomDrawer from "./customDrawer";
import { AppColors } from "../../constants/appcolors";



function DrawerNavigator() {

    const Drawer = createDrawerNavigator()
    return (
        <Drawer.Navigator
            screenOptions={{
                headerShown: false,
                drawerStyle: {
                    width: 260,
                    backgroundColor: AppColors.primary,
                },
                drawerType: 'slide',
                overlayColor: "transparent",
                swipeEdgeWidth: 180,
                sceneStyle: {
                    backgroundColor: AppColors.primary
                }
            }}

            drawerContent={(props) => <CustomDrawer {...props} />}
        >
            <Drawer.Screen name="Home" component={HomeScreen} />
            {/* <Drawer.Screen name="Add Task" component={AddTaskScreen} />
            <Drawer.Screen name="Settings" component={SettingsScreen} /> */}
        </Drawer.Navigator>
    );
}

export default DrawerNavigator