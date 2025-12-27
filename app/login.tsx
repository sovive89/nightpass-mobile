import { Text, View, Image, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { LoginButton } from "@/components/LoginButton";
import { useColors } from "@/hooks/use-colors";
import { useAuth } from "@/hooks/use-auth";
import { useEffect } from "react";

export default function LoginScreen() {
  const colors = useColors();
  const router = useRouter();
  const { isAuthenticated, loading } = useAuth();

  // Redirect to home if already authenticated
  useEffect(() => {
    if (!loading && isAuthenticated) {
      router.replace("/");
    }
  }, [isAuthenticated, loading, router]);

  const handleContinueAsGuest = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.replace("/");
  };

  return (
    <ScreenContainer edges={["top", "bottom", "left", "right"]}>
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
        }}
      >
        {/* Hero Section */}
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 32,
          }}
        >
          {/* Logo */}
          <View
            style={{
              width: 120,
              height: 120,
              borderRadius: 30,
              overflow: "hidden",
              marginBottom: 32,
              shadowColor: colors.primary,
              shadowOffset: { width: 0, height: 8 },
              shadowOpacity: 0.3,
              shadowRadius: 16,
              elevation: 8,
            }}
          >
            <Image
              source={require("@/assets/images/icon.png")}
              style={{ width: 120, height: 120 }}
              resizeMode="cover"
            />
          </View>

          {/* Title */}
          <Text
            style={{
              color: colors.foreground,
              fontSize: 36,
              fontWeight: "bold",
              textAlign: "center",
              marginBottom: 12,
            }}
          >
            NightPass
          </Text>

          {/* Subtitle */}
          <Text
            style={{
              color: colors.muted,
              fontSize: 18,
              textAlign: "center",
              lineHeight: 26,
              marginBottom: 48,
            }}
          >
            Descubra os melhores eventos{"\n"}e festas da sua cidade
          </Text>

          {/* Features */}
          <View style={{ width: "100%", marginBottom: 48 }}>
            {[
              { icon: "🎫", text: "Compre ingressos com facilidade" },
              { icon: "🍸", text: "Peça no bar sem filas" },
              { icon: "📱", text: "QR Code para entrada rápida" },
            ].map((feature, index) => (
              <View
                key={index}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginBottom: 16,
                }}
              >
                <Text style={{ fontSize: 24, marginRight: 16 }}>
                  {feature.icon}
                </Text>
                <Text
                  style={{
                    color: colors.foreground,
                    fontSize: 16,
                  }}
                >
                  {feature.text}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Bottom Section */}
        <View
          style={{
            paddingHorizontal: 24,
            paddingBottom: 32,
          }}
        >
          {/* Login Button */}
          <LoginButton style={{ marginBottom: 16 }} />

          {/* Continue as Guest */}
          <TouchableOpacity
            onPress={handleContinueAsGuest}
            activeOpacity={0.7}
            style={{
              paddingVertical: 16,
              alignItems: "center",
            }}
          >
            <Text
              style={{
                color: colors.muted,
                fontSize: 16,
              }}
            >
              Continuar como convidado
            </Text>
          </TouchableOpacity>

          {/* Terms */}
          <Text
            style={{
              color: colors.muted,
              fontSize: 12,
              textAlign: "center",
              marginTop: 16,
              lineHeight: 18,
            }}
          >
            Ao continuar, você concorda com nossos{"\n"}
            <Text style={{ color: colors.primary }}>Termos de Uso</Text> e{" "}
            <Text style={{ color: colors.primary }}>Política de Privacidade</Text>
          </Text>
        </View>
      </View>
    </ScreenContainer>
  );
}
