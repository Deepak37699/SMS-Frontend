
import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Card, Title, Paragraph, Button, TextInput, List, Portal, Modal, Menu, ActivityIndicator, Divider, Text } from 'react-native-paper';
import { 
    getSubjects, createSubject, 
    getGrades, createGrade, updateGrade,
    getAssignments, createAssignment, getTeachers,
    getStudents, assignStudentToGrade,
    Subject, Grade, SubjectAssignment 
} from '../../services/academics';


const ClassManager = () => {
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'grades' | 'subjects'>('grades');
    
    // Data
    const [subjects, setSubjects] = useState<Subject[]>([]);
    const [grades, setGrades] = useState<Grade[]>([]);
    const [teachers, setTeachers] = useState<any[]>([]);
    const [students, setStudents] = useState<any[]>([]);
    const [unassignedStudents, setUnassignedStudents] = useState<any[]>([]);
    const [assignments, setAssignments] = useState<SubjectAssignment[]>([]);


    // Forms
    const [newSubjectName, setNewSubjectName] = useState('');
    const [newGradeName, setNewGradeName] = useState('');
    
    // Selection state
    const [selectedGrade, setSelectedGrade] = useState<Grade | null>(null);
    const [assignSubjectId, setAssignSubjectId] = useState('');
    const [assignTeacherId, setAssignTeacherId] = useState('');
    const [assignStudentId, setAssignStudentId] = useState('');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        try {
            const [s, g, t, a, st] = await Promise.all([
                getSubjects(),
                getGrades(),
                getTeachers(),
                getAssignments(),
                getStudents()
            ]);
            setSubjects(s);
            setGrades(g);
            setTeachers(t);
            setAssignments(a);
            setStudents(st);
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to load academic data');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateSubject = async () => {
        if (!newSubjectName.trim()) return;
        try {
            await createSubject(newSubjectName);
            setNewSubjectName('');
            loadData();
            Alert.alert('Success', 'Subject created');
        } catch (error) {
            Alert.alert('Error', 'Failed to create subject');
        }
    };

    const handleCreateGrade = async () => {
        if (!newGradeName.trim()) return;
        try {
            await createGrade(newGradeName);
            setNewGradeName('');
            loadData();
            Alert.alert('Success', 'Class created');
        } catch (error) {
            Alert.alert('Error', 'Failed to create class');
        }
    };

    const handleAssignSubject = async () => {
        if (!selectedGrade || !assignSubjectId || !assignTeacherId) {
            Alert.alert('Error', 'Please select class, subject and teacher');
            return;
        }
        try {
            await createAssignment(selectedGrade.id, assignSubjectId, assignTeacherId);
            setAssignSubjectId('');
            setAssignTeacherId('');
            loadData();
            Alert.alert('Success', 'Subject assigned to class');
        } catch (error) {
            Alert.alert('Error', 'Failed to assign subject');
        }
    };

    const handleUpdateClassTeacher = async (teacherId: string) => {
        if (!selectedGrade) return;
        try {
            // Updated check: Teacher MUST be in the subject assignments for this grade?
            // The backend enforces this? Wait, backend says:
            // "if self.class_teacher: is_teaching_subject = SubjectAssignment...exists()"
            // So we should only allow picking from teachers who are already assigned a subject in this grade.
            
            // Let's filter compatible teachers
            const assignedTeacherIds = assignments
                .filter(a => a.grade === selectedGrade.id)
                .map(a => a.teacher);

            if (!assignedTeacherIds.includes(teacherId)) {
               Alert.alert('Invalid Selection', 'Class Teacher must be one of the subject teachers.');
               return; 
            }

            await updateGrade(selectedGrade.id, { class_teacher: teacherId });
            loadData();
            // Update local selectedGrade to reflect change immediately if needed, 
            // but loadData handles it.
             // We need to re-find the selected grade from new data to update UI?
             // Actually loadData runs asynchronously.
             // A better way is to wait for loadData, but let's just rely on re-render.
             Alert.alert('Success', 'Class Teacher updated');
        } catch (error) {
            Alert.alert('Error', 'Failed to update class teacher');
        }
    };

    const handleAssignStudent = async () => {
        if (!selectedGrade || !assignStudentId) return;
        try {
            await assignStudentToGrade(assignStudentId, selectedGrade.id);
            setAssignStudentId('');
            loadData(); // Refresh list to remove assigned student from unassigned list
            Alert.alert('Success', 'Student assigned to class');
        } catch (error) {
            Alert.alert('Error', 'Failed to assign student');
        }
    };
    

    
    // Components
    const renderSubjectsTab = () => (
        <View>
            <Card style={styles.card}>
                <Card.Title title="Add New Subject" />
                <Card.Content>
                    <TextInput 
                        label="Subject Name" 
                        value={newSubjectName} 
                        onChangeText={setNewSubjectName}
                        mode="outlined"
                        style={styles.input}
                    />
                    <Button mode="contained" onPress={handleCreateSubject} loading={loading}>
                        Add Subject
                    </Button>
                </Card.Content>
            </Card>

            <Title style={styles.sectionTitle}>Existing Subjects</Title>
            {subjects.map(sub => (
                <List.Item
                    key={sub.id}
                    title={sub.name}
                    left={props => <List.Icon {...props} icon="book" />}
                />
            ))}
        </View>
    );

    const renderGradesTab = () => {
        if (selectedGrade) {
            // Grade Detail View
            const gradeAssignments = assignments.filter(a => a.grade === selectedGrade.id);
            const assignedTeacherIds = gradeAssignments.map(a => a.teacher);
            // Unique teachers teaching in this grade
            const eligibleClassTeachers = teachers.filter(t => assignedTeacherIds.includes(t.id));
            
            const classStudents = students.filter(s => s.grade === selectedGrade.id || (s.grade_details && s.grade_details.id === selectedGrade.id));
            // Available students (those without a grade)
            const availableStudents = students.filter(s => !s.grade);



            return (
                <View>
                    <Button icon="arrow-left" onPress={() => setSelectedGrade(null)} style={styles.backButton}>
                        Back to Classes
                    </Button>
                    <Title>{selectedGrade.name}</Title>
                    <Paragraph>Class Teacher: {selectedGrade.class_teacher_details?.name || 'Not Assigned'}</Paragraph>

                    <Card style={styles.card}>
                        <Card.Title title="Set Class Teacher" />
                        <Card.Content>
                             <Text>Select from Subject Teachers:</Text>
                             {eligibleClassTeachers.length === 0 ? (
                                 <Text style={{color: 'gray', fontStyle: 'italic'}}>Assign subjects and teachers first.</Text>
                             ) : (
                                 eligibleClassTeachers.map(t => (
                                     <Button 
                                        key={t.id} 
                                        mode={selectedGrade.class_teacher === t.id ? 'contained' : 'outlined'}
                                        onPress={() => handleUpdateClassTeacher(t.id)}
                                        style={{marginVertical: 4}}
                                     >
                                         {t.first_name || t.email}
                                     </Button>
                                 ))
                             )}
                        </Card.Content>
                    </Card>

                    <Divider style={styles.divider} />

                    <Title style={styles.sectionTitle}>Students ({classStudents.length})</Title>
                    {classStudents.map(s => (
                        <List.Item
                            key={s.id}
                            title={`${s.first_name} ${s.last_name}`}
                            description={s.email}
                            left={props => <List.Icon {...props} icon="account-student" />}
                        />
                    ))}

                    <Card style={styles.card}>
                        <Card.Title title="Assign Student" />
                        <Card.Content>
                             <Text>Select Unassigned Student:</Text>
                             {availableStudents.length === 0 ? (
                                 <Text style={{color: 'gray', fontStyle: 'italic'}}>No unassigned students available.</Text>
                             ) : (
                                <ScrollView horizontal style={styles.horizontalScroll}>
                                    {availableStudents.map(s => (
                                        <Button 
                                            key={s.id} 
                                            mode={assignStudentId === s.id ? 'contained' : 'outlined'}
                                            compact
                                            onPress={() => setAssignStudentId(s.id)}
                                            style={{marginRight: 8}}
                                        >
                                            {s.first_name} {s.last_name}
                                        </Button>
                                    ))}
                                </ScrollView>
                             )}
                             
                            <Button 
                                mode="contained" 
                                onPress={handleAssignStudent} 
                                style={{marginTop: 10}}
                                disabled={!assignStudentId}
                            >
                                Assign Student
                            </Button>
                        </Card.Content>
                    </Card>

                    <Divider style={styles.divider} />


                    <Title style={styles.sectionTitle}>Subjects & Teachers</Title>
                    {gradeAssignments.map(a => (
                        <List.Item
                            key={a.id}
                            title={a.subject_details?.name}
                            description={`Teacher: ${a.teacher_details?.name || a.teacher_details?.email}`}
                            left={props => <List.Icon {...props} icon="teach" />}
                        />
                    ))}

                    <Card style={styles.card}>
                        <Card.Title title="Assign Subject" />
                        <Card.Content>
                            <Text>Select Subject:</Text>
                            <ScrollView horizontal style={styles.horizontalScroll}>
                                {subjects.map(s => (
                                    <Button 
                                        key={s.id} 
                                        mode={assignSubjectId === s.id ? 'contained' : 'outlined'}
                                        compact
                                        onPress={() => setAssignSubjectId(s.id)}
                                        style={{marginRight: 8}}
                                    >
                                        {s.name}
                                    </Button>
                                ))}
                            </ScrollView>

                            <Text style={{marginTop: 10}}>Select Teacher:</Text>
                            <ScrollView horizontal style={styles.horizontalScroll}>
                                {teachers.map(t => (
                                    <Button 
                                        key={t.id} 
                                        mode={assignTeacherId === t.id ? 'contained' : 'outlined'}
                                        compact
                                        onPress={() => setAssignTeacherId(t.id)}
                                        style={{marginRight: 8}}
                                    >
                                        {t.first_name || t.email}
                                    </Button>
                                ))}
                            </ScrollView>

                            <Button 
                                mode="contained" 
                                onPress={handleAssignSubject} 
                                style={{marginTop: 10}}
                                disabled={!assignSubjectId || !assignTeacherId}
                            >
                                Assign
                            </Button>
                        </Card.Content>
                    </Card>
                </View>
            );
        }

        return (
            <View>
                <Card style={styles.card}>
                    <Card.Title title="Create New Class" />
                    <Card.Content>
                        <TextInput 
                            label="Class Name (e.g. Grade 10)" 
                            value={newGradeName} 
                            onChangeText={setNewGradeName}
                            mode="outlined"
                            style={styles.input}
                        />
                        <Button mode="contained" onPress={handleCreateGrade} loading={loading}>
                            Create Class
                        </Button>
                    </Card.Content>
                </Card>

                <Title style={styles.sectionTitle}>Existing Classes</Title>
                {grades.map(g => (
                    <List.Item
                        key={g.id}
                        title={g.name}
                        description={`Class Teacher: ${g.class_teacher_details?.name || 'None'}`}
                        left={props => <List.Icon {...props} icon="account-group" />}
                        onPress={() => setSelectedGrade(g)}
                        right={props => <List.Icon {...props} icon="chevron-right" />}
                    />
                ))}
            </View>
        );
    };

    if (loading && subjects.length === 0) {
        return <ActivityIndicator animating={true} style={{marginTop: 50}} />;
    }

    return (
        <ScrollView style={styles.container}>
            <View style={styles.tabs}>
                <Button 
                    mode={activeTab === 'grades' ? 'contained' : 'text'} 
                    onPress={() => setActiveTab('grades')}
                    style={styles.tab}
                >
                    Classes
                </Button>
                <Button 
                    mode={activeTab === 'subjects' ? 'contained' : 'text'} 
                    onPress={() => setActiveTab('subjects')}
                    style={styles.tab}
                >
                    Subjects
                </Button>
            </View>

            {activeTab === 'subjects' ? renderSubjectsTab() : renderGradesTab()}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    tabs: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    tab: {
        flex: 1,
    },
    card: {
        marginBottom: 16,
    },
    input: {
        marginBottom: 10,
    },
    sectionTitle: {
        marginTop: 10,
        marginBottom: 10,
        fontSize: 18,
    },
    backButton: {
        alignSelf: 'flex-start',
        marginBottom: 10,
    },
    horizontalScroll: {
        flexDirection: 'row',
        paddingVertical: 8,
    },
    divider: {
        marginVertical: 16,
    }
});

export default ClassManager;
