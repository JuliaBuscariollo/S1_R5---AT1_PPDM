// Importa a barra de status do Expo
import { StatusBar } from 'expo-status-bar';

// Hooks de navegação
import { useNavigation, useRoute } from '@react-navigation/native';

// Hooks de estado e ciclo de vida
import { useState, useEffect } from 'react';

// Componentes do React Native
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert
} from 'react-native';

// Componente de seleção (dropdown)
import { Picker } from '@react-native-picker/picker';

// API
import API from '../../api/api';

export default function ProdutoScreenEditar() {

  // Hook para navegar entre telas
  const navigation = useNavigation();

  // Hook para receber parâmetros da tela anterior
  const route = useRoute();

  // Recupera o produto enviado pela tela de listagem
  const { produto } = route.params;

  // Estados do formulário
  const [nomeProduto, setNomeProduto] = useState('');
  const [valorProduto, setValorProduto] = useState('');
  const [categorias, setCategorias] = useState([]);
  const [categoriaId, setCategoriaId] = useState(null);

  // Executa ao abrir a tela
  useEffect(() => {

    async function carregarDados() {

      try {

        console.log('Produto recebido:', produto);

        // Busca categorias cadastradas
        const response = await API.get('/categorias');
        console.log(response.data.result);
        
        setCategorias(
          response.data.result
        );

        // Preenche os campos com os dados atuais do produto
        setNomeProduto(produto.NomeProduto || '');

        setValorProduto(
          produto.Valor
            ? String(produto.Valor)
            : ''
        );

        setCategoriaId(
          produto.CategoriaId || null
        );

      } catch (error) {

        console.log(error);

        Alert.alert(
          'Erro',
          'Não foi possível carregar os dados'
        );
      }
    }

    carregarDados();

  }, []);

  // Função responsável por atualizar o produto
  async function salvar() {

    // Validação do nome
    if (!nomeProduto || nomeProduto.trim().length < 3) {

      Alert.alert(
        'Atenção',
        'Informe corretamente o nome do produto'
      );

      return;
    }

    // Validação da categoria
    if (!categoriaId) {

      Alert.alert(
        'Atenção',
        'Selecione uma categoria'
      );

      return;
    }

    // Validação do valor
    if (!valorProduto || Number(valorProduto) <= 0) {

      Alert.alert(
        'Atenção',
        'Informe um valor válido'
      );

      return;
    }

    try {

      const dados = {
        nome: nomeProduto,
        valor: Number(valorProduto),
        idCategoria: categoriaId
      };

      console.log('ID PRODUTO:', produto.Id);
      console.log('DADOS ENVIADOS:', dados);

      const response = await API.put(
        `/produtos/${produto.Id}`,
        dados
      );

      console.log('RESPOSTA API:', response.data);

      Alert.alert(
        'Sucesso',
        'Produto atualizado com sucesso'
      );

      navigation.goBack();

    } catch (error) {

      console.log('ERRO COMPLETO:', error);

      console.log(
        'STATUS:',
        error.response?.status
      );

      console.log(
        'DADOS:',
        error.response?.data
      );

      Alert.alert(
        'Erro',
        error.response?.data?.message ||
        'Não foi possível atualizar o produto'
      );
    }
  }

  return (
    <View style={styles.container}>

      {/* Título da tela */}
      <Text style={styles.titulo}>
        Editar Produto
      </Text>

      {/* Barra de status */}
      <StatusBar style="auto" />

      {/* Campo nome do produto */}
      <TextInput
        placeholder="Digite o nome do produto"
        value={nomeProduto}
        onChangeText={setNomeProduto}
        style={styles.input}
      />

      {/* Campo valor do produto */}
      <TextInput
        placeholder="Digite o valor do produto"
        value={valorProduto}
        style={styles.input}
        keyboardType="numeric"
        onChangeText={(text) => {

          const cleaned = text.replace(
            /[^0-9.]/g,
            ''
          );

          const parts = cleaned.split('.');

          if (parts.length > 2) return;

          setValorProduto(cleaned);
        }}
      />

      {/* Lista de categorias */}
      <View style={styles.pickerContainer}>

        <Picker
          selectedValue={categoriaId}
          onValueChange={(itemValue) =>
            setCategoriaId(itemValue)
          }
        >

          <Picker.Item
            label="Selecione uma categoria"
            value={null}
          />

          {categorias.map((cat) => (

            <Picker.Item
              key={cat.Id}
              label={cat.Nome}
              value={cat.Id}
            />

          ))}

        </Picker>

      </View>

      {/* Botão cancelar */}
      <TouchableOpacity
        style={[styles.button, styles.cancelButton]}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.textButton}>
          Cancelar
        </Text>
      </TouchableOpacity>

      {/* Botão atualizar */}
      <TouchableOpacity
        style={[styles.button, styles.saveButton]}
        onPress={salvar}
      >
        <Text
          style={[
            styles.textButton,
            { color: '#fff' }
          ]}
        >
          Atualizar
        </Text>
      </TouchableOpacity>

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
    fontSize: 16,
    fontWeight: 'bold'
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 10,
    marginBottom: 16,
    width: '95%',
    height: 50
  },

  button: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginLeft: 8,
    width: '95%',
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10
  },

  cancelButton: {
    backgroundColor: "#eee",
  },

  saveButton: {
    backgroundColor: "#4CAF50",
  },

  pickerContainer: {
    width: '95%',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    marginBottom: 16,
  },

  textButton: {
    fontSize: 16
  }
});