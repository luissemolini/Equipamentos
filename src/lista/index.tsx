import React, { useState } from 'react';
import { View, Text, FlatList, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { styles } from './style';

interface Equipamento {
  id: string;
  nome: string;
  descricao: string;
  sala: string;
}

const ListScreen = () => {
  const [equipamentos, setEquipamentos] = useState<Equipamento[]>([]);

  useFocusEffect(
    React.useCallback(() => {
      loadEquipamentos();
    }, [])
  );

  const loadEquipamentos = async () => {
    try {
      const savedEquipamentos = await AsyncStorage.getItem('@equipamentos');

      if (savedEquipamentos) {
        setEquipamentos(JSON.parse(savedEquipamentos));
      } else {
        setEquipamentos([]);
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os equipamentos.');
    }
  };

  const renderItem = ({ item }: { item: Equipamento }) => (
    <View style={styles.card}>
      <Text style={styles.titulo}>{item.nome}</Text>

      <Text style={styles.descricao}>
        {item.descricao}
      </Text>

      <Text>
        <Text style={{ fontWeight: 'bold' }}>Sala: </Text>
        {item.sala}
      </Text>
    </View>
  );

  return (
    <SafeAreaView
      style={styles.container}
      edges={['left', 'right', 'bottom']}
    >
      <FlatList
        data={equipamentos}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 20 }}>
            Nenhum equipamento cadastrado.
          </Text>
        }
      />
    </SafeAreaView>
  );
};

export default ListScreen;