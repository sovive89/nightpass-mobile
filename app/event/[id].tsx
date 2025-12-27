import { useState } from "react";
import {
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  Modal,
  TextInput,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { useApp } from "@/contexts/AppContext";
import { mockEvents, promoCodes, TicketType } from "@/data/mockData";

export default function EventDetailScreen() {
  const colors = useColors();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { addTicket } = useApp();

  const event = mockEvents.find((e) => e.id === id);

  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<TicketType | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [promoError, setPromoError] = useState("");

  if (!event) {
    return (
      <ScreenContainer>
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: colors.background,
          }}
        >
          <Text style={{ color: colors.foreground, fontSize: 18 }}>
            Evento não encontrado
          </Text>
        </View>
      </ScreenContainer>
    );
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const handleBack = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.back();
  };

  const handleTicketSelect = (ticket: TicketType) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    setSelectedTicket(ticket);
    setQuantity(1);
    setPromoCode("");
    setDiscount(0);
    setPromoError("");
    setShowPurchaseModal(true);
  };

  const handleApplyPromo = () => {
    const discountPercent = promoCodes[promoCode.toLowerCase()];
    if (discountPercent !== undefined) {
      setDiscount(discountPercent);
      setPromoError("");
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    } else {
      setDiscount(0);
      setPromoError("Código inválido");
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
    }
  };

  const handlePurchase = () => {
    if (!selectedTicket) return;

    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }

    // Add ticket to user's tickets
    const newTicket = {
      id: `tk-${Date.now()}`,
      eventId: event.id,
      eventName: event.name,
      eventDate: event.date,
      ticketType: selectedTicket.name,
      qrCode: `NIGHTPASS-${Date.now()}-${selectedTicket.id}`,
      status: "active" as const,
    };
    addTicket(newTicket);

    setShowPurchaseModal(false);
    router.push(`/order-confirmation?ticketId=${newTicket.id}`);
  };

  const handleMenuPress = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.push(`/menu/${event.id}`);
  };

  const subtotal = selectedTicket ? selectedTicket.price * quantity : 0;
  const discountAmount = (subtotal * discount) / 100;
  const total = subtotal - discountAmount;

  return (
    <ScreenContainer edges={["top", "left", "right"]}>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Hero Image */}
          <View style={{ position: "relative" }}>
            <Image
              source={{ uri: event.imageUrl }}
              style={{ width: "100%", height: 280 }}
              resizeMode="cover"
            />
            <View
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: "rgba(0,0,0,0.3)",
              }}
            />
            <TouchableOpacity
              onPress={handleBack}
              activeOpacity={0.7}
              style={{
                position: "absolute",
                top: 16,
                left: 16,
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: "rgba(0,0,0,0.5)",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <IconSymbol name="arrow.left" size={24} color="#fff" />
            </TouchableOpacity>
          </View>

          {/* Content */}
          <View style={{ padding: 20 }}>
            {/* Category Badge */}
            <View
              style={{
                alignSelf: "flex-start",
                backgroundColor: colors.secondary,
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 16,
                marginBottom: 12,
              }}
            >
              <Text style={{ color: "#fff", fontSize: 12, fontWeight: "600" }}>
                {event.category}
              </Text>
            </View>

            {/* Title */}
            <Text
              style={{
                color: colors.foreground,
                fontSize: 28,
                fontWeight: "bold",
                marginBottom: 16,
              }}
            >
              {event.name}
            </Text>

            {/* Info */}
            <View style={{ marginBottom: 20 }}>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginBottom: 12,
                }}
              >
                <View
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    backgroundColor: colors.surface,
                    justifyContent: "center",
                    alignItems: "center",
                    marginRight: 12,
                  }}
                >
                  <IconSymbol name="calendar" size={20} color={colors.primary} />
                </View>
                <View>
                  <Text style={{ color: colors.foreground, fontSize: 16 }}>
                    {formatDate(event.date)}
                  </Text>
                  <Text style={{ color: colors.muted, fontSize: 14 }}>
                    {event.time}
                  </Text>
                </View>
              </View>

              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <View
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    backgroundColor: colors.surface,
                    justifyContent: "center",
                    alignItems: "center",
                    marginRight: 12,
                  }}
                >
                  <IconSymbol
                    name="location.fill"
                    size={20}
                    color={colors.primary}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: colors.foreground, fontSize: 16 }}>
                    {event.location}
                  </Text>
                  <Text style={{ color: colors.muted, fontSize: 14 }}>
                    {event.address}
                  </Text>
                </View>
              </View>
            </View>

            {/* Description */}
            <Text
              style={{
                color: colors.foreground,
                fontSize: 18,
                fontWeight: "bold",
                marginBottom: 8,
              }}
            >
              Sobre o evento
            </Text>
            <Text
              style={{
                color: colors.muted,
                fontSize: 16,
                lineHeight: 24,
                marginBottom: 24,
              }}
            >
              {event.description}
            </Text>

            {/* Bar Menu Button */}
            {event.hasBar && (
              <TouchableOpacity
                onPress={handleMenuPress}
                activeOpacity={0.7}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: colors.surface,
                  padding: 16,
                  borderRadius: 12,
                  marginBottom: 24,
                  borderWidth: 1,
                  borderColor: colors.border,
                }}
              >
                <IconSymbol name="bag.fill" size={20} color={colors.primary} />
                <Text
                  style={{
                    color: colors.foreground,
                    fontSize: 16,
                    fontWeight: "600",
                    marginLeft: 8,
                  }}
                >
                  Ver Cardápio do Bar
                </Text>
              </TouchableOpacity>
            )}

            {/* Tickets */}
            <Text
              style={{
                color: colors.foreground,
                fontSize: 18,
                fontWeight: "bold",
                marginBottom: 16,
              }}
            >
              Ingressos disponíveis
            </Text>
            {event.ticketTypes.map((ticket) => (
              <TouchableOpacity
                key={ticket.id}
                onPress={() => handleTicketSelect(ticket)}
                activeOpacity={0.7}
                style={{
                  backgroundColor: colors.surface,
                  padding: 16,
                  borderRadius: 12,
                  marginBottom: 12,
                  borderWidth: 1,
                  borderColor: colors.border,
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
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
                      {ticket.name}
                    </Text>
                    <Text style={{ color: colors.muted, fontSize: 14, marginTop: 4 }}>
                      {ticket.description}
                    </Text>
                    <Text style={{ color: colors.muted, fontSize: 12, marginTop: 4 }}>
                      {ticket.available} disponíveis
                    </Text>
                  </View>
                  <View style={{ alignItems: "flex-end" }}>
                    <Text
                      style={{
                        color: colors.primary,
                        fontSize: 20,
                        fontWeight: "bold",
                      }}
                    >
                      R$ {ticket.price}
                    </Text>
                    <IconSymbol
                      name="chevron.right"
                      size={20}
                      color={colors.muted}
                      style={{ marginTop: 8 }}
                    />
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Purchase Modal */}
        <Modal
          visible={showPurchaseModal}
          animationType="slide"
          transparent
          onRequestClose={() => setShowPurchaseModal(false)}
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
                maxHeight: "80%",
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

              {/* Title */}
              <Text
                style={{
                  color: colors.foreground,
                  fontSize: 24,
                  fontWeight: "bold",
                  marginBottom: 20,
                }}
              >
                Comprar Ingresso
              </Text>

              {selectedTicket && (
                <>
                  {/* Ticket Info */}
                  <View
                    style={{
                      backgroundColor: colors.surface,
                      padding: 16,
                      borderRadius: 12,
                      marginBottom: 20,
                    }}
                  >
                    <Text
                      style={{
                        color: colors.foreground,
                        fontSize: 18,
                        fontWeight: "bold",
                      }}
                    >
                      {selectedTicket.name}
                    </Text>
                    <Text style={{ color: colors.muted, fontSize: 14, marginTop: 4 }}>
                      {selectedTicket.description}
                    </Text>
                    <Text
                      style={{
                        color: colors.primary,
                        fontSize: 18,
                        fontWeight: "bold",
                        marginTop: 8,
                      }}
                    >
                      R$ {selectedTicket.price} / ingresso
                    </Text>
                  </View>

                  {/* Quantity */}
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 20,
                    }}
                  >
                    <Text style={{ color: colors.foreground, fontSize: 16 }}>
                      Quantidade
                    </Text>
                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                      <TouchableOpacity
                        onPress={() => setQuantity(Math.max(1, quantity - 1))}
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 20,
                          backgroundColor: colors.surface,
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <IconSymbol name="minus" size={20} color={colors.foreground} />
                      </TouchableOpacity>
                      <Text
                        style={{
                          color: colors.foreground,
                          fontSize: 18,
                          fontWeight: "bold",
                          marginHorizontal: 20,
                        }}
                      >
                        {quantity}
                      </Text>
                      <TouchableOpacity
                        onPress={() => setQuantity(quantity + 1)}
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 20,
                          backgroundColor: colors.surface,
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <IconSymbol name="plus" size={20} color={colors.foreground} />
                      </TouchableOpacity>
                    </View>
                  </View>

                  {/* Promo Code */}
                  <View style={{ marginBottom: 20 }}>
                    <Text
                      style={{
                        color: colors.foreground,
                        fontSize: 16,
                        marginBottom: 8,
                      }}
                    >
                      Código promocional
                    </Text>
                    <View style={{ flexDirection: "row", gap: 12 }}>
                      <TextInput
                        value={promoCode}
                        onChangeText={setPromoCode}
                        placeholder="Digite o código"
                        placeholderTextColor={colors.muted}
                        style={{
                          flex: 1,
                          backgroundColor: colors.surface,
                          borderRadius: 12,
                          padding: 14,
                          color: colors.foreground,
                          fontSize: 16,
                        }}
                      />
                      <TouchableOpacity
                        onPress={handleApplyPromo}
                        style={{
                          backgroundColor: colors.surface,
                          borderRadius: 12,
                          paddingHorizontal: 20,
                          justifyContent: "center",
                          borderWidth: 1,
                          borderColor: colors.primary,
                        }}
                      >
                        <Text style={{ color: colors.primary, fontWeight: "600" }}>
                          Aplicar
                        </Text>
                      </TouchableOpacity>
                    </View>
                    {promoError ? (
                      <Text style={{ color: colors.error, fontSize: 12, marginTop: 4 }}>
                        {promoError}
                      </Text>
                    ) : discount > 0 ? (
                      <Text style={{ color: colors.success, fontSize: 12, marginTop: 4 }}>
                        Desconto de {discount}% aplicado!
                      </Text>
                    ) : null}
                  </View>

                  {/* Summary */}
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
                      <Text style={{ color: colors.muted, fontSize: 16 }}>
                        Subtotal
                      </Text>
                      <Text style={{ color: colors.foreground, fontSize: 16 }}>
                        R$ {subtotal.toFixed(2)}
                      </Text>
                    </View>
                    {discount > 0 && (
                      <View
                        style={{
                          flexDirection: "row",
                          justifyContent: "space-between",
                          marginBottom: 8,
                        }}
                      >
                        <Text style={{ color: colors.success, fontSize: 16 }}>
                          Desconto ({discount}%)
                        </Text>
                        <Text style={{ color: colors.success, fontSize: 16 }}>
                          -R$ {discountAmount.toFixed(2)}
                        </Text>
                      </View>
                    )}
                    <View
                      style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        borderTopWidth: 1,
                        borderTopColor: colors.border,
                        paddingTop: 8,
                      }}
                    >
                      <Text
                        style={{
                          color: colors.foreground,
                          fontSize: 18,
                          fontWeight: "bold",
                        }}
                      >
                        Total
                      </Text>
                      <Text
                        style={{
                          color: colors.primary,
                          fontSize: 18,
                          fontWeight: "bold",
                        }}
                      >
                        R$ {total.toFixed(2)}
                      </Text>
                    </View>
                  </View>

                  {/* Buttons */}
                  <View style={{ flexDirection: "row", gap: 12 }}>
                    <TouchableOpacity
                      onPress={() => setShowPurchaseModal(false)}
                      style={{
                        flex: 1,
                        padding: 16,
                        borderRadius: 12,
                        backgroundColor: colors.surface,
                        alignItems: "center",
                      }}
                    >
                      <Text
                        style={{
                          color: colors.foreground,
                          fontSize: 16,
                          fontWeight: "600",
                        }}
                      >
                        Cancelar
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={handlePurchase}
                      style={{
                        flex: 1,
                        padding: 16,
                        borderRadius: 12,
                        backgroundColor: colors.primary,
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
                        Confirmar
                      </Text>
                    </TouchableOpacity>
                  </View>
                </>
              )}
            </View>
          </View>
        </Modal>
      </View>
    </ScreenContainer>
  );
}
