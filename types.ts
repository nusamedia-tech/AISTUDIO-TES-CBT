export enum AppState {
  SPLASH = 'SPLASH',
  CONFIG = 'CONFIG',
  EXAM = 'EXAM',
  VIOLATION = 'VIOLATION'
}

export interface ExamConfig {
  url: string;
  studentName: string;
}

export interface ExamStats {
  warnings: number;
  startTime: number;
}
