import { View, Image } from 'react-native';
import Titulo from '../components/tittle';
import Imputo from '../components/inputo';
import Botao from '../components/button';
import Imputwo from '../components/inputwo';
import logo from '../components/logo.png';

export default function Home() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Titulo />
      <Image
        source={logo}
        style={{ width: 100, height: 100, marginBottom: 20 }}
      />
      <Imputwo />
      <Imputo />
      <Botao />
    </View>
  );
}
