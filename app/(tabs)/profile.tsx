import { Text, View, Image, TouchableOpacity, FlatList, Modal, ActivityIndicator } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { LoginButton } from "@/components/LoginButton";
import { useColors } from "@/hooks/use-colors";
import { useAuth } from "@/hooks/use-auth";
import { useApp } from "@/contexts/AppContext";
import { Ticket } from "@/data/mockData";

export default function ProfileScreen() {
  const colors = useColors();
  const router = useRouter();
  const { user, isAuthenticated, loading, logout } = useAuth();
  const { state } = useApp();
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    setLoggingOut(true);
    try {
      await logout();
      router.replace("/");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  const handleTicketPress = (ticket: Ticket) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    setSelectedTicket(ticket);
    setShowTicketModal(true);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const renderTicket = ({ item }: { item: Ticket }) => (
    <TouchableOpacity
      onPress={() => handleTicketPress(item)}
      activeOpacity={0.7}
      style={{
        backgroundColor: colors.surface,
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: colors.border,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <View style={{ flex: 1 }}>
          <Text
            style={{
              color: colors.foreground,
              fontSize: 18,
              fontWeight: "bold",
            }}
          >
            {item.eventName}
          </Text>
          <Text style={{ color: colors.muted, fontSize: 14, marginTop: 4 }}>
            {formatDate(item.eventDate)}
          </Text>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginTop: 8,
            }}
          >
            <View
              style={{
                backgroundColor:
                  item.status === "active"
                    ? colors.success
                    : item.status === "used"
                    ? colors.muted
                    : colors.error,
                paddingHorizontal: 8,
                paddingVertical: 4,
                borderRadius: 12,
              }}
            >
              <Text
                style={{ color: "#fff", fontSize: 12, fontWeight: "600" }}
              >
                {item.status === "active"
                  ? "Ativo"
                  : item.status === "used"
                  ? "Usado"
                  : "Expirado"}
              </Text>
            </View>
            <Text
              style={{ color: colors.primary, fontSize: 14, marginLeft: 8 }}
            >
              {item.ticketType}
            </Text>
          </View>
        </View>
        <IconSymbol name="chevron.right" size={20} color={colors.muted} />
      </View>
    </TouchableOpacity>
  );

  // Loading state
  if (loading) {
    return (
      <ScreenContainer>
        <View
          style={{
            flex: 1,
            backgroundColor: colors.background,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={{ color: colors.muted, marginTop: 16, fontSize: 16 }}>
            Carregando...
          </Text>
        </View>
      </ScreenContainer>
    );
  }

  // Not authenticated - show login prompt
  if (!isAuthenticated) {
    return (
      <ScreenContainer>
        <View
          style={{
            flex: 1,
            backgroundColor: colors.background,
            justifyContent: "center",
            alignItems: "center",
            padding: 32,
          }}
        >
          <IconSymbol name="person.fill" size={64} color={colors.muted} />
          <Text
            style={{
              color: colors.foreground,
              fontSize: 24,
              fontWeight: "bold",
              marginTop: 24,
              textAlign: "center",
            }}
          >
            Faça login para acessar seu perfil
          </Text>
          <Text
            style={{
              color: colors.muted,
              fontSize: 16,
              textAlign: "center",
              marginTop: 12,
              marginBottom: 32,
              lineHeight: 24,
            }}
          >
            Acesse seus ingressos, histórico de pedidos e muito mais
          </Text>
          <LoginButton style={{ width: "100%" }} />
        </View>
      </ScreenContainer>
    );
  }

  const menuItems = [
    { icon: "gear" as const, label: "Configurações", onPress: () => {} },
    { icon: "heart.fill" as const, label: "Favoritos", onPress: () => {} },
    {
      icon: "rectangle.portrait.and.arrow.right" as const,
      label: loggingOut ? "Saindo..." : "Sair",
      onPress: handleLogout,
      danger: true,
      disabled: loggingOut,
    },
  ];

  return (
    <ScreenContainer>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        {/* Header */}
        <View
          style={{
            alignItems: "center",
            paddingTop: 20,
            paddingBottom: 24,
            borderBottomWidth: 1,
            borderBottomColor: colors.border,
          }}
        >
          {/* Avatar */}
          <View
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: colors.primary,
              justifyContent: "center",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <Text style={{ color: colors.background, fontSize: 32, fontWeight: "bold" }}>
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </Text>
          </View>
          <Text
            style={{
              color: colors.foreground,
              fontSize: 24,
              fontWeight: "bold",
            }}
          >
            {user?.name || "Usuário"}
          </Text>
          <Text style={{ color: colors.muted, fontSize: 14, marginTop: 4 }}>
            {user?.email || ""}
          </Text>
        </View>

        {/* My Tickets Section */}
        <View style={{ flex: 1, padding: 20 }}>
          <Text
            style={{
              color: colors.foreground,
              fontSize: 20,
              fontWeight: "bold",
              marginBottom: 16,
            }}
          >
            Meus Ingressos
          </Text>

          {state.tickets.length > 0 ? (
            <FlatList
              data={state.tickets}
              renderItem={renderTicket}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 20 }}
            />
          ) : (
            <View
              style={{
                alignItems: "center",
                paddingVertical: 40,
              }}
            >
              <IconSymbol name="ticket.fill" size={48} color={colors.muted} />
              <Text
                style={{
                  color: colors.muted,
                  fontSize: 16,
                  marginTop: 12,
                  textAlign: "center",
                }}
              >
                Você ainda não tem ingressos
              </Text>
            </View>
          )}
        </View>

        {/* Menu Items */}
        <View
          style={{
            borderTopWidth: 1,
            borderTopColor: colors.border,
            paddingVertical: 8,
          }}
        >
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={item.onPress}
              disabled={item.disabled}
              activeOpacity={0.7}
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingVertical: 16,
                paddingHorizontal: 20,
                opacity: item.disabled ? 0.5 : 1,
              }}
            >
              <IconSymbol
                name={item.icon}
                size={24}
                color={item.danger ? colors.error : colors.foreground}
              />
              <Text
                style={{
                  color: item.danger ? colors.error : colors.foreground,
                  fontSize: 16,
                  marginLeft: 16,
                  flex: 1,
                }}
              >
                {item.label}
              </Text>
              {!item.disabled && (
                <IconSymbol name="chevron.right" size={20} color={colors.muted} />
              )}
              {item.disabled && loggingOut && (
                <ActivityIndicator size="small" color={colors.error} />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Ticket Detail Modal */}
        <Modal
          visible={showTicketModal}
          animationType="slide"
          transparent
          onRequestClose={() => setShowTicketModal(false)}
        >
          <View
            style={{
              flex: 1,
              backgroundColor: "rgba(0,0,0,0.5)",
              justifyContent: "flex-end",
            }}
          >
            <View
              style={{
                backgroundColor: colors.background,
                borderTopLeftRadius: 24,
                borderTopRightRadius: 24,
                padding: 24,
              }}
            >
              {/* Handle */}
              <View
                style={{
                  width: 40,
                  height: 4,
                  backgroundColor: colors.border,
                  borderRadius: 2,
                  alignSelf: "center",
                  marginBottom: 20,
                }}
              />

              {selectedTicket && (
                <>
                  {/* Title */}
                  <Text
                    style={{
                      color: colors.foreground,
                      fontSize: 24,
                      fontWeight: "bold",
                      textAlign: "center",
                      marginBottom: 20,
                    }}
                  >
                    {selectedTicket.eventName}
                  </Text>

                  {/* QR Code */}
                  <View
                    style={{
                      backgroundColor: "#fff",
                      padding: 20,
                      borderRadius: 16,
                      alignSelf: "center",
                      marginBottom: 20,
                    }}
                  >
                    <View
                      style={{
                        width: 180,
                        height: 180,
                        backgroundColor: colors.surface,
                        justifyContent: "center",
                        alignItems: "center",
                        borderRadius: 8,
                      }}
                    >
                      <IconSymbol
                        name="qrcode"
                        size={100}
                        color={colors.background}
                      />
                    </View>
                  </View>

                  {/* Ticket Info */}
                  <View
                    style={{
                      backgroundColor: colors.surface,
                      padding: 16,
                      borderRadius: 12,
                      marginBottom: 20,
                    }}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        marginBottom: 8,
                      }}
                    >
                      <Text style={{ color: colors.muted, fontSize: 14 }}>
                        Tipo
                      </Text>
                      <Text style={{ color: colors.foreground, fontSize: 14 }}>
                        {selectedTicket.ticketType}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        marginBottom: 8,
                      }}
                    >
                      <Text style={{ color: colors.muted, fontSize: 14 }}>
                        Data
                      </Text>
                      <Text style={{ color: colors.foreground, fontSize: 14 }}>
                        {formatDate(selectedTicket.eventDate)}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                      }}
                    >
                      <Text style={{ color: colors.muted, fontSize: 14 }}>
                        Código
                      </Text>
                      <Text
                        style={{
                          color: colors.primary,
                          fontSize: 12,
                          fontWeight: "600",
                        }}
                      >
                        {selectedTicket.qrCode}
                      </Text>
                    </View>
                  </View>

                  {/* Close Button */}
                  <TouchableOpacity
                    onPress={() => setShowTicketModal(false)}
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
                      Fechar
                    </Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </View>
        </Modal>
      </View>
    </ScreenContainer>
  );
}
