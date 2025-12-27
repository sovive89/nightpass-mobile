import { Text, TouchableOpacity, ActivityIndicator, Platform } from "react-native";
import * as WebBrowser from "expo-web-browser";
import * as Haptics from "expo-haptics";
import { useColors } from "@/hooks/use-colors";
import { getLoginUrl } from "@/constants/oauth";
import { useState } from "react";

interface LoginButtonProps {
  onLoginStart?: () => void;
  style?: object;
}

export function LoginButton({ onLoginStart, style }: LoginButtonProps) {
  const colors = useColors();
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    setLoading(true);
    onLoginStart?.();

    try {
      const loginUrl = getLoginUrl();
      console.log("[LoginButton] Opening login URL:", loginUrl);

      if (Platform.OS === "web") {
        // Web: redirect to OAuth URL
        window.location.href = loginUrl;
      } else {
        // Native: open in-app browser
        const result = await WebBrowser.openAuthSessionAsync(loginUrl);
        console.log("[LoginButton] Auth session result:", result);
      }
    } catch (error) {
      console.error("[LoginButton] Login error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableOpacity
      onPress={handleLogin}
      disabled={loading}
      activeOpacity={0.7}
      style={[
        {
          backgroundColor: colors.primary,
          paddingVertical: 16,
          paddingHorizontal: 32,
          borderRadius: 12,
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "row",
          opacity: loading ? 0.7 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={colors.background} size="small" />
      ) : (
        <Text
          style={{
            color: colors.background,
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          Entrar com Manus
        </Text>
      )}
    </TouchableOpacity>
  );
}
