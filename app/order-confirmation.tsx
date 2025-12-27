import { Text, View, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { useApp } from "@/contexts/AppContext";

export default function OrderConfirmationScreen() {
  const colors = useColors();
  const router = useRouter();
  const { ticketId } = useLocalSearchParams<{ ticketId: string }>();
  const { state } = useApp();

  const ticket = state.tickets.find((t) => t.id === ticketId);

  const handleGoHome = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.replace("/");
  };

  const handleViewTickets = () => {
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
          <IconSymbol name="ticket.fill" size={48} color="#fff" />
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
          Compra Confirmada!
        </Text>
        <Text
          style={{
            color: colors.muted,
            fontSize: 16,
            textAlign: "center",
            marginBottom: 32,
          }}
        >
          Seu ingresso foi gerado com sucesso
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

        {/* Ticket Info */}
        {ticket && (
          <View
            style={{
              backgroundColor: colors.surface,
              padding: 20,
              borderRadius: 16,
              width: "100%",
              marginBottom: 32,
            }}
          >
            <Text
              style={{
                color: colors.foreground,
                fontSize: 18,
                fontWeight: "bold",
                marginBottom: 8,
              }}
            >
              {ticket.eventName}
            </Text>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginBottom: 4,
              }}
            >
              <Text style={{ color: colors.muted, fontSize: 14 }}>Tipo:</Text>
              <Text style={{ color: colors.foreground, fontSize: 14 }}>
                {ticket.ticketType}
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginBottom: 4,
              }}
            >
              <Text style={{ color: colors.muted, fontSize: 14 }}>Data:</Text>
              <Text style={{ color: colors.foreground, fontSize: 14 }}>
                {new Date(ticket.eventDate).toLocaleDateString("pt-BR")}
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text style={{ color: colors.muted, fontSize: 14 }}>Código:</Text>
              <Text
                style={{
                  color: colors.primary,
                  fontSize: 14,
                  fontWeight: "600",
                }}
              >
                {ticket.qrCode.slice(0, 20)}...
              </Text>
            </View>
          </View>
        )}

        {/* Buttons */}
        <View style={{ width: "100%", gap: 12 }}>
          <TouchableOpacity
            onPress={handleViewTickets}
            activeOpacity={0.7}
            style={{
              backgroundColor: colors.primary,
              padding: 16,
              borderRadius: 12,
              alignItems: "center",
            }}
          >
            <Text
              style={{
                color: colors.background,
                fontSize: 16,
                fontWeight: "bold",
              }}
            >
              Ver Meus Ingressos
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleGoHome}
            activeOpacity={0.7}
            style={{
              backgroundColor: colors.surface,
              padding: 16,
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
              Voltar para Eventos
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScreenContainer>
  );
}
