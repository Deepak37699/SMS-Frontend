import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Text, Avatar, Title, Paragraph, ProgressBar } from 'react-native-paper';
import { useAuth } from '@/context/AuthContext';

export default function StudentDashboard() {
  const { user } = useAuth();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Title>Student Portal</Title>
        <Paragraph>Hi, {user?.first_name}!</Paragraph>
      </View>

      <View style={styles.statsContainer}>
         <Card style={styles.card}>
           <Card.Content>
             <Title>95%</Title>
             <Paragraph>Attendance</Paragraph>
             <ProgressBar progress={0.95} color="#4caf50" />
           </Card.Content>
         </Card>
      </View>

      <Card style={styles.card}>
        <Card.Title title="Upcoming Classes" left={(props) => <Avatar.Icon {...props} icon="clock-outline" />} />
        <Card.Content>
          <Paragraph>Mathematics - 10:00 AM</Paragraph>
          <Paragraph>Science - 11:30 AM</Paragraph>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Title title="Assignments Due" left={(props) => <Avatar.Icon {...props} icon="alert-circle-outline" />} />
        <Card.Content>
           <Paragraph>Math Homework (Ch. 5) - Due Tomorrow</Paragraph>
        </Card.Content>
      </Card>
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
  statsContainer: {
    marginBottom: 16,
  },
  card: {
    marginBottom: 16,
  },
});
