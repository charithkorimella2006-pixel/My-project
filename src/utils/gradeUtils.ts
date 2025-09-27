import { GradingFormat } from '../App';

export function formatGrade(percentage: number, format: GradingFormat): string {
  if (isNaN(percentage)) return 'N/A';
  
  switch (format) {
    case 'percentage':
      return `${percentage.toFixed(1)}%`;
      
    case 'letter':
      if (percentage >= 97) return 'A+';
      if (percentage >= 93) return 'A';
      if (percentage >= 90) return 'A-';
      if (percentage >= 87) return 'B+';
      if (percentage >= 83) return 'B';
      if (percentage >= 80) return 'B-';
      if (percentage >= 77) return 'C+';
      if (percentage >= 73) return 'C';
      if (percentage >= 70) return 'C-';
      if (percentage >= 67) return 'D+';
      if (percentage >= 65) return 'D';
      return 'F';
      
    case 'gpa':
      if (percentage >= 97) return '4.0';
      if (percentage >= 93) return '3.9';
      if (percentage >= 90) return '3.7';
      if (percentage >= 87) return '3.3';
      if (percentage >= 83) return '3.0';
      if (percentage >= 80) return '2.7';
      if (percentage >= 77) return '2.3';
      if (percentage >= 73) return '2.0';
      if (percentage >= 70) return '1.7';
      if (percentage >= 67) return '1.3';
      if (percentage >= 65) return '1.0';
      return '0.0';
      
    default:
      return `${percentage.toFixed(1)}%`;
  }
}