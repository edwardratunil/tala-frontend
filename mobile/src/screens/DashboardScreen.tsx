import { Image, StyleSheet, View } from "react-native";
import { createTalaColors } from "../theme/colors";
import { TalaText } from "../components/TalaText";
import { TalaButton } from "../components/TalaButton";
import { useAuth } from "../auth/AuthContext";

export function DashboardScreen() {
  const c = createTalaColors("light");
  const { logout, isLoading } = useAuth();

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
        <Image
          source={require("../../assets/images/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <TalaText variant="heading" style={[styles.h1, { color: c.foreground }]}>
          Dashboard
        </TalaText>
        <TalaText style={{ color: c.mutedForeground }}>
          You’re logged in. Next: wire companies, overview, and sidebar.
        </TalaText>

        <View style={{ height: 16 }} />
        <TalaButton title="Logout" variant="secondary" loading={isLoading} onPress={() => logout()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: "center",
  },
  card: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 20,
  },
  logo: { width: 56, height: 56, alignSelf: "center", marginBottom: 8 },
  h1: { fontSize: 28, textAlign: "center", marginBottom: 6 },
});

