import { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as ImagePicker from 'expo-image-picker';

export default function App() {
  const [foto, setFoto] = useState(null);

  const escolherFoto = async () => {
    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });

    if (!resultado.canceled) {
      setFoto(resultado.assets[0].uri);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Text style={styles.titulo}>Mini-galeria</Text>

      <TouchableOpacity style={styles.botao} onPress={escolherFoto}>
        <Text style={styles.textoBotao}>Escolher foto</Text>
      </TouchableOpacity>

      {foto && <Image source={{ uri: foto }} style={styles.foto} />}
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
  foto: { width: 250, height: 250, borderRadius: 12 },
});