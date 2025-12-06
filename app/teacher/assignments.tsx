import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Title, Card, Button, FAB, Portal, Dialog, TextInput, Paragraph } from 'react-native-paper';
import { getAssignments, createAssignment, Assignment } from '../../services/education';

export default function TeacherAssignmentsScreen() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [visible, setVisible] = useState(false);
  const [newAssignment, setNewAssignment] = useState({ title: '', description: '', dueDate: '', classId: 'math101' });

  useEffect(() => {
    loadAssignments();
  }, []);

  const loadAssignments = async () => {
    const data = await getAssignments();
    setAssignments(data);
  };

  const handleCreate = async () => {
    await createAssignment(newAssignment as any);
    setVisible(false);
    setNewAssignment({ title: '', description: '', dueDate: '', classId: 'math101' });
    loadAssignments();
  };

  return (
    <View style={styles.container}>
      <Title style={styles.title}>Assignments</Title>
      
      <ScrollView>
        {assignments.map((assignment) => (
          <Card key={assignment.id} style={styles.card}>
            <Card.Title title={assignment.title} subtitle={`Due: ${assignment.dueDate}`} />
            <Card.Content>
              <Paragraph>{assignment.description}</Paragraph>
            </Card.Content>
          </Card>
        ))}
      </ScrollView>

      <Portal>
        <Dialog visible={visible} onDismiss={() => setVisible(false)}>
          <Dialog.Title>New Assignment</Dialog.Title>
          <Dialog.Content>
            <TextInput
              label="Title"
              value={newAssignment.title}
              onChangeText={text => setNewAssignment({...newAssignment, title: text})}
              style={styles.input}
            />
            <TextInput
              label="Description"
              value={newAssignment.description}
              onChangeText={text => setNewAssignment({...newAssignment, description: text})}
              style={styles.input}
              multiline
            />
            <TextInput
              label="Due Date (YYYY-MM-DD)"
              value={newAssignment.dueDate}
              onChangeText={text => setNewAssignment({...newAssignment, dueDate: text})}
              style={styles.input}
            />
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setVisible(false)}>Cancel</Button>
            <Button onPress={handleCreate}>Create</Button>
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
    marginBottom: 20,
  },
  card: {
    marginBottom: 16,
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
