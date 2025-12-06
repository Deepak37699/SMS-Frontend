import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Title, TextInput, Button, Card, Snackbar } from 'react-native-paper';
import { useAuth } from '@/context/AuthContext';

export default function AdminSettingsScreen() {
  const { user } = useAuth();
  const [schoolName, setSchoolName] = useState(user?.school_details?.name || 'Knowledge Academy');
  const [address, setAddress] = useState(user?.school_details?.address || '123 Education Lane');
  const [snackbarVisible, setSnackbarVisible] = useState(false);

  const handleSave = () => {
    // Mock save
    setSnackbarVisible(true);
  };

  return (
    <ScrollView style={styles.container}>
      <Title style={styles.title}>School Settings</Title>

      <Card style={styles.card}>
        <Card.Title title="General Information" />
        <Card.Content>
          <TextInput
            label="School Name"
            value={schoolName}
            onChangeText={setSchoolName}
            style={styles.input}
            mode="outlined"
          />
          <TextInput
            label="Address"
            value={address}
            onChangeText={setAddress}
            style={styles.input}
            mode="outlined"
            multiline
          />
        </Card.Content>
        <Card.Actions>
            <Button mode="contained" onPress={handleSave}>Save Changes</Button>
        </Card.Actions>
      </Card>

      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
      >
        Settings saved successfully!
      </Snackbar>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    marginBottom: 20,
  },
  card: {
    marginBottom: 20,
  },
  input: {
    marginBottom: 16,
  },
});
