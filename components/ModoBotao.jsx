import { Pressable, StyleSheet, Text } from 'react-native';

export function ModoBotao({ ativo, aoPressionar, texto }) {
  return (
    <Pressable
      style={ativo ? estilos.botaoAtivo : null}
      onPress={aoPressionar}
    >
      <Text style={estilos.textoBotao}>{texto}</Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  botaoAtivo: {
    backgroundColor: '#144480',
    borderRadius: 8,
  },
  textoBotao: {
    fontSize: 12.5,
    color: '#FFF',
    padding: 8,
  },
});
