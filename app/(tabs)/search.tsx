import { useState } from "react";

import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { router } from "expo-router";

import { MaterialCommunityIcons } from "@expo/vector-icons";

import AppNavbar from "../../components/AppNavbar";
import ProductCard from "../../components/ProductCard";
import SearchBar from "../../components/SearchBar";

import {
  getProduct,
  getProductsByBrand,
  getProductsByCategory,
  getProductsByLabel,
} from "../../services/openFoodFacts";

import { Product } from "../../types/product";

type SearchType = "code" | "brand" | "category" | "label";

const searchTypes = [
  {
    label: "Código",
    value: "code",
  },
  {
    label: "Marca",
    value: "brand",
  },
  {
    label: "Categoría",
    value: "category",
  },
  {
    label: "Etiqueta",
    value: "label",
  },
] as const;

export default function SearchScreen() {
  const [query, setQuery] = useState("");

  const [products, setProducts] = useState<Product[]>([]);

  const [searchType, setSearchType] = useState<SearchType>("brand");

  async function handleSearch() {
    if (!query.trim()) {
      setProducts([]);
      return;
    }

    try {
      switch (searchType) {
        case "code": {
          const product = await getProduct(query);

          setProducts([product]);
          break;
        }

        case "brand": {
          const result = await getProductsByBrand(query);

          setProducts(result);
          break;
        }

        case "category": {
          const result = await getProductsByCategory(query);

          setProducts(result);
          break;
        }

        case "label": {
          const result = await getProductsByLabel(query);

          setProducts(result);
          break;
        }
      }
    } catch (error) {
      console.error(error);

      setProducts([]);
    }
  }

  return (
    <View style={styles.container}>
      <AppNavbar />

      <View style={styles.content}>
        <Text style={styles.title}>Search</Text>

        <View style={styles.searchRow}>
          <View style={styles.searchBar}>
            <SearchBar
              value={query}
              onChangeText={setQuery}
              onSubmitEditing={handleSearch}
            />
          </View>

          <TouchableOpacity
            style={styles.scanButton}
            onPress={() => router.push("/scan")}
          >
            <MaterialCommunityIcons
              name="barcode-scan"
              size={28}
              color="white"
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterRow}
          contentContainerStyle={styles.filterRowContent}
        >
          {searchTypes.map((type) => (
            <TouchableOpacity
              key={type.value}
              style={[
                styles.filterChip,
                searchType === type.value && styles.selectedChip,
              ]}
              onPress={() => setSearchType(type.value)}
            >
              <Text
                style={[
                  styles.filterText,
                  searchType === type.value && styles.selectedText,
                ]}
              >
                {type.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.listContainer}>
          <FlatList
            data={products}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <ProductCard product={item} />}
            contentContainerStyle={styles.list}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: "#F5F5F5",
  },

  content: {
    flex: 1,

    padding: 16,
  },

  filterRow: {
    maxHeight: 44,
    marginBottom: 20,
  },

  filterRowContent: {
    alignItems: "center",
    paddingRight: 16,
  },

  filterChip: {
    backgroundColor: "#E5E7EB",

    borderRadius: 999,

    paddingHorizontal: 16,

    paddingVertical: 10,

    marginRight: 10,
  },

  selectedChip: {
    backgroundColor: "#1B4332",
  },

  filterText: {
    color: "#4B5563",

    fontSize: 14,

    fontWeight: "600",
  },

  selectedText: {
    color: "white",
  },

  title: {
    fontSize: 32,

    fontWeight: "700",

    marginBottom: 20,
  },

  searchRow: {
    flexDirection: "row",

    alignItems: "center",

    marginBottom: 16,
  },

  searchBar: {
    flex: 1,

    marginRight: 12,
  },

  scanButton: {
    width: 52,

    height: 52,

    borderRadius: 16,

    backgroundColor: "#1B4332",

    justifyContent: "center",

    alignItems: "center",
  },

  list: {
    paddingBottom: 120,
  },

  listContainer: {
    flex: 1,
  },
});
