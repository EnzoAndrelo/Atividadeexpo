import { View, StyleSheet, TextInput } from 'react-native';

export default function Inputwo() {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.inputtwo}
        placeholder="Nome do Link"
        placeholderTextColor="#888"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
 
    backgroundColor: '#2C363F', // só pra destacar o input branco
  },
  inputtwo: {
    width: '90%',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    fontSize: 16,
    color: '#333333',
    borderWidth: 1,
    borderColor: '#CCC',
    
    
  },
});
