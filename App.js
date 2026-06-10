import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function App() {
  const [valor, setValor] = useState("");
  const [resultado, setResultado] = useState("");
  const [historico, setHistorico] = useState([]);
  const [favoritos, setFavoritos] = useState([]);
  const [comparacoes, setComparacoes] = useState([]);

  const [origem, setOrigem] = useState("BRL");
  const [destino, setDestino] = useState("USD");

  const taxas = {
    BRL: 1,
    USD: 5.5,
    EUR: 6.3,
  };

  const gerarComparacoes = (valorDigitado) => {
    const valorEmReais =
      parseFloat(valorDigitado) * taxas[origem];

    const moedas = ["BRL", "USD", "EUR"];

    const lista = moedas
      .filter((m) => m !== origem)
      .map((m) => ({
        moeda: m,
        valor: (valorEmReais / taxas[m]).toFixed(2),
      }));

    setComparacoes(lista);
  };

  const converter = () => {
    if (!valor || isNaN(valor)) {
      setResultado("Digite um valor válido");
      return;
    }

    const valorEmReais =
      parseFloat(valor) * taxas[origem];

    const convertido =
      valorEmReais / taxas[destino];

    const textoResultado =
      `${parseFloat(valor).toFixed(2)} ${origem} = ${convertido.toFixed(
        2
      )} ${destino}`;

    setResultado(textoResultado);

    setHistorico((prev) => [
      textoResultado,
      ...prev.slice(0, 4),
    ]);

    gerarComparacoes(valor);
  };

  const inverterMoedas = () => {
    const temp = origem;
    setOrigem(destino);
    setDestino(temp);
  };

  const adicionarFavorito = () => {
    const favorito = `${origem} → ${destino}`;

    if (!favoritos.includes(favorito)) {
      setFavoritos((prev) => [...prev, favorito]);
    }
  };

  const carregarFavorito = (fav) => {
    const moedas = fav.split(" → ");
    setOrigem(moedas[0]);
    setDestino(moedas[1]);
  };

  const limpar = () => {
    setValor("");
    setResultado("");
    setComparacoes([]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>
        💱 Conversor de Moedas
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o valor"
        keyboardType="numeric"
        value={valor}
        onChangeText={setValor}
      />

      <Text style={styles.label}>
        Moeda de Origem
      </Text>

      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={origem}
          onValueChange={(value) =>
            setOrigem(value)
          }
        >
          <Picker.Item
            label="Real (BRL)"
            value="BRL"
          />
          <Picker.Item
            label="Dólar (USD)"
            value="USD"
          />
          <Picker.Item
            label="Euro (EUR)"
            value="EUR"
          />
        </Picker>
      </View>

      <Text style={styles.label}>
        Moeda de Destino
      </Text>

      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={destino}
          onValueChange={(value) =>
            setDestino(value)
          }
        >
          <Picker.Item
            label="Real (BRL)"
            value="BRL"
          />
          <Picker.Item
            label="Dólar (USD)"
            value="USD"
          />
          <Picker.Item
            label="Euro (EUR)"
            value="EUR"
          />
        </Picker>
      </View>

      <TouchableOpacity
        style={styles.botao}
        onPress={converter}
      >
        <Text style={styles.textoBotao}>
          Converter
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.botao, styles.botaoFavorito]}
        onPress={adicionarFavorito}
      >
        <Text style={styles.textoBotao}>
          ⭐ Favoritar Conversão
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.botao, styles.botaoInverter]}
        onPress={inverterMoedas}
      >
        <Text style={styles.textoBotao}>
          🔄 Inverter Moedas
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.botao, styles.botaoLimpar]}
        onPress={limpar}
      >
        <Text style={styles.textoBotao}>
          Limpar
        </Text>
      </TouchableOpacity>

      {resultado !== "" && (
        <View style={styles.caixaResultado}>
          <Text style={styles.resultado}>
            {resultado}
          </Text>
        </View>
      )}

      <Text style={styles.subtitulo}>
        📊 Comparação Rápida
      </Text>

      {comparacoes.map((item, index) => (
        <View
          key={index}
          style={styles.itemHistorico}
        >
          <Text>
            {valor} {origem} = {item.valor}{" "}
            {item.moeda}
          </Text>
        </View>
      ))}

      <Text style={styles.subtitulo}>
        ⭐ Favoritos
      </Text>

      {favoritos.length === 0 ? (
        <Text>Nenhum favorito salvo.</Text>
      ) : (
        favoritos.map((fav, index) => (
          <TouchableOpacity
            key={index}
            style={styles.itemHistorico}
            onPress={() =>
              carregarFavorito(fav)
            }
          >
            <Text>{fav}</Text>
          </TouchableOpacity>
        ))
      )}

      <Text style={styles.subtitulo}>
        📜 Histórico
      </Text>

      {historico.length === 0 ? (
        <Text>
          Nenhuma conversão realizada.
        </Text>
      ) : (
        historico.map((item, index) => (
          <View
            key={index}
            style={styles.itemHistorico}
          >
            <Text>{item}</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 25,
    backgroundColor: "#EAF4FF",
  },

  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 30,
    marginBottom: 20,
    color: "#0A3D91",
  },

  input: {
    backgroundColor: "#FFF",
    borderRadius: 15,
    padding: 15,
    fontSize: 18,
    marginBottom: 15,
  },

  label: {
    fontWeight: "bold",
    marginBottom: 5,
  },

  pickerContainer: {
    backgroundColor: "#FFF",
    borderRadius: 15,
    marginBottom: 15,
  },

  botao: {
    backgroundColor: "#0066FF",
    padding: 15,
    borderRadius: 15,
    marginTop: 10,
  },

  botaoFavorito: {
    backgroundColor: "#F4B400",
  },

  botaoInverter: {
    backgroundColor: "#34A853",
  },

  botaoLimpar: {
    backgroundColor: "#EA4335",
  },

  textoBotao: {
    color: "#FFF",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },

  caixaResultado: {
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 20,
    marginTop: 20,
  },

  resultado: {
    textAlign: "center",
    fontSize: 22,
    fontWeight: "bold",
    color: "#0066FF",
  },

  subtitulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 10,
    color: "#0A3D91",
  },

  itemHistorico: {
    backgroundColor: "#FFF",
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
  },
});