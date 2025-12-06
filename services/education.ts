export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  date: string;
  present: boolean;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  classId: string;
}

const MOCK_ATTENDANCE: AttendanceRecord[] = [];
const MOCK_ASSIGNMENTS: Assignment[] = [
  { id: '1', title: 'Calculus Homework', description: 'Chapter 5, Exercises 1-10', dueDate: '2025-10-15', classId: 'math101' },
  { id: '2', title: 'Science Project', description: 'Volcano model', dueDate: '2025-11-01', classId: 'sci101' },
];

export const getStudentsForTeacher = async (teacherId: string): Promise<{id: string, name: string}[]> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return [
    { id: '4', name: 'Bart Simpson' },
    { id: '5', name: 'Lisa Simpson' },
    { id: '6', name: 'Milhouse Van Houten' },
    { id: '7', name: 'Nelson Muntz' },
  ];
};

export const getAttendance = async (date: string): Promise<AttendanceRecord[]> => {
   await new Promise(resolve => setTimeout(resolve, 500));
   // Return existing records or generate mock defaults for the day
   const students = await getStudentsForTeacher('current');
   return students.map(s => ({
     id: `${date}-${s.id}`,
     studentId: s.id,
     studentName: s.name,
     date: date,
     present: true, // Default to present
   }));
};

export const submitAttendance = async (records: AttendanceRecord[]): Promise<void> => {
  await new Promise(resolve => setTimeout(resolve, 800));
  console.log('Attendance submitted:', records);
};

export const getAssignments = async (): Promise<Assignment[]> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return [...MOCK_ASSIGNMENTS];
};

export const createAssignment = async (assignment: Omit<Assignment, 'id'>): Promise<Assignment> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  const newAssignment = { ...assignment, id: Math.random().toString(36).substr(2, 9) };
  MOCK_ASSIGNMENTS.push(newAssignment);
  return newAssignment;
};
