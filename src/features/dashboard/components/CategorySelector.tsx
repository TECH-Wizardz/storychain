import React, { useState } from 'react';
import { Select, Tag, Input, Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

const { Option } = Select;

const PREDEFINED_CATEGORIES = [
  'Fantasy',
  'Romance',
  'Mystery',
  'Thriller',
  'Science Fiction',
  'Adventure',
  'Drama',
  'Comedy',
  'Horror',
  'Historical Fiction',
  'Young Adult',
  'Contemporary',
  'Action',
  'Supernatural',
  'Magic',
  'Crime',
  'Suspense',
  'Dystopian',
  'Urban Fantasy',
  'Paranormal Romance'
];

interface CategorySelectorProps {
  value?: string[];
  onChange?: (value: string[]) => void;
  placeholder?: string;
  maxCount?: number;
}

function CategorySelector({ 
  value = [], 
  onChange, 
  placeholder = "Select categories for your story",
  maxCount = 5 
}: CategorySelectorProps) {
  const [customCategory, setCustomCategory] = useState('');
  const [availableCategories, setAvailableCategories] = useState(PREDEFINED_CATEGORIES);

  const handleChange = (selectedCategories: string[]) => {
    if (selectedCategories.length <= maxCount) {
      onChange?.(selectedCategories);
    }
  };

  const addCustomCategory = () => {
    if (customCategory.trim() && !availableCategories.includes(customCategory.trim())) {
      const newCategory = customCategory.trim();
      setAvailableCategories([...availableCategories, newCategory]);
      const newValue = [...value, newCategory];
      if (newValue.length <= maxCount) {
        onChange?.(newValue);
      }
      setCustomCategory('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addCustomCategory();
    }
  };

  return (
    <div className="space-y-3">
      <Select
        mode="multiple"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full"
        size="large"
        maxTagCount={maxCount}
        showSearch
        filterOption={(input, option) =>
          (option?.children as unknown as string)
            ?.toLowerCase()
            .includes(input.toLowerCase())
        }
        tagRender={({ label, onClose, closable }) => (
          <Tag
            color="blue"
            closable={closable}
            onClose={onClose}
            className="rounded-md px-3 py-1 m-1"
          >
            {label}
          </Tag>
        )}
      >
        {availableCategories.map(category => (
          <Option key={category} value={category}>
            {category}
          </Option>
        ))}
      </Select>

      {value.length < maxCount && (
        <div className="flex gap-2">
          <Input
            placeholder="Add custom category"
            value={customCategory}
            onChange={(e) => setCustomCategory(e.target.value)}
            onKeyPress={handleKeyPress}
            className="rounded-lg"
          />
          <Button
            type="dashed"
            icon={<PlusOutlined />}
            onClick={addCustomCategory}
            disabled={!customCategory.trim()}
            className="rounded-lg"
          >
            Add
          </Button>
        </div>
      )}

      <div className="text-sm text-gray-500 dark:text-gray-400">
        {value.length}/{maxCount} categories selected
        {value.length >= maxCount && (
          <span className="text-orange-500 ml-2">
            Maximum categories reached
          </span>
        )}
      </div>
    </div>
  );
}

export default CategorySelector;