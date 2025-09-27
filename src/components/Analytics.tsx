import React from 'react';
import { Student } from '../App';
import { BarChart, TrendingUp, Users, Calendar } from 'lucide-react';

interface AnalyticsProps {
  students: Student[];
}

export function Analytics({ students }: AnalyticsProps) {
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

  // Calculate class-wide statistics
  const classStats = students.reduce((stats, student) => {
    student.subjects.forEach(subject => {
      if (!stats[subject.name]) {
        stats[subject.name] = { grades: [], attendance: [], students: 0 };
      }
      stats[subject.name].grades.push(...subject.grades);
      stats[subject.name].attendance.push(...subject.attendance);
      stats[subject.name].students += 1;
    });
    return stats;
  }, {} as Record<string, any>);

  const subjectAverages = Object.entries(classStats).map(([subject, data]) => ({
    subject,
    average: calculateAverage(data.grades),
    attendance: getAttendanceRate(data.attendance),
    students: data.students
  }));

  const overallClassAverage = subjectAverages.reduce((sum, subject) => sum + subject.average, 0) / subjectAverages.length || 0;
  const overallClassAttendance = subjectAverages.reduce((sum, subject) => sum + subject.attendance, 0) / subjectAverages.length || 0;

  // Performance distribution
  const performanceDistribution = students.reduce((dist, student) => {
    const studentAverage = student.subjects.reduce((sum, subject) => {
      return sum + calculateAverage(subject.grades);
    }, 0) / student.subjects.length;

    if (studentAverage >= 90) dist.excellent += 1;
    else if (studentAverage >= 80) dist.good += 1;
    else if (studentAverage >= 70) dist.average += 1;
    else dist.needsImprovement += 1;

    return dist;
  }, { excellent: 0, good: 0, average: 0, needsImprovement: 0 });

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center space-x-3 mb-6">
        <BarChart className="w-6 h-6 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-900">Performance Analytics</h2>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-4 text-white">
          <div className="flex items-center space-x-2 mb-2">
            <Users className="w-5 h-5" />
            <span className="font-medium">Total Students</span>
          </div>
          <p className="text-2xl font-bold">{students.length}</p>
        </div>
        
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-4 text-white">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="w-5 h-5" />
            <span className="font-medium">Class Average</span>
          </div>
          <p className="text-2xl font-bold">{overallClassAverage.toFixed(1)}%</p>
        </div>
        
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-4 text-white">
          <div className="flex items-center space-x-2 mb-2">
            <Calendar className="w-5 h-5" />
            <span className="font-medium">Attendance Rate</span>
          </div>
          <p className="text-2xl font-bold">{overallClassAttendance.toFixed(1)}%</p>
        </div>
        
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-4 text-white">
          <div className="flex items-center space-x-2 mb-2">
            <BarChart className="w-5 h-5" />
            <span className="font-medium">Active Subjects</span>
          </div>
          <p className="text-2xl font-bold">{subjectAverages.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subject Performance */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Subject Performance</h3>
          <div className="space-y-3">
            {subjectAverages.map(subject => (
              <div key={subject.subject} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-gray-900">{subject.subject}</span>
                  <span className="text-lg font-bold text-blue-600">{subject.average.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${subject.average}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>{subject.students} students</span>
                  <span>{subject.attendance.toFixed(0)}% attendance</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Distribution */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Distribution</h3>
          <div className="space-y-4">
            {[
              { label: 'Excellent (90%+)', count: performanceDistribution.excellent, color: 'bg-green-500' },
              { label: 'Good (80-89%)', count: performanceDistribution.good, color: 'bg-blue-500' },
              { label: 'Average (70-79%)', count: performanceDistribution.average, color: 'bg-yellow-500' },
              { label: 'Needs Improvement (<70%)', count: performanceDistribution.needsImprovement, color: 'bg-red-500' }
            ].map(category => (
              <div key={category.label} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-gray-900">{category.label}</span>
                  <span className="text-lg font-bold text-gray-900">{category.count}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className={`${category.color} h-3 rounded-full transition-all duration-300`}
                    style={{ width: `${(category.count / students.length) * 100}%` }}
                  ></div>
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  {((category.count / students.length) * 100).toFixed(1)}% of students
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Student Performance Table */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Student Performance Summary</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Average</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Attendance</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {students.map(student => {
                const studentAverage = student.subjects.reduce((sum, subject) => {
                  return sum + calculateAverage(subject.grades);
                }, 0) / student.subjects.length;
                
                const studentAttendance = student.subjects.reduce((sum, subject) => {
                  return sum + getAttendanceRate(subject.attendance);
                }, 0) / student.subjects.length;

                const status = studentAverage >= 90 ? 'Excellent' : 
                             studentAverage >= 80 ? 'Good' : 
                             studentAverage >= 70 ? 'Average' : 'Needs Attention';
                
                return (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{student.name}</div>
                      <div className="text-sm text-gray-500">{student.email}</div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">{student.class}</td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{studentAverage.toFixed(1)}%</div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{studentAttendance.toFixed(1)}%</div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        status === 'Excellent' ? 'bg-green-100 text-green-800' :
                        status === 'Good' ? 'bg-blue-100 text-blue-800' :
                        status === 'Average' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}