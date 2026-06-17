import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { styles } from './style';

const CadastroScreen = () => {
  const navigation = useNavigation();

  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [sala, setSala] = useState('');

  const handleSalvar = async () => {
    if (!nome || !descricao || !sala) {
      Alert.alert('Erro', 'Preencha todos os campos!');
      return;
    }

    try {
      const savedEquipamentos = await AsyncStorage.getItem('@equipamentos');
      const equipamentos = savedEquipamentos
        ? JSON.parse(savedEquipamentos)
        : [];

      const novoEquipamento = {
        id: Math.random().toString(36).slice(2, 11),
        nome,
        descricao,
        sala,
      };

      const listaAtualizada = [...equipamentos, novoEquipamento];

      await AsyncStorage.setItem(
        '@equipamentos',
        JSON.stringify(listaAtualizada)
      );

      Alert.alert('Sucesso', 'Equipamento cadastrado!');
      navigation.goBack();
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível cadastar o equipamento.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Novo Equipamento</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome do equipamento"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Descrição completa"
        value={descricao}
        onChangeText={setDescricao}
        multiline
      />

      <TextInput
        style={styles.input}
        placeholder="Sala que o equipamento está alocado"
        value={sala}
        onChangeText={setSala}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleSalvar}
      >
        <Text style={styles.buttonText}>
          Cadastrar Equipamento
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.cancelButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.cancelText}>Cancelar</Text>
      </TouchableOpacity>
    </View>
  );
};

export default CadastroScreen;