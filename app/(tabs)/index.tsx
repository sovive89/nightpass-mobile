import { useState, useMemo } from "react";
import {
  Text,
  View,
  FlatList,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { mockEvents, eventCategories, Event } from "@/data/mockData";

export default function HomeScreen() {
  const colors = useColors();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");

  const filteredEvents = useMemo(() => {
    return mockEvents.filter((event) => {
      const matchesSearch = event.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "Todos" || event.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleEventPress = (event: Event) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.push(`/event/${event.id}`);
  };

  const handleCategoryPress = (category: string) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    setSelectedCategory(category);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
    });
  };

  const renderEventCard = ({ item }: { item: Event }) => (
    <TouchableOpacity
      onPress={() => handleEventPress(item)}
      activeOpacity={0.7}
      style={{
        marginBottom: 16,
        borderRadius: 16,
        overflow: "hidden",
        backgroundColor: colors.surface,
      }}
    >
      <Image
        source={{ uri: item.imageUrl }}
        style={{ width: "100%", height: 180 }}
        resizeMode="cover"
      />
      <View
        style={{
          position: "absolute",
          top: 12,
          right: 12,
          backgroundColor: colors.primary,
          paddingHorizontal: 12,
          paddingVertical: 6,
          borderRadius: 20,
        }}
      >
        <Text
          style={{
            color: colors.background,
            fontWeight: "bold",
            fontSize: 14,
          }}
        >
          R$ {item.price}
        </Text>
      </View>
      <View style={{ padding: 16 }}>
        <Text
          style={{
            color: colors.foreground,
            fontSize: 20,
            fontWeight: "bold",
            marginBottom: 8,
          }}
        >
          {item.name}
        </Text>
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 4 }}>
          <IconSymbol name="calendar" size={16} color={colors.muted} />
          <Text style={{ color: colors.muted, marginLeft: 6, fontSize: 14 }}>
            {formatDate(item.date)} às {item.time}
          </Text>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <IconSymbol name="location.fill" size={16} color={colors.muted} />
          <Text style={{ color: colors.muted, marginLeft: 6, fontSize: 14 }}>
            {item.location}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScreenContainer>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        {/* Header */}
        <View style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 }}>
          <Text style={{ color: colors.muted, fontSize: 14 }}>Olá! 👋</Text>
          <Text
            style={{
              color: colors.foreground,
              fontSize: 28,
              fontWeight: "bold",
              marginTop: 4,
            }}
          >
            Descubra eventos
          </Text>
        </View>

        {/* Search Bar */}
        <View style={{ paddingHorizontal: 20, marginBottom: 16 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: colors.surface,
              borderRadius: 12,
              paddingHorizontal: 16,
              height: 48,
            }}
          >
            <IconSymbol name="magnifyingglass" size={20} color={colors.muted} />
            <TextInput
              placeholder="Buscar eventos..."
              placeholderTextColor={colors.muted}
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={{
                flex: 1,
                marginLeft: 12,
                color: colors.foreground,
                fontSize: 16,
              }}
            />
          </View>
        </View>

        {/* Category Filter */}
        <View style={{ marginBottom: 16 }}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, gap: 10 }}
          >
            {eventCategories.map((category) => (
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
                    fontWeight: selectedCategory === category ? "bold" : "normal",
                    fontSize: 14,
                  }}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Events List */}
        <FlatList
          data={filteredEvents}
          renderItem={renderEventCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={{ alignItems: "center", paddingTop: 40 }}>
              <IconSymbol name="magnifyingglass" size={48} color={colors.muted} />
              <Text
                style={{
                  color: colors.muted,
                  fontSize: 16,
                  marginTop: 16,
                  textAlign: "center",
                }}
              >
                Nenhum evento encontrado
              </Text>
            </View>
          }
        />
      </View>
    </ScreenContainer>
  );
}
