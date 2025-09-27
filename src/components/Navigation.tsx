import React from 'react';
import { UserRole, GradingFormat, Student } from '../App';
import { GraduationCap, Settings, Users } from 'lucide-react';

interface NavigationProps {
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  gradingFormat: GradingFormat;
  setGradingFormat: (format: GradingFormat) => void;
  students: Student[];
  selectedStudentId: string;
  setSelectedStudentId: (id: string) => void;
}

export function Navigation({
  currentRole,
  setCurrentRole,
  gradingFormat,
  setGradingFormat,
  students,
  selectedStudentId,
  setSelectedStudentId
}: NavigationProps) {
  const roles = [
    { id: 'teacher' as const, label: 'Teacher', icon: GraduationCap },
    { id: 'student' as const, label: 'Student', icon: Users },
    { id: 'parent' as const, label: 'Parent', icon: Settings }
  ];

  const formats = [
    { id: 'percentage' as const, label: 'Percentage' },
    { id: 'letter' as const, label: 'Letter Grade' },
    { id: 'gpa' as const, label: 'GPA' }
  ];

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <GraduationCap className="w-8 h-8 text-blue-600" />
            <h1 className="text-xl font-bold text-gray-900">EduReport System</h1>
          </div>

          <div className="flex items-center space-x-6">
            {/* Role Selector */}
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
              {roles.map(role => {
                const Icon = role.icon;
                return (
                  <button
                    key={role.id}
                    onClick={() => setCurrentRole(role.id)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center space-x-2 ${
                      currentRole === role.id
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{role.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Student Selector for Student/Parent views */}
            {(currentRole === 'student' || currentRole === 'parent') && (
              <select
                value={selectedStudentId}
                onChange={(e) => setSelectedStudentId(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {students.map(student => (
                  <option key={student.id} value={student.id}>
                    {student.name}
                  </option>
                ))}
              </select>
            )}

            {/* Grading Format Selector */}
            <select
              value={gradingFormat}
              onChange={(e) => setGradingFormat(e.target.value as GradingFormat)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {formats.map(format => (
                <option key={format.id} value={format.id}>
                  {format.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </nav>
  );
}