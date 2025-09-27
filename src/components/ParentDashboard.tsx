import React from 'react';
import { Student, GradingFormat } from '../App';
import { Heart, TrendingUp, Calendar, MessageCircle, AlertTriangle } from 'lucide-react';
import { formatGrade } from '../utils/gradeUtils';

interface ParentDashboardProps {
  student: Student | undefined;
  gradingFormat: GradingFormat;
}

export function ParentDashboard({ student, gradingFormat }: ParentDashboardProps) {
  if (!student) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <p className="text-gray-600">Please select a student to view their progress.</p>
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

  const getPerformanceStatus = (average: number) => {
    if (average >= 90) return { label: 'Excellent', color: 'text-green-600', bgColor: 'bg-green-100' };
    if (average >= 80) return { label: 'Good', color: 'text-blue-600', bgColor: 'bg-blue-100' };
    if (average >= 70) return { label: 'Average', color: 'text-yellow-600', bgColor: 'bg-yellow-100' };
    return { label: 'Needs Attention', color: 'text-red-600', bgColor: 'bg-red-100' };
  };

  const performanceStatus = getPerformanceStatus(overallAverage);
  const lowPerformanceSubjects = student.subjects.filter(subject => calculateAverage(subject.grades) < 75);

  return (
    <div className="space-y-6">
      {/* Parent Welcome Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg shadow-sm p-6 text-white">
        <div className="flex items-center space-x-3 mb-4">
          <Heart className="w-8 h-8" />
          <div>
            <h2 className="text-2xl font-bold">{student.name}'s Progress Report</h2>
            <p className="text-purple-100">{student.class} • Parent Dashboard</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="w-5 h-5" />
              <span className="font-medium">Overall Grade</span>
            </div>
            <p className="text-2xl font-bold">{formatGrade(overallAverage, gradingFormat)}</p>
            <p className={`text-sm px-2 py-1 rounded-full mt-2 ${performanceStatus.bgColor} ${performanceStatus.color} bg-opacity-20`}>
              {performanceStatus.label}
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Calendar className="w-5 h-5" />
              <span className="font-medium">Attendance</span>
            </div>
            <p className="text-2xl font-bold">{overallAttendance.toFixed(1)}%</p>
            <p className={`text-sm ${overallAttendance >= 95 ? 'text-green-200' : overallAttendance >= 85 ? 'text-yellow-200' : 'text-red-200'}`}>
              {overallAttendance >= 95 ? 'Excellent' : overallAttendance >= 85 ? 'Good' : 'Needs Improvement'}
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <MessageCircle className="w-5 h-5" />
              <span className="font-medium">Total Subjects</span>
            </div>
            <p className="text-2xl font-bold">{student.subjects.length}</p>
            <p className="text-sm text-purple-200">Active courses</p>
          </div>
        </div>
      </div>

      {/* Alerts Section */}
      {(lowPerformanceSubjects.length > 0 || overallAttendance < 90) && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <h3 className="font-semibold text-red-800">Areas Requiring Attention</h3>
          </div>
          <div className="space-y-2 text-sm">
            {overallAttendance < 90 && (
              <p className="text-red-700">• Attendance rate is below 90%. Consider discussing with {student.name} about consistent attendance.</p>
            )}
            {lowPerformanceSubjects.map(subject => (
              <p key={subject.id} className="text-red-700">
                • {subject.name}: {formatGrade(calculateAverage(subject.grades), gradingFormat)} - Consider additional support or tutoring.
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Subject Performance Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {student.subjects.map(subject => {
          const average = calculateAverage(subject.grades);
          const attendanceRate = getAttendanceRate(subject.attendance);
          const status = getPerformanceStatus(average);
          
          return (
            <div key={subject.id} className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-purple-400">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{subject.name}</h3>
                <div className="text-right">
                  <span className="text-2xl font-bold text-purple-600">
                    {formatGrade(average, gradingFormat)}
                  </span>
                  <p className={`text-xs px-2 py-1 rounded-full ${status.bgColor} ${status.color} mt-1`}>
                    {status.label}
                  </p>
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Assignments</p>
                  <p className="text-xl font-bold text-gray-900">{subject.grades.length}</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Attendance</p>
                  <p className="text-xl font-bold text-gray-900">{attendanceRate.toFixed(0)}%</p>
                </div>
              </div>

              {/* Recent Grades */}
              <div className="mb-4">
                <h4 className="font-medium text-gray-900 mb-2">Recent Grades</h4>
                <div className="space-y-2">
                  {subject.grades.slice(-3).map(grade => (
                    <div key={grade.id} className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded-md">
                      <div>
                        <span className="font-medium text-sm">{grade.type}</span>
                        <span className="text-xs text-gray-600 ml-2">{grade.date}</span>
                      </div>
                      <span className={`font-semibold ${
                        (grade.value / grade.maxValue) * 100 >= 85 ? 'text-green-600' :
                        (grade.value / grade.maxValue) * 100 >= 75 ? 'text-blue-600' :
                        'text-red-600'
                      }`}>
                        {formatGrade((grade.value / grade.maxValue) * 100, gradingFormat)}
                      </span>
                    </div>
                  ))}
                  {subject.grades.length === 0 && (
                    <p className="text-gray-600 text-sm">No grades recorded yet.</p>
                  )}
                </div>
              </div>

              {/* Teacher Feedback */}
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Teacher Feedback</h4>
                <div className="space-y-2">
                  {subject.remarks.slice(-2).map(remark => (
                    <div key={remark.id} className="p-3 bg-purple-50 rounded-md border-l-4 border-purple-400">
                      <p className="text-gray-900 text-sm mb-1">"{remark.text}"</p>
                      <div className="text-xs text-gray-600">
                        <span>{remark.teacher}</span> • <span>{remark.date}</span>
                      </div>
                    </div>
                  ))}
                  {subject.remarks.length === 0 && (
                    <p className="text-gray-600 text-sm">No recent feedback available.</p>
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