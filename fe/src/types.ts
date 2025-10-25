// fe/src/types.ts

// Thêm kiểu dữ liệu cho EnergyAssessment
export interface EnergyAssessment {
  id: number;
  date: string;
  energyLevel: number;
  username: string;
  createdAt: string;
  updatedAt: string;
}

// Cập nhật Reflection, đổi 'notes' thành 'reflectionText' và thêm các trường khác
export interface Reflection {
  id: number;
  date: string;
  energyRating: number;
  reflectionText: string; // Đã sửa từ 'notes'
  username: string;
  createdAt: string;
  updatedAt: string;
}

// Cập nhật Task để bao gồm tất cả các trường từ backend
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