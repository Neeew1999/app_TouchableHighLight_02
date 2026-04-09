import React from 'react';
import { View } from 'react-native';
import { estilos } from './src/styleSheet/estilos';
import Cabecalho from './src/styleSheet/Cabecalho';
import Corpo from './src/styleSheet/Corpo';
import Rodape from './src/styleSheet/Rodape';

function App() {
  return (
    <View style={estilos.fundo}>
      <Cabecalho />
      <Corpo />
      <Rodape />
    </View>
  );
}

export default App;
