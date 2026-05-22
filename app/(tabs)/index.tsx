import {
  FlatList,
  ScrollView,
  Text,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import AppNavbar from "../../components/AppNavbar";

import CategoryCard from "../../components/CategoryCard";

import SectionTitle from "../../components/SectionTitle";

import TasteChip from "../../components/TasteChip";

import { categories } from "../../data/categories";

import BrandCard from "../../components/BrandCard";

import { tastes } from "../../data/tastes";

import { brands } from "../../data/brands";


export default function HomeScreen() {
  return (
    <View style={{ flex: 1 }}>
      <AppNavbar/>
      <ScrollView
        style={{
          flex: 1,
          backgroundColor: "#F5F5F5",
        }}
        contentContainerStyle={{
          padding: 20,
          paddingTop: 60,
          paddingBottom: 120,
        }}
      >
        <Text
          style={{
            fontSize: 38,
            fontWeight: "800",
            lineHeight: 46,
          }}
        >
          Discover{"\n"}healthy food
        </Text>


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
            />
          )}
        />
        <SectionTitle title="Refine by Taste" />

        <View
          style={{
            flexDirection: "row",

            flexWrap: "wrap",

            marginBottom: 20,
          }}
        >
          {tastes.map((taste) => (
            <TasteChip
              key={taste.id}
              name={taste.name}
            />
          ))} 
        </View>

        <SectionTitle title="Global brands"/>

        <Text
          style={{
            color: "gray",

            marginTop: -10,

            marginBottom: 20,
          }}
        >
          Explored through the lens of quality.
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
            />
          )}
        />
        
      </ScrollView>

      <View
        style={{
          position: "absolute",

          right: 24,

          bottom: 30,

          backgroundColor: "#1B5E20",

          width: 70,

          height: 70,

          borderRadius: 35,

          justifyContent: "center",

          alignItems: "center",

          elevation: 8,
        }}
      >
        <Ionicons
          name="search"
          size={30}
          color="white"
        />
      </View>
    </View>
  );
}