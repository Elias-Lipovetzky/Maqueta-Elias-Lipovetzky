import {
  FlatList,
  Text,
  View,
} from "react-native";

import AppNavbar from "../../components/AppNavbar";

import ProductCard from "../../components/ProductCard";

import SearchBar from "@/components/SearchBar";
import { products } from "../../data/products";

export default function SearchScreen() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#F5F5F5",
      }}>
      <AppNavbar/>

      <View
      style={{
        padding: 16,
      }}
      >
        <Text
          style={{
            fontSize: 32,
            fontWeight: "700",
            marginBottom: 20,
          }}
        >
          Search
        </Text>

        <SearchBar></SearchBar>

        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ProductCard
              id={item.id}
              name={item.name}
              brand={item.brand}
              image={item.image}
            />
          )}
          />
      </View>
    </View>
      
  );
}