import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { CompositeScreenProps } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { RootStackParamList, TabParamList } from "../types/navigation";

// --- DADOS DOS PETS (PETS_DATA) ---
const PETS_DATA = [
  {
    id: "1",
    nome: "Bobi",
    especie: "Cachorro",
    idade: "2 anos",
    cor: "#FFE8CC",
    emoji: "🐶",
    cidade: "São Paulo",
    tags: ["Amigável", "Adora crianças"],
    descricao: "Bobi é um cachorro alegre e brincalhão que adora passear.",
    peso: "15kg",
    saude: ["Vacinado", "Vermifugado"],
  },
  {
    id: "2",
    nome: "Mel",
    especie: "Gato",
    idade: "1 ano",
    cor: "#E8F4E8",
    emoji: "🐱",
    cidade: "Campinas",
    tags: ["Calma", "Carinhosa"],
    descricao: "Mel é uma gatinha muito dócil que adora um colo.",
    peso: "4kg",
    saude: ["Vacinada"],
  },
  {
    id: "3",
    nome: "Rex",
    especie: "Cachorro",
    idade: "4 anos",
    cor: "#EDE8FF",
    emoji: "🐕",
    cidade: "Santos",
    tags: ["Protetor", "Ativo"],
    descricao: "Rex é um cão forte e muito fiel aos donos.",
    peso: "25kg",
    saude: ["Vacinado", "Vermifugado"],
  },
  {
    id: "4",
    nome: "Nina",
    especie: "Coelha",
    idade: "8 meses",
    cor: "#FFE8F0",
    emoji: "🐰",
    cidade: "Sorocaba",
    tags: ["Tímida", "Fofa"],
    descricao: "Nina é uma coelhinha silenciosa e muito curiosa.",
    peso: "2kg",
    saude: ["Saudável"],
  },
  {
    id: "5",
    nome: "Thor",
    especie: "Cachorro",
    idade: "3 anos",
    cor: "#FFF3E0",
    emoji: "🐕‍🦺",
    cidade: "Jundiaí",
    tags: ["Energético", "Brincalhão"],
    descricao: "Thor tem muita energia e precisa de espaço para correr.",
    peso: "18kg",
    saude: ["Vacinado"],
  },
];

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, "Explorar">,
  NativeStackScreenProps<RootStackParamList>
>;

export default function Home({ route, navigation }: Props) {
  const usuario = route.params?.usuario || "Visitante";
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const renderPetItem = ({ item }: { item: (typeof PETS_DATA)[0] }) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: item.cor }]}
      onPress={() => console.log(`Selecionou: ${item.nome}`)}
    >
      <Text style={styles.cardEmoji}>{item.emoji}</Text>
      <View style={styles.cardInfo}>
        <Text style={styles.cardNome}>{item.nome}</Text>
        <Text style={styles.cardDetalhes}>
          {item.especie} • {item.idade}
        </Text>
        <Text style={styles.cardCidade}>{item.cidade}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.saudacao}>Olá, {usuario}!</Text>
        <Text style={styles.subtitulo}>Encontre seu novo amigo</Text>
      </View>

      <FlatList
        data={PETS_DATA}
        keyExtractor={(item) => item.id}
        renderItem={renderPetItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },

  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: "#FFF",
  },

  saudacao: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },

  subtitulo: {
    fontSize: 16,
    color: "#666",
    marginTop: 5,
  },

  listContent: {
    padding: 20,
  },

  card: {
    flexDirection: "row",
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardEmoji: {
    fontSize: 40,
    marginRight: 15,
  },

  cardInfo: {
    flex: 1,
  },

  cardNome: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },

  cardDetalhes: {
    fontSize: 14,
    color: "#555",
    marginVertical: 2,
  },

  cardCidade: {
    fontSize: 12,
    color: "#777",
    fontStyle: "italic",
  },
});
