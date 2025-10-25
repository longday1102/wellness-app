export interface EnergyAssessment {
  id: number;
  date: string;
  energyLevel: number;
  username: string;
  createdAt: string;
  updatedAt: string;
}

export interface Reflection {
  id: number;
  date: string;
  energyRating: number;
  reflectionText: string;
  username: string;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: number;
  title: string;
  description: string | null;
  completed: boolean;
  starred: boolean;
  date: string;
  username: string;
  createdAt: string;
  updatedAt: string;
}