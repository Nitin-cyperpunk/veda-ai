export interface Question {
  id: string;
  number: number;
  text: string;
  marks: number;
  options?: string[];
}

export interface QuestionSection {
  id: string;
  title: string;
  instructions?: string;
  questions: Question[];
}

export interface QuestionPaper {
  id: string;
  assignmentId: string;
  title: string;
  durationMinutes: number;
  totalMarks: number;
  sections: QuestionSection[];
}

export interface StudentInfo {
  name: string;
  rollNumber: string;
  className: string;
}
