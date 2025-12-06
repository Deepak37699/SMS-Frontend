import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Title, List, Avatar, ActivityIndicator } from 'react-native-paper';
import { getStudentsForTeacher } from '../../services/education';

export default function TeacherStudentsScreen() {
  const [students, setStudents] = useState<{id: string, name: string}[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStudents = async () => {
      const data = await getStudentsForTeacher('current');
      setStudents(data);
      setLoading(false);
    };
    loadStudents();
  }, []);

  return (
    <View style={styles.container}>
      <Title style={styles.title}>My Students</Title>
      
      {loading ? (
        <ActivityIndicator animating={true} style={styles.loader} />
      ) : (
        <ScrollView>
          {students.map((student) => (
            <List.Item
              key={student.id}
              title={student.name}
              left={props => <Avatar.Text {...props} label={student.name.substring(0, 2).toUpperCase()} size={40} />}
            />
          ))}
        </ScrollView>
      )}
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
    marginBottom: 20,
  },
  loader: {
    marginTop: 20,
  }
});
