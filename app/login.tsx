import { Text, View, Image, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { SocialLoginButtons } from "@/components/SocialLoginButtons";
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
      <ScrollView
        style={{ flex: 1, backgroundColor: colors.background }}
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 24,
            paddingTop: 40,
          }}
        >
          {/* Logo */}
          <View
            style={{
              width: 100,
              height: 100,
              borderRadius: 25,
              overflow: "hidden",
              marginBottom: 24,
              shadowColor: colors.primary,
              shadowOffset: { width: 0, height: 8 },
              shadowOpacity: 0.3,
              shadowRadius: 16,
              elevation: 8,
            }}
          >
            <Image
              source={require("@/assets/images/icon.png")}
              style={{ width: 100, height: 100 }}
              resizeMode="cover"
            />
          </View>

          {/* Title */}
          <Text
            style={{
              color: colors.foreground,
              fontSize: 32,
              fontWeight: "bold",
              textAlign: "center",
              marginBottom: 8,
            }}
          >
            NightPass
          </Text>

          {/* Subtitle */}
          <Text
            style={{
              color: colors.muted,
              fontSize: 16,
              textAlign: "center",
              lineHeight: 24,
              marginBottom: 32,
            }}
          >
            Descubra os melhores eventos{"\n"}e festas da sua cidade
          </Text>
        </View>

        {/* Login Section */}
        <View
          style={{
            paddingHorizontal: 24,
            paddingBottom: 32,
          }}
        >
          {/* Social Login Buttons */}
          <SocialLoginButtons />

          {/* Divider */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginVertical: 24,
            }}
          >
            <View
              style={{
                flex: 1,
                height: 1,
                backgroundColor: colors.border,
              }}
            />
            <Text
              style={{
                color: colors.muted,
                fontSize: 14,
                marginHorizontal: 16,
              }}
            >
              ou
            </Text>
            <View
              style={{
                flex: 1,
                height: 1,
                backgroundColor: colors.border,
              }}
            />
          </View>

          {/* Continue as Guest */}
          <TouchableOpacity
            onPress={handleContinueAsGuest}
            activeOpacity={0.7}
            style={{
              backgroundColor: colors.surface,
              paddingVertical: 14,
              paddingHorizontal: 24,
              borderRadius: 12,
              alignItems: "center",
              borderWidth: 1,
              borderColor: colors.border,
            }}
          >
            <Text
              style={{
                color: colors.foreground,
                fontSize: 16,
                fontWeight: "600",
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
              marginTop: 24,
              lineHeight: 18,
            }}
          >
            Ao continuar, você concorda com nossos{"\n"}
            <Text style={{ color: colors.primary }}>Termos de Uso</Text> e{" "}
            <Text style={{ color: colors.primary }}>Política de Privacidade</Text>
          </Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
