import { Platform } from 'react-native';

export interface User {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  role: 'ADMIN' | 'PRINCIPAL' | 'TEACHER' | 'STUDENT' | 'PARENT';
  school_id?: string;
}

const MOCK_USERS: User[] = [
  { id: '1', email: 'admin@example.com', first_name: 'Super', last_name: 'Admin', role: 'ADMIN' },
  { id: '2', email: 'principal@ka.edu', first_name: 'Seymour', last_name: 'Skinner', role: 'PRINCIPAL', school_id: '1' },
  { id: '3', email: 'teacher@ka.edu', first_name: 'Edna', last_name: 'Krabappel', role: 'TEACHER', school_id: '1' },
  { id: '4', email: 'student@ka.edu', first_name: 'Bart', last_name: 'Simpson', role: 'STUDENT', school_id: '1' },
  { id: '5', email: 'wise.student@ka.edu', first_name: 'Lisa', last_name: 'Simpson', role: 'STUDENT', school_id: '1' },
];

export const getUsers = async (schoolId?: string): Promise<User[]> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  if (schoolId) {
    return MOCK_USERS.filter(u => u.school_id === schoolId);
  }
  return MOCK_USERS;
};

export const addUser = async (user: Omit<User, 'id'>): Promise<User> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  const newUser = { ...user, id: Math.random().toString(36).substr(2, 9) };
  MOCK_USERS.push(newUser);
  return newUser;
};

export const deleteUser = async (userId: string): Promise<void> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  const index = MOCK_USERS.findIndex(u => u.id === userId);
  if (index !== -1) {
    MOCK_USERS.splice(index, 1);
  }
};
