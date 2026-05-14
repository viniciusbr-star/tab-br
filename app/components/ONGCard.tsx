import React from "react";
import {
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function ONGCard({ item, onPress }: any) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.sideBar} />
      <View style={styles.info}>
        <Text style={styles.nome}>{item.nome}</Text>
        <Text style={styles.cidade}>📍 {item.cidade}</Text>
      </View>
      <Text style={styles.emoji}>{item.emoji}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    marginBottom: 12,
    borderRadius: 15,
    padding: 15,
    alignItems: "center",
    // Sombras
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: { elevation: 3 },
    }),
  },
  sideBar: {
    width: 4,
    height: "100%",
    backgroundColor: "#E8A87C",
    borderRadius: 2,
    marginRight: 15,
  },
  info: { flex: 1 },
  nome: { fontSize: 18, fontWeight: "bold", color: "#3D2314" },
  cidade: { color: "#888", fontSize: 14 },
  emoji: { fontSize: 24 },
});
