import { StatusBar } from 'expo-status-bar';
// Hook para navegação entre telas
import { useNavigation } from '@react-navigation/native';
// Hooks de estado e ciclo de vida
import { useState } from 'react';
// Componentes básicos do React Native
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert
} from 'react-native';

// Importa a instância configurada do axios com a URL base da API
import API from '../../api/api.js';

export default function CategoriaScreenIncluir() {

  // Hook para controlar navegação
  const navigation = useNavigation();

  // Estado para armazenar o nome da categoria digitado
  const [nomeCategoria, setNomeCategoria] = useState('');

  // Estado para armazenar a descrição da categoria digitada
  const [descricaoCategoria, setDescricaoCategoria] = useState('');

  // Função responsável por salvar a nova categoria
  async function salvar() {

    // Validação do nome
    if (!nomeCategoria || nomeCategoria.trim().length < 3) {
      Alert.alert(
        'Atenção',
        'Informe corretamente o nome da categoria'
      );
      return;
    }

    // Validação da descrição
    if (!descricaoCategoria || descricaoCategoria.trim().length < 3) {
      Alert.alert(
        'Atenção',
        'Informe corretamente a descrição da categoria'
      );
      return;
    }

    try {

      console.log('Enviando:', {
        nome: nomeCategoria,
        descricao: descricaoCategoria
      });

      await API.post('/categorias', {
        nome: nomeCategoria,
        descricao: descricaoCategoria
      });

      Alert.alert(
        'Sucesso',
        'Categoria incluída com sucesso!'
      );

      navigation.goBack();

    } catch (error) {
      Alert.alert(
        'Erro',
        error.response?.data?.message ||
        error.message ||
        'Não foi possível incluir a categoria'
      );
    }
  }

  return (
    <View style={styles.container}>

      {/* Título da tela */}
      <Text style={styles.titulo}>Incluir Categoria</Text>

      {/* Barra de status do sistema */}
      <StatusBar style="auto" />

      {/* Input para digitar o nome da categoria */}
      <TextInput
        placeholder="Digite o nome da categoria"
        value={nomeCategoria}
        onChangeText={setNomeCategoria}
        style={styles.input}
      />

      {/* Input para digitar a descrição da categoria */}
      <TextInput
        placeholder="Digite a descrição da categoria"
        value={descricaoCategoria}
        onChangeText={setDescricaoCategoria}
        style={[styles.input, styles.inputMultiline]}
        multiline
        numberOfLines={3}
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
          <Text style={{ color: '#fff' }}>Salvar</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7eafd',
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
    borderColor: '#ffffff',
    borderRadius: 10,
    padding: 10,
    marginBottom: 16,
    width: '95%'
  },

  inputMultiline: {
    height: 80,
    textAlignVertical: 'top'
  },

  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },

  button: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginLeft: 8,
  },

  cancelButton: {
    backgroundColor: '#ffffff',
  },

  saveButton: {
    backgroundColor: '#6b009d',
  },
});