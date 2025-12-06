import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Title, Checkbox, Button, ActivityIndicator, List } from 'react-native-paper';
import { getAttendance, submitAttendance, AttendanceRecord } from '../../services/education';

export default function TeacherAttendanceScreen() {
  const [loading, setLoading] = useState(true);
  const [students, setStudents] = useState<AttendanceRecord[]>([]);
  const date = new Date().toISOString().split('T')[0]; // Today's date

  useEffect(() => {
    loadAttendance();
  }, []);

  const loadAttendance = async () => {
    setLoading(true);
    const data = await getAttendance(date);
    setStudents(data);
    setLoading(false);
  };

  const toggleAttendance = (id: string) => {
    setStudents(students.map(s => 
      s.id === id ? { ...s, present: !s.present } : s
    ));
  };

  const handleSubmit = async () => {
    setLoading(true);
    await submitAttendance(students);
    setLoading(false);
    // Show success message or navigate back
  };

  return (
    <View style={styles.container}>
      <Title style={styles.title}>Attendance - {date}</Title>
      
      {loading ? (
        <ActivityIndicator animating={true} style={styles.loader} />
      ) : (
        <ScrollView>
          {students.map((student) => (
             <List.Item
                key={student.id}
                title={student.studentName}
                right={() => (
                  <Checkbox
                    status={student.present ? 'checked' : 'unchecked'}
                    onPress={() => toggleAttendance(student.id)}
                  />
                )}
             />
          ))}
          <Button mode="contained" onPress={handleSubmit} style={styles.button}>
            Submit Attendance
          </Button>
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
  },
  button: {
    marginTop: 20,
  }
});
