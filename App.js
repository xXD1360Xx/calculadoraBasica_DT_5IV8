import React, { useState } from 'react';
import { Text, View, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient'; 
import estilos from './styles';  
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';


export default function App() {
  
  const [resultado, setResultado] = useState('0');

  const teclear = (valor) => {
    if (resultado === '0') setResultado(valor);
    else setResultado(resultado + valor);
  };

  const borrar = () => setResultado('0');

  const calcular = () => {
    try { setResultado(eval(resultado).toString()); }
    catch { setResultado('Error'); }
  };


  return (

    <SafeAreaProvider>

      <LinearGradient colors={['#2b004d', '#0d001a', '#000000']} style={estilos.fondo}>

        <SafeAreaView style={estilos.contenedorPrincipal}>

          <View style={estilos.contenedorResultado}>
          <Text style={estilos.resultado}>{resultado}</Text>
          </View>

          <View style={estilos.filaBorrar}>
            <Boton valor="C" onPress={borrar} estiloExtra={estilos.botonBorrar} />
          </View>

          <View style={estilos.fila}>
            <Boton valor="1" onPress={teclear} />
            <Boton valor="2" onPress={teclear} />
            <Boton valor="3" onPress={teclear} />
          </View>
        
          <View style={estilos.fila}>
            <Boton valor="4" onPress={teclear} />
            <Boton valor="5" onPress={teclear} />
            <Boton valor="6" onPress={teclear} />
          </View>

          <View style={estilos.fila}>
            <Boton valor="7" onPress={teclear} />
            <Boton valor="8" onPress={teclear} />
            <Boton valor="9" onPress={teclear} />
          </View>

          <View style={estilos.fila}>
            <Boton valor="/" onPress={teclear} />
            <Boton valor="0" onPress={teclear} />
            <Boton valor="." onPress={teclear} />
          </View>

          <View style={estilos.fila}>
            <Boton valor="+" onPress={teclear} />
            <Boton valor="-" onPress={teclear} />
            <Boton valor="×" onPress={() => teclear('*')} />
          </View>

          <View style={estilos.filaRestultado}>
            <Boton valor="=" onPress={calcular} estiloExtra={estilos.botonResultado} />
          </View>

        </SafeAreaView>

      </LinearGradient>

    </SafeAreaProvider>
  );
}

function Boton({ valor, onPress, estiloExtra }) {
  return (
    <TouchableOpacity
      style={[estilos.boton, estiloExtra]}
      onPress={() => onPress(valor)}
    >
      <Text style={estilos.textoBoton}>{valor}</Text>
    </TouchableOpacity>
  );
}