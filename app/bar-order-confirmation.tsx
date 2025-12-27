import { Text, View, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

export default function BarOrderConfirmationScreen() {
  const colors = useColors();
  const router = useRouter();

  const orderNumber = Math.floor(Math.random() * 900) + 100;

  const handleGoHome = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.replace("/");
  };

  return (
    <ScreenContainer>
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          padding: 20,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* Success Icon */}
        <View
          style={{
            width: 100,
            height: 100,
            borderRadius: 50,
            backgroundColor: colors.success,
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 24,
          }}
        >
          <IconSymbol name="bag.fill" size={48} color="#fff" />
        </View>

        {/* Title */}
        <Text
          style={{
            color: colors.foreground,
            fontSize: 28,
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: 8,
          }}
        >
          Pedido Enviado!
        </Text>
        <Text
          style={{
            color: colors.muted,
            fontSize: 16,
            textAlign: "center",
            marginBottom: 32,
          }}
        >
          Seu pedido foi enviado para o bar
        </Text>

        {/* QR Code Placeholder */}
        <View
          style={{
            backgroundColor: "#fff",
            padding: 20,
            borderRadius: 16,
            marginBottom: 24,
          }}
        >
          <View
            style={{
              width: 200,
              height: 200,
              backgroundColor: colors.surface,
              justifyContent: "center",
              alignItems: "center",
              borderRadius: 8,
            }}
          >
            <IconSymbol name="qrcode" size={120} color={colors.background} />
          </View>
        </View>

        {/* Order Info */}
        <View
          style={{
            backgroundColor: colors.surface,
            padding: 20,
            borderRadius: 16,
            width: "100%",
            marginBottom: 32,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <Text style={{ color: colors.muted, fontSize: 14 }}>
              Número do Pedido
            </Text>
            <Text
              style={{
                color: colors.primary,
                fontSize: 24,
                fontWeight: "bold",
              }}
            >
              #{orderNumber}
            </Text>
          </View>
          <View
            style={{
              backgroundColor: colors.warning,
              padding: 12,
              borderRadius: 8,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <IconSymbol name="calendar" size={20} color={colors.background} />
            <Text
              style={{
                color: colors.background,
                fontSize: 14,
                fontWeight: "600",
                marginLeft: 8,
              }}
            >
              Preparando seu pedido...
            </Text>
          </View>
          <Text
            style={{
              color: colors.muted,
              fontSize: 13,
              textAlign: "center",
              marginTop: 12,
            }}
          >
            Apresente o QR Code no balcão quando for retirar
          </Text>
        </View>

        {/* Button */}
        <TouchableOpacity
          onPress={handleGoHome}
          activeOpacity={0.7}
          style={{
            backgroundColor: colors.primary,
            padding: 16,
            borderRadius: 12,
            alignItems: "center",
            width: "100%",
          }}
        >
          <Text
            style={{
              color: colors.background,
              fontSize: 16,
              fontWeight: "bold",
            }}
          >
            Voltar para Eventos
          </Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}
