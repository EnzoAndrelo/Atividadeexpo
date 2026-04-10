import { View, StyleSheet, Text } from 'react-native';

export default function Titulo() {
  return (
    <View style={styles.container}>
      <Text style={styles.tittle}>LinkStack</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  tittle: {
    fontSize: 28,   
    color: '#FFFFFF', 
    fontWeight: 'bold', 
  },
});
