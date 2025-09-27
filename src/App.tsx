import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { TeacherDashboard } from './components/TeacherDashboard';
import { StudentDashboard } from './components/StudentDashboard';
import { ParentDashboard } from './components/ParentDashboard';
import { Analytics } from './components/Analytics';

export type UserRole = 'teacher' | 'student' | 'parent';
export type GradingFormat = 'percentage' | 'letter' | 'gpa';

export interface Student {
  id: string;
  name: string;
  email: string;
  parentEmail?: string;
  class: string;
  subjects: Subject[];
}

export interface Subject {
  id: string;
  name: string;
  grades: Grade[];
  attendance: AttendanceRecord[];
  remarks: Remark[];
}

export interface Grade {
  id: string;
  type: string;
  value: number;
  maxValue: number;
  date: string;
}

export interface AttendanceRecord {
  id: string;
  date: string;
  status: 'present' | 'absent' | 'late';
}

export interface Remark {
  id: string;
  text: string;
  date: string;
  teacher: string;
}

function App() {
  const [currentRole, setCurrentRole] = useState<UserRole>('teacher');
  const [gradingFormat, setGradingFormat] = useState<GradingFormat>('percentage');
  const [students, setStudents] = useState<Student[]>([
    {
      id: '1',
      name: 'Alice Johnson',
      email: 'alice@student.edu',
      parentEmail: 'parent.alice@email.com',
      class: 'Grade 10A',
      subjects: [
        {
          id: 'math',
          name: 'Mathematics',
          grades: [
            { id: '1', type: 'Test', value: 85, maxValue: 100, date: '2025-01-10' },
            { id: '2', type: 'Quiz', value: 92, maxValue: 100, date: '2025-01-15' },
            { id: '3', type: 'Assignment', value: 78, maxValue: 100, date: '2025-01-20' }
          ],
          attendance: [
            { id: '1', date: '2025-01-10', status: 'present' },
            { id: '2', date: '2025-01-11', status: 'present' },
            { id: '3', date: '2025-01-12', status: 'late' }
          ],
          remarks: [
            { id: '1', text: 'Excellent problem-solving skills', date: '2025-01-15', teacher: 'Mr. Smith' },
            { id: '2', text: 'Needs improvement in algebra', date: '2025-01-20', teacher: 'Mr. Smith' }
          ]
        },
        {
          id: 'science',
          name: 'Science',
          grades: [
            { id: '4', type: 'Lab Report', value: 88, maxValue: 100, date: '2025-01-12' },
            { id: '5', type: 'Test', value: 91, maxValue: 100, date: '2025-01-18' }
          ],
          attendance: [
            { id: '4', date: '2025-01-12', status: 'present' },
            { id: '5', date: '2025-01-13', status: 'present' }
          ],
          remarks: [
            { id: '3', text: 'Great participation in lab activities', date: '2025-01-12', teacher: 'Ms. Davis' }
          ]
        }
      ]
    },
    {
      id: '2',
      name: 'Bob Smith',
      email: 'bob@student.edu',
      parentEmail: 'parent.bob@email.com',
      class: 'Grade 10A',
      subjects: [
        {
          id: 'math',
          name: 'Mathematics',
          grades: [
            { id: '6', type: 'Test', value: 76, maxValue: 100, date: '2025-01-10' },
            { id: '7', type: 'Quiz', value: 82, maxValue: 100, date: '2025-01-15' }
          ],
          attendance: [
            { id: '6', date: '2025-01-10', status: 'present' },
            { id: '7', date: '2025-01-11', status: 'absent' }
          ],
          remarks: [
            { id: '4', text: 'Shows improvement with extra practice', date: '2025-01-15', teacher: 'Mr. Smith' }
          ]
        }
      ]
    }
  ]);

  const [selectedStudentId, setSelectedStudentId] = useState<string>('1');

  const currentStudent = students.find(s => s.id === selectedStudentId);

  const renderDashboard = () => {
    switch (currentRole) {
      case 'teacher':
        return (
          <TeacherDashboard
            students={students}
            setStudents={setStudents}
            gradingFormat={gradingFormat}
          />
        );
      case 'student':
        return (
          <StudentDashboard
            student={currentStudent}
            gradingFormat={gradingFormat}
          />
        );
      case 'parent':
        return (
          <ParentDashboard
            student={currentStudent}
            gradingFormat={gradingFormat}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation
        currentRole={currentRole}
        setCurrentRole={setCurrentRole}
        gradingFormat={gradingFormat}
        setGradingFormat={setGradingFormat}
        students={students}
        selectedStudentId={selectedStudentId}
        setSelectedStudentId={setSelectedStudentId}
      />
      
      <main className="container mx-auto px-4 py-8">
        {renderDashboard()}
        
        {(currentRole === 'teacher' || currentRole === 'parent') && (
          <div className="mt-8">
            <Analytics students={students} />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;