import { Text, View, FlatList, Image, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { useApp } from "@/contexts/AppContext";
import { CartItem } from "@/data/mockData";

export default function BagScreen() {
  const colors = useColors();
  const router = useRouter();
  const { state, updateQuantity, removeFromCart, clearCart, cartTotal } =
    useApp();

  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    updateQuantity(itemId, newQuantity);
  };

  const handleRemove = (itemId: string) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    removeFromCart(itemId);
  };

  const handleCheckout = () => {
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    clearCart();
    router.push("/bar-order-confirmation");
  };

  const renderCartItem = ({ item }: { item: CartItem }) => (
    <View
      style={{
        flexDirection: "row",
        backgroundColor: colors.surface,
        borderRadius: 12,
        marginBottom: 12,
        overflow: "hidden",
      }}
    >
      <Image
        source={{ uri: item.item.imageUrl }}
        style={{ width: 80, height: 80 }}
        resizeMode="cover"
      />
      <View style={{ flex: 1, padding: 12 }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <Text
            style={{
              color: colors.foreground,
              fontSize: 16,
              fontWeight: "bold",
              flex: 1,
            }}
            numberOfLines={1}
          >
            {item.item.name}
          </Text>
          <TouchableOpacity
            onPress={() => handleRemove(item.item.id)}
            activeOpacity={0.7}
            style={{ padding: 4 }}
          >
            <IconSymbol name="xmark" size={18} color={colors.muted} />
          </TouchableOpacity>
        </View>
        <Text style={{ color: colors.muted, fontSize: 13, marginTop: 2 }}>
          R$ {item.item.price.toFixed(2)} cada
        </Text>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 8,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <TouchableOpacity
              onPress={() =>
                handleUpdateQuantity(item.item.id, item.quantity - 1)
              }
              style={{
                width: 28,
                height: 28,
                borderRadius: 14,
                backgroundColor: colors.background,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <IconSymbol name="minus" size={16} color={colors.foreground} />
            </TouchableOpacity>
            <Text
              style={{
                color: colors.foreground,
                fontSize: 16,
                fontWeight: "bold",
                marginHorizontal: 12,
              }}
            >
              {item.quantity}
            </Text>
            <TouchableOpacity
              onPress={() =>
                handleUpdateQuantity(item.item.id, item.quantity + 1)
              }
              style={{
                width: 28,
                height: 28,
                borderRadius: 14,
                backgroundColor: colors.background,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <IconSymbol name="plus" size={16} color={colors.foreground} />
            </TouchableOpacity>
          </View>
          <Text
            style={{
              color: colors.primary,
              fontSize: 16,
              fontWeight: "bold",
            }}
          >
            R$ {(item.item.price * item.quantity).toFixed(2)}
          </Text>
        </View>
      </View>
    </View>
  );

  if (state.cart.length === 0) {
    return (
      <ScreenContainer>
        <View
          style={{
            flex: 1,
            backgroundColor: colors.background,
            justifyContent: "center",
            alignItems: "center",
            padding: 20,
          }}
        >
          <IconSymbol name="bag.fill" size={64} color={colors.muted} />
          <Text
            style={{
              color: colors.foreground,
              fontSize: 20,
              fontWeight: "bold",
              marginTop: 16,
            }}
          >
            Sua sacola está vazia
          </Text>
          <Text
            style={{
              color: colors.muted,
              fontSize: 16,
              textAlign: "center",
              marginTop: 8,
            }}
          >
            Adicione itens do cardápio para fazer seu pedido
          </Text>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        {/* Header */}
        <View
          style={{
            paddingHorizontal: 20,
            paddingTop: 16,
            paddingBottom: 16,
            borderBottomWidth: 1,
            borderBottomColor: colors.border,
          }}
        >
          <Text
            style={{
              color: colors.foreground,
              fontSize: 28,
              fontWeight: "bold",
            }}
          >
            Minha Sacola
          </Text>
          <Text style={{ color: colors.muted, fontSize: 14, marginTop: 4 }}>
            {state.cart.length} {state.cart.length === 1 ? "item" : "itens"}
          </Text>
        </View>

        {/* Cart Items */}
        <FlatList
          data={state.cart}
          renderItem={renderCartItem}
          keyExtractor={(item) => item.item.id}
          contentContainerStyle={{ padding: 20 }}
          showsVerticalScrollIndicator={false}
        />

        {/* Footer */}
        <View
          style={{
            padding: 20,
            borderTopWidth: 1,
            borderTopColor: colors.border,
            backgroundColor: colors.surface,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <Text style={{ color: colors.muted, fontSize: 16 }}>Total</Text>
            <Text
              style={{
                color: colors.primary,
                fontSize: 24,
                fontWeight: "bold",
              }}
            >
              R$ {cartTotal.toFixed(2)}
            </Text>
          </View>
          <TouchableOpacity
            onPress={handleCheckout}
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
                fontSize: 18,
                fontWeight: "bold",
              }}
            >
              Finalizar Pedido
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScreenContainer>
  );
}
