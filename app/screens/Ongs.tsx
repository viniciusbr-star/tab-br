import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import ONGCard from "../components/ONGCard";

const ONGS_DATA = [
  {
    id: "1",
    nome: "SalvaCão",
    cidade: "São Paulo - ZS",
    emoji: "🐶",
    desc: "Resgate e reabilitação de animais abandonados.",
  },
  {
    id: "2",
    nome: "Amigos dos bichos",
    cidade: "Hortolândia",
    emoji: "🐱",
    desc: "Castração gratuita e adoção responsável.",
  },
  {
    id: "3",
    nome: "Amor Animal",
    cidade: "Santos",
    emoji: "🐹",
    desc: "Apoio a protetores independentes da região.",
  },
];

export default function Ongs() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#E8A87C" />
        <Text style={{ marginTop: 10, color: "#3D2314" }}>
          Buscando ONGs parceiras...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>ONGs Parceiras</Text>

      <FlatList
        data={ONGS_DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ONGCard
            item={item}
            onPress={() =>
              Alert.alert(item.nome, `${item.desc}\n\nLocal: ${item.cidade}`, [
                { text: "Entendido", style: "default" },
              ])
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#FDF6EE" },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FDF6EE",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "800",
    color: "#3D2314",
    marginBottom: 20,
    marginTop: 40,
  },
});
