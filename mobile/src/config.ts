import { Platform } from "react-native";

function defaultBackendUrl() {
  // Android emulator cannot reach host machine via "localhost".
  if (Platform.OS === "android") return "http://10.0.2.2:8000";
  return "http://localhost:8000";
}

export const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL ?? defaultBackendUrl();

export const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL ?? `${BACKEND_URL}/api`;

