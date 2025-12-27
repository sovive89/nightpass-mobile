import { useState } from "react";
import {
  Text,
  View,
  FlatList,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { useApp } from "@/contexts/AppContext";
import { mockMenuItems, menuCategories, MenuItem } from "@/data/mockData";

export default function MenuScreen() {
  const colors = useColors();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { addToCart, cartItemCount } = useApp();
  const [selectedCategory, setSelectedCategory] = useState(menuCategories[0]);

  const filteredItems = mockMenuItems.filter(
    (item) => item.category === selectedCategory
  );

  const handleBack = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.back();
  };

  const handleAddToCart = (item: MenuItem) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    addToCart(item);
  };

  const handleCategoryPress = (category: string) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    setSelectedCategory(category);
  };

  const renderMenuItem = ({ item }: { item: MenuItem }) => (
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
        source={{ uri: item.imageUrl }}
        style={{ width: 100, height: 100 }}
        resizeMode="cover"
      />
      <View style={{ flex: 1, padding: 12, justifyContent: "space-between" }}>
        <View>
          <Text
            style={{
              color: colors.foreground,
              fontSize: 16,
              fontWeight: "bold",
            }}
            numberOfLines={1}
          >
            {item.name}
          </Text>
          <Text
            style={{ color: colors.muted, fontSize: 13, marginTop: 4 }}
            numberOfLines={2}
          >
            {item.description}
          </Text>
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text
            style={{
              color: colors.primary,
              fontSize: 18,
              fontWeight: "bold",
            }}
          >
            R$ {item.price.toFixed(2)}
          </Text>
          <TouchableOpacity
            onPress={() => handleAddToCart(item)}
            activeOpacity={0.7}
            style={{
              backgroundColor: colors.primary,
              width: 36,
              height: 36,
              borderRadius: 18,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <IconSymbol name="plus" size={20} color={colors.background} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <ScreenContainer edges={["top", "left", "right"]}>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: 20,
            paddingVertical: 16,
            borderBottomWidth: 1,
            borderBottomColor: colors.border,
          }}
        >
          <TouchableOpacity
            onPress={handleBack}
            activeOpacity={0.7}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: colors.surface,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <IconSymbol name="arrow.left" size={24} color={colors.foreground} />
          </TouchableOpacity>
          <Text
            style={{
              color: colors.foreground,
              fontSize: 20,
              fontWeight: "bold",
            }}
          >
            Cardápio
          </Text>
          <TouchableOpacity
            onPress={() => router.push("/(tabs)/bag")}
            activeOpacity={0.7}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: colors.surface,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <IconSymbol name="bag.fill" size={24} color={colors.primary} />
            {cartItemCount > 0 && (
              <View
                style={{
                  position: "absolute",
                  right: -4,
                  top: -4,
                  backgroundColor: colors.error,
                  borderRadius: 10,
                  minWidth: 18,
                  height: 18,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    color: "#fff",
                    fontSize: 11,
                    fontWeight: "bold",
                  }}
                >
                  {cartItemCount > 99 ? "99+" : cartItemCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <View style={{ paddingVertical: 16 }}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, gap: 10 }}
          >
            {menuCategories.map((category) => (
              <TouchableOpacity
                key={category}
                onPress={() => handleCategoryPress(category)}
                activeOpacity={0.7}
                style={{
                  paddingHorizontal: 20,
                  paddingVertical: 10,
                  borderRadius: 20,
                  backgroundColor:
                    selectedCategory === category
                      ? colors.primary
                      : colors.surface,
                  borderWidth: 1,
                  borderColor:
                    selectedCategory === category
                      ? colors.primary
                      : colors.border,
                }}
              >
                <Text
                  style={{
                    color:
                      selectedCategory === category
                        ? colors.background
                        : colors.foreground,
                    fontWeight:
                      selectedCategory === category ? "bold" : "normal",
                    fontSize: 14,
                  }}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Menu Items */}
        <FlatList
          data={filteredItems}
          renderItem={renderMenuItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </ScreenContainer>
  );
}
