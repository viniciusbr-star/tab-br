import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

const ONGS_DATA = [
  { id: "1", nome: "SalvaCão", cidade: "São Paulo - ZS", emoji: "🏠" },
  { id: "2", nome: "Amigos dos bichos", cidade: "Hortolândia", emoji: "🏠" },
  { id: "3", nome: "Amor Animal", cidade: "Santos", emoji: "🏠" },
];

export default function Ongs() {
  const renderItem = ({ item }: any) => (
    <View style={styles.ongCard}>
      {/* Um detalhe visual: uma barrinha colorida na esquerda */}
      <View style={styles.sideBar} />

      <View style={styles.infoContainer}>
        <Text style={styles.ongNome}>{item.nome}</Text>
        <Text style={styles.ongCidade}>📍 {item.cidade}</Text>
      </View>

      <Text style={styles.ongEmoji}>{item.emoji}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>ONGs Parceiras</Text>

      <FlatList
        data={ONGS_DATA}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    flexDirection: "row",
    padding: 15,
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center",
  },
  emoji: {
    fontSize: 30,
    marginRight: 5,
  },
  nome: {
    fontSize: 18,
    fontWeight: "bold",
  },
  cidade: {
    color: "#666",
  },
  ongCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginBottom: 12,
    borderRadius: 8,
    alignItems: "center",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#EFEFEF",
  },
  sideBar: {
    width: 6,
    height: "100%",
    backgroundColor: "#4CAF50",
  },
  infoContainer: {
    flex: 1,
    padding: 15,
  },
  ongNome: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2C3E50",
  },
  ongCidade: {
    fontSize: 13,
    color: "#7F8C8D",
    marginTop: 4,
  },
  ongEmoji: {
    fontSize: 24,
    marginRight: 20,
    opacity: 0.8,
  },
});
