import { StyleSheet, Text } from 'react-native';

export function Relogio({ segundosTotais }) {
  const data = new Date(segundosTotais * 1000);
  const opcoes = { minute: "2-digit", second: "2-digit" };

  return (
    <Text style={estilos.relogio}>
      {data.toLocaleTimeString("pt-br", opcoes)}
    </Text>
  );
}

const estilos = StyleSheet.create({
  relogio: {
    fontSize: 54,
    color: '#FFF',
    fontWeight: 'bold',
    textAlign: "center",
  },
});
