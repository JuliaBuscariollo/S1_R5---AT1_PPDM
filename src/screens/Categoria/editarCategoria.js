import { StatusBar } from 'expo-status-bar';
// Hook para navegação entre telas
import { useNavigation, useRoute } from '@react-navigation/native';
// Hooks de estado e ciclo de vida
import { useState, useEffect } from 'react';
// Componentes básicos do React Native
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';

// Importa a instância configurada do axios com a URL base da API
import API from '../../api/api.js';

export default function CategoriaScreenEditar() {

  // Hook para acessar os parâmetros recebidos pela navegação
  const route = useRoute();

  // Hook para controlar navegação (voltar, ir para outra tela, etc)
  const navigation = useNavigation();

  // Estado para armazenar o ID da categoria
  const [idCategoria, setIdCategoria] = useState(null);

  // Estado para armazenar o nome da categoria
  const [nomeCategoria, setNomeCategoria] = useState('');

  // Estado para armazenar a descrição da categoria
  const [descricaoCategoria, setDescricaoCategoria] = useState('');

  useEffect(() => {
    // Quando a tela recebe parâmetros, preenche os estados
    if (route.params?.categoria) {
      console.log('Categoria recebida:', route.params.categoria);
      setIdCategoria(route.params.categoria.Id);
      setNomeCategoria(route.params.categoria.Nome);
      setDescricaoCategoria(route.params.categoria.Descricao);
    }
  }, [route.params]);

  // Função para salvar (editar) a categoria
  async function salvar() {

    // Validação do nome
    if (!nomeCategoria || nomeCategoria.trim().length < 3) {
      Alert.alert('Atenção', 'Informe corretamente o nome da categoria');
      return;
    }

    // Validação da descrição
    if (!descricaoCategoria || descricaoCategoria.trim().length < 3) {
      Alert.alert('Atenção', 'Informe corretamente a descrição da categoria');
      return;
    }

    // Validação do ID
    if (!idCategoria || idCategoria <= 0) {
      Alert.alert('Atenção', 'Verifique o ID da categoria');
      return;
    }

    try {
      // Log para confirmar os dados enviados
      console.log('Enviando:', { nome: nomeCategoria, descricao: descricaoCategoria });

      // Atualiza a categoria na API com os campos em minúsculo conforme o back-end espera
      await API.put(`/categorias/${idCategoria}`, {
        nome: nomeCategoria,
        descricao: descricaoCategoria
      });

      Alert.alert('Sucesso', 'Categoria atualizada com sucesso!');

      // Volta para a tela anterior após salvar
      navigation.goBack();

    } catch (error) {
      // Loga o erro completo para identificar o problema
      console.log('Status:', error.response?.status);
      console.log('Mensagem:', error.response?.data);
      console.log('Erro completo:', error.message);

      Alert.alert('Erro', 'Não foi possível atualizar a categoria');
    }
  }

  return (
    <View style={styles.container}>

      {/* Título da tela */}
      <Text style={styles.titulo}>Editar Categoria</Text>

      {/* Barra de status do sistema */}
      <StatusBar style="auto" />

      {/* Input do ID — apenas exibição, não editável */}
      <TextInput
        value={idCategoria ? String(idCategoria) : ''}
        editable={false}
        style={[styles.input, styles.inputDisabled]}
      />

      {/* Input do nome da categoria */}
      <TextInput
        placeholder="Digite o nome da categoria"
        value={nomeCategoria}
        onChangeText={setNomeCategoria} // atualiza estado conforme digitação
        style={styles.input}
      />

      {/* Input da descrição da categoria */}
      <TextInput
        placeholder="Digite a descrição da categoria"
        value={descricaoCategoria}
        onChangeText={setDescricaoCategoria} // atualiza estado conforme digitação
        style={[styles.input, styles.inputMultiline]}
        multiline={true}      // permite múltiplas linhas
        numberOfLines={3}     // altura inicial de 3 linhas
      />

      {/* Área dos botões */}
      <View style={styles.actions}>

        {/* Botão cancelar */}
        <TouchableOpacity
          style={[styles.button, styles.cancelButton]}
          onPress={() => navigation.goBack()}
        >
          <Text>Cancelar</Text>
        </TouchableOpacity>

        {/* Botão salvar */}
        <TouchableOpacity
          style={[styles.button, styles.saveButton]}
          onPress={salvar}
        >
          <Text style={{ color: "#fff" }}>Salvar</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

// Estilos da tela
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  titulo: {
    marginTop: 25,
    marginBottom: 25,
    fontSize: 18,
    fontWeight: 'bold'
  },
  input: {
    borderWidth: 1,
    borderColor: "#ffffff",
    borderRadius: 10,
    padding: 10,
    marginBottom: 16,
    width: '95%'
  },
  actions: {
    flexDirection: "row",       // botões lado a lado
    justifyContent: "flex-end", // alinhados à direita
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginLeft: 8,
  },
  cancelButton: {
    backgroundColor: "#ffffff", // botão neutro
  },
  saveButton: {
    backgroundColor: "#6b009d", // botão de ação (salvar)
  },
});