import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";
import { NavigationContainer } from "@react-navigation/native";
import { AuthProvider } from "./src/auth/AuthContext";
import { RootNavigator } from "./src/navigation/RootNavigator";

void SplashScreen.preventAutoHideAsync();

export default function App() {
  const [fontsLoaded] = useFonts({
    "ProductSans-Regular": require("./assets/fonts/ProductSans-Regular.ttf"),
    "ProductSans-Italic": require("./assets/fonts/ProductSans-Italic.ttf"),
    "ProductSans-Bold": require("./assets/fonts/ProductSans-Bold.ttf"),
    "ProductSans-BoldItalic": require("./assets/fonts/ProductSans-BoldItalic.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded) void SplashScreen.hideAsync();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
        <StatusBar style="dark" />
      </AuthProvider>
    </GestureHandlerRootView>
  );
}
