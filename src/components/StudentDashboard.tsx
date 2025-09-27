import React from 'react';
import { Student, GradingFormat } from '../App';
import { BookOpen, Calendar, MessageCircle, TrendingUp } from 'lucide-react';
import { formatGrade } from '../utils/gradeUtils';

interface StudentDashboardProps {
  student: Student | undefined;
  gradingFormat: GradingFormat;
}

export function StudentDashboard({ student, gradingFormat }: StudentDashboardProps) {
  if (!student) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <p className="text-gray-600">Please select a student to view their dashboard.</p>
      </div>
    );
  }

  const calculateAverage = (grades: any[]) => {
    if (grades.length === 0) return 0;
    const total = grades.reduce((sum: number, grade: any) => sum + (grade.value / grade.maxValue) * 100, 0);
    return total / grades.length;
  };

  const getAttendanceRate = (attendance: any[]) => {
    if (attendance.length === 0) return 100;
    const present = attendance.filter((record: any) => record.status === 'present').length;
    return (present / attendance.length) * 100;
  };

  const overallAverage = student.subjects.reduce((sum, subject) => {
    return sum + calculateAverage(subject.grades);
  }, 0) / student.subjects.length;

  const overallAttendance = student.subjects.reduce((sum, subject) => {
    return sum + getAttendanceRate(subject.attendance);
  }, 0) / student.subjects.length;

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg shadow-sm p-6 text-white">
        <div className="flex items-center space-x-3 mb-4">
          <BookOpen className="w-8 h-8" />
          <div>
            <h2 className="text-2xl font-bold">Welcome back, {student.name}</h2>
            <p className="text-blue-100">{student.class}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white/10 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="w-5 h-5" />
              <span className="font-medium">Overall Average</span>
            </div>
            <p className="text-2xl font-bold">{formatGrade(overallAverage, gradingFormat)}</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Calendar className="w-5 h-5" />
              <span className="font-medium">Attendance Rate</span>
            </div>
            <p className="text-2xl font-bold">{overallAttendance.toFixed(1)}%</p>
          </div>
        </div>
      </div>

      {/* Subject Reports */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {student.subjects.map(subject => {
          const average = calculateAverage(subject.grades);
          const attendanceRate = getAttendanceRate(subject.attendance);
          
          return (
            <div key={subject.id} className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{subject.name}</h3>
                <span className="text-2xl font-bold text-blue-600">
                  {formatGrade(average, gradingFormat)}
                </span>
              </div>

              {/* Grades Section */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3 flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4" />
                  <span>Recent Grades</span>
                </h4>
                <div className="space-y-2">
                  {subject.grades.slice(-3).map(grade => (
                    <div key={grade.id} className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded-md">
                      <div>
                        <span className="font-medium text-sm">{grade.type}</span>
                        <span className="text-xs text-gray-600 ml-2">{grade.date}</span>
                      </div>
                      <span className="font-semibold text-blue-600">
                        {formatGrade((grade.value / grade.maxValue) * 100, gradingFormat)}
                      </span>
                    </div>
                  ))}
                  {subject.grades.length === 0 && (
                    <p className="text-gray-600 text-sm">No grades recorded yet.</p>
                  )}
                </div>
              </div>

              {/* Attendance Section */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3 flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>Attendance ({attendanceRate.toFixed(1)}%)</span>
                </h4>
                <div className="grid grid-cols-7 gap-1">
                  {subject.attendance.slice(-14).map(record => (
                    <div
                      key={record.id}
                      className={`w-4 h-4 rounded-full ${
                        record.status === 'present' ? 'bg-green-400' :
                        record.status === 'absent' ? 'bg-red-400' :
                        'bg-yellow-400'
                      }`}
                      title={`${record.date}: ${record.status}`}
                    ></div>
                  ))}
                </div>
                <div className="flex items-center space-x-4 text-xs text-gray-600 mt-2">
                  <div className="flex items-center space-x-1">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span>Present</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <span>Absent</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <span>Late</span>
                  </div>
                </div>
              </div>

              {/* Remarks Section */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3 flex items-center space-x-2">
                  <MessageCircle className="w-4 h-4" />
                  <span>Recent Feedback</span>
                </h4>
                <div className="space-y-3">
                  {subject.remarks.slice(-2).map(remark => (
                    <div key={remark.id} className="p-3 bg-blue-50 rounded-md border-l-4 border-blue-400">
                      <p className="text-gray-900 text-sm mb-1">{remark.text}</p>
                      <div className="text-xs text-gray-600">
                        <span>{remark.teacher}</span> • <span>{remark.date}</span>
                      </div>
                    </div>
                  ))}
                  {subject.remarks.length === 0 && (
                    <p className="text-gray-600 text-sm">No feedback available.</p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}