import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Text, Button, Avatar, Title, Paragraph } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useAuth } from '@/context/AuthContext';

export default function TeacherDashboard() {
  const { user } = useAuth();
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Title>Teacher Dashboard</Title>
        <Paragraph>Welcome, {user?.first_name}</Paragraph>
      </View>

      <Card style={styles.card}>
        <Card.Title title="Your Schedule" left={(props) => <Avatar.Icon {...props} icon="calendar" />} />
        <Card.Content>
          <Paragraph>No classes scheduled for today.</Paragraph>
        </Card.Content>
      </Card>

      <View style={styles.actionContainer}>
        <Button mode="contained" onPress={() => router.push('/teacher/attendance')} style={styles.button} icon="check">
          Take Attendance
        </Button>
        <Button mode="contained" onPress={() => router.push('/teacher/assignments')} style={styles.button} icon="book">
          Assignments
        </Button>
        <Button mode="contained" onPress={() => router.push('/teacher/students')} style={styles.button} icon="account-group">
          My Students
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  header: {
    marginBottom: 20,
  },
  card: {
    marginBottom: 16,
  },
  actionContainer: {
    gap: 10,
  },
  button: {
    marginVertical: 4,
  },
});
