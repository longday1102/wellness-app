// fe/src/components/ReflectionView.tsx
import { useState, useEffect } from 'react';
import { Reflection } from '../types';
import { useDebounce } from '../hooks'; // Import hook mới

interface ReflectionViewProps {
  reflection?: Reflection | null;
  onUpdateReflection: (updates: Partial<Pick<Reflection, 'energyRating' | 'reflectionText'>>) => void;
}

export default function ReflectionView({ reflection, onUpdateReflection }: ReflectionViewProps) {
  // 1. Tạo state cục bộ để quản lý giá trị của textarea
  const [localText, setLocalText] = useState(reflection?.reflectionText || '');

  // 2. Tạo một giá trị "debounced" từ state cục bộ
  // Giá trị này chỉ cập nhật sau khi người dùng ngừng gõ 500ms
  const debouncedText = useDebounce(localText, 500);

  // 3. Sử dụng useEffect để đồng bộ state cục bộ khi reflection từ props thay đổi
  // (Ví dụ: khi người dùng chuyển ngày)
  useEffect(() => {
    setLocalText(reflection?.reflectionText || '');
  }, [reflection]);

  // 4. Sử dụng một useEffect khác để gọi API khi giá trị debounced thay đổi
  useEffect(() => {
    // Chỉ gọi API nếu giá trị debounced khác với giá trị đã lưu trên server
    // và không phải là lần render đầu tiên (khi reflection chưa có)
    if (reflection !== undefined && debouncedText !== (reflection?.reflectionText || '')) {
      onUpdateReflection({ reflectionText: debouncedText });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedText]); // Chỉ phụ thuộc vào debouncedText

  // 5. Xử lý sự kiện onBlur để lưu ngay lập tức khi người dùng click ra ngoài
  const handleBlur = () => {
    if (localText !== (reflection?.reflectionText || '')) {
      onUpdateReflection({ reflectionText: localText });
    }
  };


  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white text-center mb-2">
        Evening Reflection
      </h1>
      <p className="text-white text-opacity-80 text-center text-sm mb-6">
        Take a moment to reflect on your day
      </p>

      <div>
        <p className="text-white text-lg mb-4 text-center">
          How would you rate your energy throughout the day?
        </p>

        <div className="flex justify-between items-center mb-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
            <button
              key={num}
              onClick={() => onUpdateReflection({
                energyRating: num,
              })}
              className={`w-8 h-8 rounded-full border-2 border-white font-medium transition-all ${reflection?.energyRating === num
                ? 'bg-white text-purple-900 scale-110 shadow-lg'
                : 'text-white hover:bg-white hover:bg-opacity-20'
                }`}
              aria-label={`Rate energy as ${num} out of 10`}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white bg-opacity-10 rounded-2xl p-4">
        <label className="text-white text-opacity-80 mb-2 block">Reflection</label>
        <textarea
          value={localText}
          onChange={(e) => setLocalText(e.target.value)}
          onBlur={handleBlur}
          placeholder="How did your day go? What did you learn or accomplish?"
          className="w-full h-32 bg-transparent text-white placeholder-white placeholder-opacity-50 resize-none outline-none custom-scrollbar"
          aria-label="Daily reflection notes"
        />
      </div>
    </div>
  );
}