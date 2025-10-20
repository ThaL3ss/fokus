import { Pressable, StyleSheet, Text } from "react-native";

export const BotaoPrincipal = ({ aoClicar, titulo }) => {
  return (
    <Pressable style={estilos.botao} onPress={aoClicar}>
      <Text style={estilos.texto}>{titulo}</Text>
    </Pressable>
  );
};

const estilos = StyleSheet.create({
  botao: {
    backgroundColor: '#B872FF',
    borderRadius: 32,
    padding: 8,
  },
  texto: {
    fontSize: 18,
    color: '#021123',
    textAlign: "center",
    fontWeight: 'bold',
  },
});
