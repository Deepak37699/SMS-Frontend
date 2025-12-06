import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Title, DataTable, FAB, Portal, Dialog, Button, TextInput, ActivityIndicator } from 'react-native-paper';
import { getUsers, addUser, deleteUser, User } from '../../services/user';

export default function AdminUsersScreen() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(false);
  const [newUser, setNewUser] = useState({ first_name: '', last_name: '', email: '', role: 'STUDENT' });

  const loadUsers = async () => {
    setLoading(true);
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (error) {
        console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleAddUser = async () => {
    if (!newUser.email || !newUser.first_name || !newUser.last_name) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    await addUser(newUser as any);
    setVisible(false);
    setNewUser({ first_name: '', last_name: '', email: '', role: 'STUDENT' });
    loadUsers();
  };

  const handleDeleteUser = async (id: string) => {
      Alert.alert('Confirm Delete', 'Are you sure you want to delete this user?', [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Delete', style: 'destructive', onPress: async () => {
              await deleteUser(id);
              loadUsers();
          }}
      ]);
  };

  return (
    <View style={styles.container}>
      <Title style={styles.title}>Manage Users</Title>
      
      {loading ? (
        <ActivityIndicator animating={true} style={styles.loader} />
      ) : (
        <ScrollView>
          <DataTable>
            <DataTable.Header>
              <DataTable.Title>Name</DataTable.Title>
              <DataTable.Title>Role</DataTable.Title>
              <DataTable.Title numeric>Action</DataTable.Title>
            </DataTable.Header>

            {users.map((user) => (
              <DataTable.Row key={user.id}>
                <DataTable.Cell>{user.first_name} {user.last_name}</DataTable.Cell>
                <DataTable.Cell>{user.role}</DataTable.Cell>
                <DataTable.Cell numeric>
                  <Button icon="delete" onPress={() => handleDeleteUser(user.id)} compact>Del</Button>
                </DataTable.Cell>
              </DataTable.Row>
            ))}
          </DataTable>
        </ScrollView>
      )}

      <Portal>
        <Dialog visible={visible} onDismiss={() => setVisible(false)}>
          <Dialog.Title>Add New User</Dialog.Title>
          <Dialog.Content>
            <TextInput
              label="First Name"
              value={newUser.first_name}
              onChangeText={text => setNewUser({...newUser, first_name: text})}
              style={styles.input}
            />
            <TextInput
              label="Last Name"
              value={newUser.last_name}
              onChangeText={text => setNewUser({...newUser, last_name: text})}
              style={styles.input}
            />
            <TextInput
              label="Email"
              value={newUser.email}
              onChangeText={text => setNewUser({...newUser, email: text})}
              style={styles.input}
              autoCapitalize="none"
            />
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setVisible(false)}>Cancel</Button>
            <Button onPress={handleAddUser}>Add</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => setVisible(true)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    marginBottom: 16,
  },
  loader: {
    marginTop: 20,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
  input: {
    marginBottom: 10,
    backgroundColor: 'transparent',
  }
});
