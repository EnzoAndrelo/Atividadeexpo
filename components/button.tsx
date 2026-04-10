import { Text, View, StyleSheet, TouchableOpacity } from 'react-native';

export default function Botao() {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={() => alert('inserindo link')}>
        <Text style={styles.buttonText}>Inserir</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  button: {
    width: '100%',
    backgroundColor: '#1E90FF', // azul estilo "action"
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    paddingHorizontal: 50,
  },
  buttonText: {
    color: '#FFFFFF',       // texto branco
    fontSize: 18,           // tamanho maior
    fontWeight: 'bold',     // negrito
    fontFamily: 'sans-serif', // igual aos outros (ou sua customizada se tiver carregado com expo-font)
  },
});
