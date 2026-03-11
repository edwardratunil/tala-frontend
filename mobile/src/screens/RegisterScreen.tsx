import { useState } from "react";
import { Image, ImageBackground, Pressable, StyleSheet, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { TalaText } from "../components/TalaText";
import { TalaInput } from "../components/TalaInput";
import { TalaButton } from "../components/TalaButton";
import { createTalaColors } from "../theme/colors";
import { useAuth } from "../auth/AuthContext";
import type { AuthStackParamList } from "../navigation/AuthNavigator";

type Props = NativeStackScreenProps<AuthStackParamList, "Register">;

export function RegisterScreen({ navigation }: Props) {
  const c = createTalaColors("light");
  const { register, isLoading, error, clearError } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [terms, setTerms] = useState(false);

  const submit = async () => {
    clearError();
    await register({
      name,
      email,
      phone,
      password,
      password_confirmation: passwordConfirmation,
      terms,
    });
    navigation.replace("Login");
  };

  return (
    <ImageBackground
      source={require("../../assets/images/login-bg.png")}
      resizeMode="cover"
      style={styles.bg}
    >
      <View style={[styles.card, { backgroundColor: c.card }]}>
        <Image
          source={require("../../assets/images/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <TalaText variant="heading" style={[styles.h1, { color: "#0b1f3b" }]}>
          Sign Up
        </TalaText>
        <TalaText style={[styles.sub, { color: "#0b1f3b" }]}>
          Create your Tala account.
        </TalaText>

        {error ? (
          <View
            style={[
              styles.errorBox,
              { borderColor: "#fecaca", backgroundColor: "#fef2f2" },
            ]}
          >
            <TalaText style={{ color: "#b91c1c" }}>{error}</TalaText>
          </View>
        ) : null}

        <View style={styles.form}>
          <TalaText variant="heading" style={[styles.label, { color: "#0b1f3b" }]}>
            Full Name
          </TalaText>
          <TalaInput value={name} onChangeText={setName} placeholder="John Doe" onFocus={clearError} />

          <TalaText variant="heading" style={[styles.label, { color: "#0b1f3b" }]}>
            E-mail Address
          </TalaText>
          <TalaInput
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            placeholder="name@example.com"
            onFocus={clearError}
          />

          <TalaText variant="heading" style={[styles.label, { color: "#0b1f3b" }]}>
            Phone
          </TalaText>
          <TalaInput
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            placeholder="+1234567890"
            onFocus={clearError}
          />

          <TalaText variant="heading" style={[styles.label, { color: "#0b1f3b" }]}>
            Password
          </TalaText>
          <TalaInput value={password} onChangeText={setPassword} secureTextEntry placeholder="••••••••" onFocus={clearError} />

          <TalaText variant="heading" style={[styles.label, { color: "#0b1f3b" }]}>
            Confirm Password
          </TalaText>
          <TalaInput
            value={passwordConfirmation}
            onChangeText={setPasswordConfirmation}
            secureTextEntry
            placeholder="••••••••"
            onFocus={clearError}
          />

          <Pressable
            onPress={() => setTerms((v) => !v)}
            style={styles.rememberRow}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: terms }}
          >
            <View
              style={[
                styles.checkbox,
                { borderColor: "#0b1f3b", backgroundColor: terms ? "#0b1f3b" : "transparent" },
              ]}
            />
            <TalaText style={{ color: "#0b1f3b" }}>
              I agree to the Terms & Conditions
            </TalaText>
          </Pressable>

          <TalaButton title={isLoading ? "Creating..." : "Create Account"} loading={isLoading} onPress={submit} />

          <View style={styles.footerRow}>
            <TalaText style={{ color: c.mutedForeground }}>Already have an account? </TalaText>
            <Pressable onPress={() => navigation.navigate("Login")}>
              <TalaText variant="heading" style={{ color: "#0b1f3b" }}>
                Login
              </TalaText>
            </Pressable>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    paddingHorizontal: 16,
    justifyContent: "center",
  },
  card: {
    borderRadius: 18,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 18,
    elevation: 6,
  },
  logo: { width: 56, height: 56, alignSelf: "center", marginBottom: 8 },
  h1: { fontSize: 28, textAlign: "center" },
  sub: { fontSize: 16, textAlign: "center", marginBottom: 12 },
  errorBox: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 10,
    marginTop: 8,
  },
  form: { gap: 10, marginTop: 12 },
  label: { fontSize: 13 },
  rememberRow: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 4 },
  checkbox: { width: 18, height: 18, borderWidth: 1, borderRadius: 4 },
  footerRow: { flexDirection: "row", justifyContent: "center", marginTop: 8 },
});

