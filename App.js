import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  StatusBar,
} from "react-native";

export default function App() {
  const [novaTarefa, setNovaTarefa] = useState("");
  const [listaTarefas, setListaTarefas] = useState([]);
  const [isDark, setIsDark] = useState(true);

  const adicionarTarefa = () => {
    if (novaTarefa.trim() === "") return;
    const tarefaObjeto = {
      id: String(Date.now()),
      texto: novaTarefa,
    };
    setListaTarefas([...listaTarefas, tarefaObjeto]);
    setNovaTarefa("");
  };

  const removerTarefa = (idParaRemover) => {
    const listaFiltrada = listaTarefas.filter((item) => item.id !== idParaRemover);
    setListaTarefas(listaFiltrada);
  };

  const theme = isDark ? darkTheme : lightTheme;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
      
      <View style={styles.header}>
        <Text style={[styles.titulo, { color: theme.text }]}>MY TASKS</Text>
        <TouchableOpacity 
          style={[styles.botaoTema, { borderColor: theme.primary }]} 
          onPress={() => setIsDark(!isDark)}
        >
          <Text style={{ fontSize: 20 }}>{isDark ? "⚪" : "⚫"}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={[styles.input, { 
            backgroundColor: theme.card, 
            color: theme.text, 
            borderColor: theme.primary 
          }]}
          placeholder="O QUE FAREMOS?"
          placeholderTextColor="#666"
          value={novaTarefa}
          onChangeText={setNovaTarefa}
        />
        <TouchableOpacity
          style={[styles.botaoAdicionar, { backgroundColor: theme.primary }]}
          onPress={adicionarTarefa}
        >
          <Text style={styles.textoBotaoAdicionar}>ADD</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={listaTarefas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.itemLista, { backgroundColor: theme.card, borderLeftColor: theme.primary }]}>
            <Text style={[styles.textoItem, { color: theme.text }]}>{item.texto}</Text>
            <TouchableOpacity
              style={styles.botaoRemover}
              onPress={() => removerTarefa(item.id)}
            >
              <Text style={styles.textoBotaoRemover}>DEL</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={() => (
          <Text style={[styles.textoVazio, { color: theme.text + '80' }]}>
            LISTA VAZIA... 💀
          </Text>
        )}
      />
    </View>
  );
}

const darkTheme = {
  background: "#000000",
  text: "#FFFFFF",
  card: "#1A1A1A",
  primary: "#FF0000",
};

const lightTheme = {
  background: "#FFFFFF",
  text: "#000000",
  card: "#F2F2F2",
  primary: "#CC0000",
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },
  titulo: {
    fontSize: 32,
    fontWeight: "900",
    fontFamily: "serif", // Fonte serifada para um estilo mais clássico/pesado
    letterSpacing: 2,
  },
  botaoTema: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  inputContainer: {
    flexDirection: "row",
    marginBottom: 25,
  },
  input: {
    flex: 1,
    height: 55,
    borderRadius: 0, // Estilo quadrado para um look mais agressivo
    paddingHorizontal: 15,
    fontSize: 14,
    fontFamily: "monospace", // Estilo de código/terminal
    borderWidth: 1,
  },
  botaoAdicionar: {
    width: 70,
    height: 55,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 5,
  },
  textoBotaoAdicionar: {
    color: "#FFF",
    fontSize: 14,
    fontWeight: "bold",
    fontFamily: "sans-serif-condensed",
  },
  itemLista: {
    flexDirection: "row",
    padding: 18,
    marginBottom: 12,
    alignItems: "center",
    justifyContent: "space-between",
    borderLeftWidth: 5, // Detalhe lateral em vermelho
  },
  textoItem: {
    fontSize: 16,
    flex: 1,
    fontFamily: "serif",
  },
  botaoRemover: {
    marginLeft: 10,
  },
  textoBotaoRemover: {
    color: "#FF0000",
    fontWeight: "bold",
    fontSize: 12,
    fontFamily: "monospace",
    textDecorationLine: "underline",
  },
  textoVazio: {
    textAlign: "center",
    fontSize: 14,
    marginTop: 50,
    fontFamily: "monospace",
    letterSpacing: 3,
  },
});