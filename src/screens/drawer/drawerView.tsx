import { useDrawerProgress } from "@react-navigation/drawer"
import Animated, { interpolate, useAnimatedStyle } from "react-native-reanimated"


const DrawerView = ({ children, childerStyle }) => {

    const drawerProgress = useDrawerProgress()

    const style = useAnimatedStyle(() => {
        const scale = interpolate(
            drawerProgress.value,
            [0, 1],
            [1, 0.8]
        )
        const borderRadius = interpolate(
            drawerProgress.value,
            [0, 1],
            [0, 40]
        )
        return {
            transform: [{ scale }], borderRadius
        }
    })
    return (
        <Animated.View style={[{ flex: 1, overflow: 'hidden' }, childerStyle, style]}>
            {children}
        </Animated.View>
    )
}

export default DrawerView