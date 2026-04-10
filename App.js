import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import Home from './pages/home';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Home />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#2C363F',
    padding: 16, // aqui precisa ter um valor numérico
   
  },
});
