// fe/src/App.tsx
import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { formatDate } from './utils/dateHelpers';
import { useReflections, useTasks } from './hooks';
import {
  DateNavigation, DatePicker, ViewToggle, ReflectionView,
  TasksView, EnergyView, LoadingSpinner
} from './components';
import { MOCK_USER_ID } from './services/apiService';

export default function App() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [activeView, setActiveView] = useState('tasks');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const currentDateStr = formatDate(currentDate);

  const { reflection, energy, loading: loadingReflection, updateReflection, updateEnergy } = useReflections(MOCK_USER_ID, currentDateStr);
  const { tasks, loading: loadingTasks, addTask, toggleTask, toggleStar, editTask, deleteTask } = useTasks(MOCK_USER_ID, currentDateStr);

  const handleNavigateDate = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + (direction === 'next' ? 1 : -1));
    setCurrentDate(newDate);
  };

  const handleGoToDate = (offset: number) => {
    const newDate = new Date(); // Luôn tính từ hôm nay
    newDate.setDate(newDate.getDate() + offset);
    setCurrentDate(newDate);
  };

  const handleGoToSpecificDate = (dateString: string) => {
    if (dateString) {
      // Chuyển đổi sang múi giờ địa phương để tránh lỗi sai ngày
      const [year, month, day] = dateString.split('-').map(Number);
      setCurrentDate(new Date(year, month - 1, day));
      setShowDatePicker(false);
    }
  };

  const handleAddTask = () => {
    addTask(newTaskTitle);
    setNewTaskTitle('');
  };

  const renderActiveView = () => {
    const isLoading = loadingReflection || loadingTasks;
    if (isLoading) {
      return (
        <div className="flex justify-center items-center h-full min-h-[300px]">
          <LoadingSpinner />
        </div>
      );
    }

    switch (activeView) {
      case 'energy':
        return <EnergyView currentEnergyLevel={energy?.energyLevel} onUpdateEnergy={updateEnergy} />;
      case 'tasks':
        return <TasksView tasks={tasks} newTaskTitle={newTaskTitle} onNewTaskTitleChange={setNewTaskTitle} onAddTask={handleAddTask} onToggleTask={toggleTask} onToggleStar={toggleStar} onEditTask={editTask} onDeleteTask={deleteTask} />;
      case 'reflection':
        return <ReflectionView reflection={reflection} onUpdateReflection={updateReflection} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-950 to-indigo-950 text-white">
      <div className="container mx-auto px-4 py-4 sm:py-6 max-w-md">
        <div className="animate-slide-up">
          <DatePicker currentDate={currentDate} onGoToSpecificDate={handleGoToSpecificDate} showDatePicker={showDatePicker} onToggleDatePicker={() => setShowDatePicker(!showDatePicker)} />
          <DateNavigation currentDate={currentDate} onNavigateDate={handleNavigateDate} onGoToDate={handleGoToDate} />
        </div>
        <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-4 sm:p-6 shadow-2xl animate-scale-in">
          <ViewToggle activeView={activeView} onViewChange={setActiveView} />
          <div className="animate-fade-in">{renderActiveView()}</div>
        </div>
      </div>
      <Toaster position="bottom-center" />
    </div>
  );
}