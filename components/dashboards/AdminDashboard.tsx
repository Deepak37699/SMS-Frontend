import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Text, Button, Avatar, Title, Paragraph } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useAuth } from '@/context/AuthContext';

export default function AdminDashboard() {
  const { user } = useAuth();
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Title>Admin Dashboard</Title>
        <Paragraph>Welcome, {user?.first_name}</Paragraph>
      </View>

      <View style={styles.statsContainer}>
        <Card style={styles.card}>
          <Card.Content>
            <Title>120</Title>
            <Paragraph>Students</Paragraph>
          </Card.Content>
        </Card>
        <Card style={styles.card}>
          <Card.Content>
            <Title>15</Title>
            <Paragraph>Teachers</Paragraph>
          </Card.Content>
        </Card>
      </View>

      <Card style={styles.actionCard}>
        <Card.Title title="Quick Actions" left={(props) => <Avatar.Icon {...props} icon="flash" />} />
        <Card.Content>
          <Button mode="contained" onPress={() => router.push('/admin/users')} style={styles.button}>Manage Users</Button>
          <Button mode="contained" onPress={() => router.push('/admin/academics')} style={styles.button}>Manage Academics</Button>
          <Button mode="contained" onPress={() => router.push('/admin/settings')} style={styles.button}>School Settings</Button>

        </Card.Content>
      </Card>
      
      <Card style={styles.actionCard}>
         <Card.Title title="School Details" left={(props) => <Avatar.Icon {...props} icon="school" />} />
         <Card.Content>
           <Text>School: {user?.school_details?.name || 'Main Admin'}</Text>
           <Text>Address: {user?.school_details?.address || 'N/A'}</Text>
         </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  header: {
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  card: {
    width: '48%',
  },
  actionCard: {
    marginBottom: 16,
  },
  button: {
    marginVertical: 4,
  },
});
