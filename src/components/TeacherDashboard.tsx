import React, { useState } from 'react';
import { Student, Grade, AttendanceRecord, Remark, GradingFormat } from '../App';
import { Plus, CreditCard as Edit3, Calendar, MessageCircle, Users } from 'lucide-react';
import { GradeInput } from './GradeInput';
import { formatGrade } from '../utils/gradeUtils';

interface TeacherDashboardProps {
  students: Student[];
  setStudents: (students: Student[]) => void;
  gradingFormat: GradingFormat;
}

export function TeacherDashboard({ students, setStudents, gradingFormat }: TeacherDashboardProps) {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [activeTab, setActiveTab] = useState<'grades' | 'attendance' | 'remarks'>('grades');
  const [showGradeForm, setShowGradeForm] = useState(false);

  const addGrade = (studentId: string, subjectId: string, grade: Omit<Grade, 'id'>) => {
    setStudents(students.map(student => {
      if (student.id === studentId) {
        return {
          ...student,
          subjects: student.subjects.map(subject => {
            if (subject.id === subjectId) {
              return {
                ...subject,
                grades: [...subject.grades, { ...grade, id: Date.now().toString() }]
              };
            }
            return subject;
          })
        };
      }
      return student;
    }));
  };

  const addAttendance = (studentId: string, subjectId: string, status: 'present' | 'absent' | 'late') => {
    setStudents(students.map(student => {
      if (student.id === studentId) {
        return {
          ...student,
          subjects: student.subjects.map(subject => {
            if (subject.id === subjectId) {
              return {
                ...subject,
                attendance: [...subject.attendance, {
                  id: Date.now().toString(),
                  date: new Date().toISOString().split('T')[0],
                  status
                }]
              };
            }
            return subject;
          })
        };
      }
      return student;
    }));
  };

  const addRemark = (studentId: string, subjectId: string, text: string) => {
    setStudents(students.map(student => {
      if (student.id === studentId) {
        return {
          ...student,
          subjects: student.subjects.map(subject => {
            if (subject.id === subjectId) {
              return {
                ...subject,
                remarks: [...subject.remarks, {
                  id: Date.now().toString(),
                  text,
                  date: new Date().toISOString().split('T')[0],
                  teacher: 'Current Teacher'
                }]
              };
            }
            return subject;
          })
        };
      }
      return student;
    }));
  };

  const calculateAverage = (grades: Grade[]) => {
    if (grades.length === 0) return 0;
    const total = grades.reduce((sum, grade) => sum + (grade.value / grade.maxValue) * 100, 0);
    return total / grades.length;
  };

  const getAttendanceRate = (attendance: AttendanceRecord[]) => {
    if (attendance.length === 0) return 100;
    const present = attendance.filter(record => record.status === 'present').length;
    return (present / attendance.length) * 100;
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Users className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Teacher Dashboard</h2>
          </div>
          <span className="text-sm text-gray-500">Managing {students.length} students</span>
        </div>

        {/* Student Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {students.map(student => (
            <div
              key={student.id}
              onClick={() => setSelectedStudent(student)}
              className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all duration-200 cursor-pointer"
            >
              <h3 className="font-semibold text-gray-900">{student.name}</h3>
              <p className="text-sm text-gray-600">{student.class}</p>
              <div className="mt-2 space-y-1">
                {student.subjects.map(subject => {
                  const average = calculateAverage(subject.grades);
                  const attendanceRate = getAttendanceRate(subject.attendance);
                  return (
                    <div key={subject.id} className="flex justify-between text-xs">
                      <span>{subject.name}</span>
                      <div className="space-x-2">
                        <span className="font-medium">{formatGrade(average, gradingFormat)}</span>
                        <span className="text-gray-500">({attendanceRate.toFixed(0)}% attendance)</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Student Details */}
      {selectedStudent && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900">
              {selectedStudent.name} - {selectedStudent.class}
            </h3>
            <button
              onClick={() => setSelectedStudent(null)}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg mb-6">
            {[
              { id: 'grades' as const, label: 'Grades', icon: Edit3 },
              { id: 'attendance' as const, label: 'Attendance', icon: Calendar },
              { id: 'remarks' as const, label: 'Remarks', icon: MessageCircle }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="space-y-6">
            {selectedStudent.subjects.map(subject => (
              <div key={subject.id} className="border border-gray-200 rounded-lg p-4">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">{subject.name}</h4>
                
                {activeTab === 'grades' && (
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-medium">Grades</span>
                      <button
                        onClick={() => setShowGradeForm(true)}
                        className="flex items-center space-x-1 px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors duration-200"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add Grade</span>
                      </button>
                    </div>
                    <div className="space-y-2">
                      {subject.grades.map(grade => (
                        <div key={grade.id} className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded-md">
                          <div>
                            <span className="font-medium">{grade.type}</span>
                            <span className="text-sm text-gray-600 ml-2">{grade.date}</span>
                          </div>
                          <span className="font-semibold text-blue-600">
                            {formatGrade((grade.value / grade.maxValue) * 100, gradingFormat)}
                          </span>
                        </div>
                      ))}
                    </div>
                    {showGradeForm && (
                      <GradeInput
                        onSubmit={(grade) => {
                          addGrade(selectedStudent.id, subject.id, grade);
                          setShowGradeForm(false);
                        }}
                        onCancel={() => setShowGradeForm(false)}
                      />
                    )}
                  </div>
                )}

                {activeTab === 'attendance' && (
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-medium">Attendance</span>
                      <div className="space-x-2">
                        <button
                          onClick={() => addAttendance(selectedStudent.id, subject.id, 'present')}
                          className="px-3 py-1 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 transition-colors duration-200"
                        >
                          Present
                        </button>
                        <button
                          onClick={() => addAttendance(selectedStudent.id, subject.id, 'absent')}
                          className="px-3 py-1 bg-red-600 text-white text-sm rounded-md hover:bg-red-700 transition-colors duration-200"
                        >
                          Absent
                        </button>
                        <button
                          onClick={() => addAttendance(selectedStudent.id, subject.id, 'late')}
                          className="px-3 py-1 bg-yellow-600 text-white text-sm rounded-md hover:bg-yellow-700 transition-colors duration-200"
                        >
                          Late
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      {subject.attendance.map(record => (
                        <div key={record.id} className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded-md">
                          <span>{record.date}</span>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                            record.status === 'present' ? 'bg-green-100 text-green-800' :
                            record.status === 'absent' ? 'bg-red-100 text-red-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {record.status.toUpperCase()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'remarks' && (
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-medium">Remarks</span>
                      <button
                        onClick={() => {
                          const text = prompt('Enter remark:');
                          if (text) addRemark(selectedStudent.id, subject.id, text);
                        }}
                        className="flex items-center space-x-1 px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors duration-200"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add Remark</span>
                      </button>
                    </div>
                    <div className="space-y-3">
                      {subject.remarks.map(remark => (
                        <div key={remark.id} className="p-3 bg-gray-50 rounded-md">
                          <p className="text-gray-900 mb-1">{remark.text}</p>
                          <div className="text-sm text-gray-600">
                            <span>{remark.teacher}</span> • <span>{remark.date}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}