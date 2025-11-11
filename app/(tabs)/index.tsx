import React, { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [noms, setNoms] = useState(["Salma", "Ali", "Sara"]);

  const ajouterNom = () => {
    const nouveauNom = "Nom " + (noms.length + 1);
    setNoms([...noms, nouveauNom]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Liste des noms :</Text>

      <FlatList
        data={noms}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <Text style={styles.item}>{item}</Text>}
      />

      <Button title="Ajouter un nom" onPress={ajouterNom} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  titre: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  item: {
    fontSize: 18,
    color: '#333',
    marginVertical: 5,
  },
});
