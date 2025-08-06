import React from 'react';
import { Input, Button, Card } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import { ChapterFormData } from '../types';

const { TextArea } = Input;

interface ChapterFormProps {
  chapter: ChapterFormData;
  index: number;
  onChange: (index: number, field: keyof ChapterFormData, value: string) => void;
  onRemove?: () => void;
}

function ChapterForm({ chapter, index, onChange, onRemove }: ChapterFormProps) {
  return (
    <Card
      size="small"
      className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg"
      title={
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Chapter {index + 1}
          </span>
          {onRemove && (
            <Button
              type="text"
              icon={<DeleteOutlined />}
              onClick={onRemove}
              className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
              size="small"
            />
          )}
        </div>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Chapter Title *
          </label>
          <Input
            placeholder="Enter chapter title"
            value={chapter.title}
            onChange={(e) => onChange(index, 'title', e.target.value)}
            className="rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Chapter Description *
          </label>
          <TextArea
            placeholder="Brief description of what happens in this chapter..."
            value={chapter.description}
            onChange={(e) => onChange(index, 'description', e.target.value)}
            rows={3}
            className="rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Estimated Read Time
          </label>
          <Input
            placeholder="e.g., 15 min"
            value={chapter.readTime}
            onChange={(e) => onChange(index, 'readTime', e.target.value)}
            className="rounded-lg"
          />
        </div>
      </div>
    </Card>
  );
}

export default ChapterForm;