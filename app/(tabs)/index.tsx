import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text, ActivityIndicator } from 'react-native-paper';
import { useAuth } from '@/context/AuthContext';
import AdminDashboard from '@/components/dashboards/AdminDashboard';
import TeacherDashboard from '@/components/dashboards/TeacherDashboard';
import StudentDashboard from '@/components/dashboards/StudentDashboard';

export default function HomeScreen() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!user) {
     // Optional: Should be handled by AuthContext redirect, but safe fallback
     return (
       <View style={styles.centered}>
         <Text>Not Authenticated</Text>
       </View>
     );
  }

  switch (user.role) {
    case 'ADMIN':
      return <AdminDashboard />;
    case 'PRINCIPAL':
      return <AdminDashboard />; // Principal sees Admin view for now
    case 'TEACHER':
      return <TeacherDashboard />;
    case 'STUDENT':
      return <StudentDashboard />;
    case 'PARENT':
      // Fallback for parent or others if not implemented yet
      return (
        <View style={styles.centered}>
          <Text>Parent Dashboard Coming Soon</Text>
        </View>
      );
    default:
      return (
        <View style={styles.centered}>
          <Text>Unknown Role: {user.role}</Text>
        </View>
      );
  }
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
