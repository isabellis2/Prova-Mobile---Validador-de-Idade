import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet 
} from 'react-native';

export default function App() {
  // Estado para armazenar a idade digitada
  const [idade, setIdade] = useState('');

  // Estado para armazenar a mensagem de resposta
  const [mensagem, setMensagem] = useState('');

  // Função que verifica a idade
  const verificarIdade = () => {
    // Converte o valor digitado para número
    const idadeNumero = parseInt(idade);

    // Validação básica
    if (isNaN(idadeNumero)) {
      setMensagem('Por favor, digite uma idade válida.');
      return;
    }

    // Verifica se é maior ou igual a 18
    if (idadeNumero >= 18) {
      setMensagem('✅ Acesso permitido');
    } else {
      setMensagem('❌ Acesso negado');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Verificador de Idade</Text>

      {/* Campo de entrada */}
      <TextInput
        style={styles.input}
        placeholder="Digite sua idade"
        keyboardType="numeric"
        value={idade}
        onChangeText={setIdade}
      />

      {/* Botão */}
      <TouchableOpacity style={styles.botao} onPress={verificarIdade}>
        <Text style={styles.textoBotao}>Verificar</Text>
      </TouchableOpacity>

      {/* Resultado */}
      {mensagem !== '' && (
        <Text style={styles.resultado}>{mensagem}</Text>
      )}
    </View>
  );
}

// Estilos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    marginBottom: 15,
  },
  botao: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
  },
  resultado: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: 'bold',
  },
});