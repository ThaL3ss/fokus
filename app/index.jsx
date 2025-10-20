import { useEffect, useRef, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { BotaoPrincipal } from "../components/BotaoPrincipal";
import { ModoBotao } from "../components/ModoBotao";
import { Relogio } from "../components/Relogio";

const modosPomodoro = [
  { id: "foco", tempo: 25 * 60, imagem: require("./foco.png"), nome: "Foco" },
  { id: "curta", tempo: 5 * 60, imagem: require("./curto.png"), nome: "Pausa curta" },
  { id: "longa", tempo: 15 * 60, imagem: require("./longo.png"), nome: "Pausa longa" },
];

export default function Index() {
  const [modoAtual, setModoAtual] = useState(modosPomodoro[0]);
  const [segundosRestantes, setSegundosRestantes] = useState(modoAtual.tempo);
  const [contando, setContando] = useState(false);
  const cronometroRef = useRef(null);

  useEffect(() => {
    setSegundosRestantes(modoAtual.tempo);
    clearInterval(cronometroRef.current);
    setContando(false);
  }, [modoAtual]);

  const alternarContagem = () => {
    if (contando) {
      clearInterval(cronometroRef.current);
      cronometroRef.current = null;
      setContando(false);
    } else {
      cronometroRef.current = setInterval(() => {
        setSegundosRestantes((prev) => {
          if (prev <= 1) {
            clearInterval(cronometroRef.current);
            setContando(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      setContando(true);
    }
  };

  useEffect(() => {
    return () => clearInterval(cronometroRef.current);
  }, []);

  return (
    <View style={estilos.container}>
      <Image source={modoAtual.imagem} />
      <View style={estilos.bloco}>
        <View style={estilos.modos}>
          {modosPomodoro.map((m) => (
            <ModoBotao
              key={m.id}
              ativo={modoAtual.id === m.id}
              aoPressionar={() => setModoAtual(m)}
              texto={m.nome}
            />
          ))}
        </View>

        <Relogio segundosTotais={segundosRestantes} />
        <BotaoPrincipal
          aoClicar={alternarContagem}
          titulo={contando ? "Pausar" : "Iniciar"}
        />
      </View>

      <View style={estilos.footer}>
        <Text style={estilos.footerText}>
          Desenvolvido por Thales
        </Text>
            <Text style={estilos.footerText}>
            Com fins de aprovação na UC
        </Text>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#021123",
    gap: 40,
  },
  bloco: {
    padding: 24,
    backgroundColor: "#14448080",
    width: "80%",
    borderRadius: 32,
    borderWidth: 2,
    borderColor: "#144480",
    gap: 32,
  },
  modos: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  footer: {
    width: "80%",
  },
  footerText: {
    color: "#98A0A8",
    fontSize: 12.5,
    textAlign: "center",
  },
});
