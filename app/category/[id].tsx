import { useEffect, useRef, useState } from "react";

import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useLocalSearchParams } from "expo-router";

import ProductCard from "../../components/ProductCard";

import { getProductsByCategory } from "../../services/openFoodFacts";

import { Product } from "../../types/product";

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loadingRef = useRef(false);

  useEffect(() => {
    if (!id) {
      return;
    }

    setProducts([]);
    setPage(1);
    setHasMore(true);

    loadProducts(1);
  }, [id]);

  async function loadProducts(currentPage: number) {
    if (loadingRef.current) {
      return;
    }

    try {
      loadingRef.current = true;
      setLoading(true);

      const result = await getProductsByCategory(id, currentPage);

      if (currentPage === 1) {
        setProducts(result);
      } else {
        setProducts((previous) => [...previous, ...result]);
      }

      setHasMore(result.length > 0);
      setPage(currentPage);
    } catch (error) {
      console.error(error);
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }

  function loadMore() {
    if (loadingRef.current || !hasMore || products.length === 0) {
      return;
    }

    loadProducts(page + 1);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{id}</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductCard product={item} />}
        contentContainerStyle={styles.list}
        onEndReached={loadMore}
        onEndReachedThreshold={0.2}
        ListFooterComponent={
          loading ? <ActivityIndicator size="large" /> : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    padding: 16,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    textTransform: "capitalize",
    marginBottom: 20,
  },

  list: {
    paddingBottom: 24,
  },
});
