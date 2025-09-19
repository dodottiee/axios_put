import React, { useState, useEffect } from "react";
import { View, Text, Button, FlatList, StyleSheet, Alert } from "react-native";
import axios from "axios";

export default function App() {
  const [users, setUsers] = useState([]);

  const API_URL = "http://10.110.12.47:3000/users";

  const fetchUsers = async () => {
    try {
      const response = await axios.get(API_URL);
      setUsers(response.data);
    } catch (error) {
      console.error("Erro ao buscar usuários: ", error);
      Alert.alert("Erro", "Não foi possível carregar a lista de usuários.");
    }
  };

  const updateUser = async (id) => {
    try {
      const userToUpdate = users.find(user => user.id === id);
      
      if (!userToUpdate) return;

      const updatedData = {
        name: `${userToUpdate.name} (Atualizado)`,
        email: `updated.${userToUpdate.email}`,
      };

      await axios.put(`${API_URL}/${id}`, updatedData);
      
      fetchUsers(); 
      Alert.alert("Sucesso", "Usuário atualizado com sucesso!");

    } catch (error) {
      console.error(`Erro ao atualizar usuário ${id}: `, error);
      Alert.alert("Erro", "Não foi possível atualizar o usuário.");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Put - Atualizar Usuários</Text>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Text style={styles.itemText}>
              {item.name} - {item.email}
            </Text>
            <Button title="Atualizar" onPress={() => updateUser(item.id)} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    backgroundColor: '#fff',
    marginBottom: 10,
    borderRadius: 5,
  },
  itemText: {
    fontSize: 16,
    flex: 1, 
  },
});