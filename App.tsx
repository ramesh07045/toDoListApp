/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from './src/screens/splashScreen';
import DrawerNavigator from './src/screens/drawer/drawerNavigator';
import { Provider } from 'react-redux';
import { Store } from './src/redux/store';
import TopTab from './src/screens/topTab/topTab';
import AddTaskScreen from './src/screens/addScreen';

function App() {
  const Stack = createNativeStackNavigator()

  return (
    <Provider store={Store}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName='MainDrawer' screenOptions={{ headerShown: false }}>
          <Stack.Screen name="TopTab" component={TopTab} />
          {/* Splash screen first */}
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="AddTaskScreen" component={AddTaskScreen} />

          {/* Drawer as main app */}
          <Stack.Screen name="MainDrawer" component={DrawerNavigator} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}
export default App;