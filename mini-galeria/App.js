import { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as ImagePicker from 'expo-image-picker';

export default function App() {
  const [fotos, setFotos] = useState([]);

  const escolherFoto = async () => {
    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });

    if (!resultado.canceled) {
      const uri = resultado.assets[0].uri;
      setFotos((atuais) => [uri, ...atuais]);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Text style={styles.titulo}>Mini-galeria</Text>

      <TouchableOpacity style={styles.botao} onPress={escolherFoto}>
        <Text style={styles.textoBotao}>Escolher foto</Text>
      </TouchableOpacity>

      <Text style={styles.contador}>Fotos: {fotos.length}</Text>

      <View style={styles.fila}>
        {fotos.map((uri) => (
          <Image key={uri} source={{ uri }} style={styles.miniatura} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 16,
  },
  titulo: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  botao: {
    backgroundColor: '#2F5BDB',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 16,
  },
  textoBotao: { color: '#FFFFFF', fontWeight: 'bold' },
  contador: { marginBottom: 12 },
  fila: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  miniatura: { width: 80, height: 80, borderRadius: 8 },
});