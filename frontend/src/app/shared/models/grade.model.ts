export interface Grade {
  id?: number;
  value: number;
  studentId: number;
  studentName?: string;
  subjectId: number;
  subjectName?: string;
  subjectCoefficient?: number;
  semesterId: number;
  semesterName?: string;
  type: GradeType;
  comment?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export enum GradeType {
  EXAM = 'EXAM',
  QUIZ = 'QUIZ',
  HOMEWORK = 'HOMEWORK',
  PROJECT = 'PROJECT',
  PARTICIPATION = 'PARTICIPATION'
}

export interface Subject {
  id?: number;
  name: string;
  code: string;
  description?: string;
  coefficient: number;
  teacherId?: number;
  teacherName?: string;
}

export interface Semester {
  id?: number;
  name: string;
  startDate: Date;
  endDate: Date;
  academicYear: string;
  active: boolean;
}