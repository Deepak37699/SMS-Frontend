import api from './api';

export interface Subject {
    id: string;
    name: string;
    school: string;
}

export interface Grade {
    id: string;
    name: string;
    school: string;
    class_teacher: string | null; // User ID
    class_teacher_details?: {
        id: string;
        name: string;
        email: string;
    };
}

export interface SubjectAssignment {
    id: string;
    grade: string;
    subject: string;
    teacher: string;
    subject_details?: Subject;
    teacher_details?: {
        id: string;
        name: string;
        email: string;
    };
    grade_details?: Grade;
}

export const getSubjects = async (): Promise<Subject[]> => {
    const response = await api.get('/subjects/');
    return response.data;
};

export const createSubject = async (name: string): Promise<Subject> => {
    const response = await api.post('/subjects/', { name });
    return response.data;
};

export const getGrades = async (): Promise<Grade[]> => {
    const response = await api.get('/grades/');
    return response.data;
};

export const createGrade = async (name: string): Promise<Grade> => {
    const response = await api.post('/grades/', { name });
    return response.data;
};

export const updateGrade = async (id: string, data: Partial<Grade>): Promise<Grade> => {
    const response = await api.patch(`/grades/${id}/`, data);
    return response.data;
};

export const getAssignments = async (): Promise<SubjectAssignment[]> => {
    const response = await api.get('/assignments/');
    return response.data;
};

export const createAssignment = async (gradeId: string, subjectId: string, teacherId: string): Promise<SubjectAssignment> => {
    const response = await api.post('/assignments/', {
        grade: gradeId,
        subject: subjectId,
        teacher: teacherId
    });
    return response.data;
};

export const getTeachers = async (): Promise<any[]> => {
    const response = await api.get('/teachers/');
    return response.data;
};

export const getStudents = async (gradeId?: string): Promise<any[]> => {
    let url = '/students/';
    if (gradeId) {
        url += `?grade=${gradeId}`;
    }
    const response = await api.get(url);
    return response.data;
};

export const assignStudentToGrade = async (studentId: string, gradeId: string): Promise<any> => {
    const response = await api.patch(`/students/${studentId}/`, { grade: gradeId });
    return response.data;
};

