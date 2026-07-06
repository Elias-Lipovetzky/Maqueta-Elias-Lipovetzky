import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { router } from "expo-router";

import { Ionicons } from "@expo/vector-icons";

import AppNavbar from "../../components/AppNavbar";
import BrandCard from "../../components/BrandCard";
import CategoryCard from "../../components/CategoryCard";
import SectionTitle from "../../components/SectionTitle";
import TasteChip from "../../components/TasteChip";

import { brands } from "../../data/brands";
import { categories } from "../../data/categories";
import { tastes } from "../../data/tastes";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <AppNavbar />

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text style={styles.title}>Discover{"\n"}healthy food</Text>

        <SectionTitle title="Categories" />

        <FlatList
          data={categories}
          scrollEnabled={false}
          numColumns={2}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CategoryCard
              title={item.title}
              color={item.color}
              onPress={() =>
                router.push({
                  pathname: "/category/[id]",
                  params: {
                    id: item.title.toLowerCase(),
                  },
                })
              }
            />
          )}
        />

        <SectionTitle title="Refine by Label" />

        <View style={styles.chips}>
          {tastes.map((taste) => (
            <TasteChip
              key={taste.id}
              name={taste.name}
              onPress={() =>
                router.push({
                  pathname: "/label/[id]",
                  params: {
                    id: taste.name.toLowerCase(),
                  },
                })
              }
            />
          ))}
        </View>

        <SectionTitle title="Global Brands" />

        <Text style={styles.subtitle}>
          Explore products from well-known brands.
        </Text>

        <FlatList
          data={brands}
          scrollEnabled={false}
          numColumns={2}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <BrandCard
              name={item.name}
              image={item.image}
              onPress={() =>
                router.push({
                  pathname: "/brand/[id]",
                  params: {
                    id: item.name.toLowerCase(),
                  },
                })
              }
            />
          )}
        />
      </ScrollView>

      <TouchableOpacity
        style={styles.searchButton}
        onPress={() => router.push("/(tabs)/search")}
      >
        <Ionicons name="search" size={30} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  scroll: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },

  content: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 120,
  },

  title: {
    fontSize: 38,
    fontWeight: "800",
    lineHeight: 46,
  },

  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 20,
  },

  subtitle: {
    color: "gray",
    marginTop: -10,
    marginBottom: 20,
  },

  searchButton: {
    position: "absolute",

    right: 24,

    bottom: 30,

    width: 70,

    height: 70,

    borderRadius: 35,

    backgroundColor: "#1B5E20",

    justifyContent: "center",

    alignItems: "center",

    elevation: 8,
  },
});
