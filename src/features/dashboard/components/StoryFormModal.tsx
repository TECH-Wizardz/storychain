import React, { useState, useEffect } from 'react';
import { Modal, Form, Input, Select, Button, Space, message } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import ImageUpload from './ImageUpload';
import CategorySelector from './CategorySelector';
import ChapterForm from './ChapterForm';
import { Story, StoryFormData, ChapterFormData } from '../types';

const { TextArea } = Input;
const { Option } = Select;

interface StoryFormModalProps {
  open: boolean;
  onCancel: () => void;
  onSubmit: (data: Partial<Story>) => void;
  story?: Story | null;
}

function StoryFormModal({ open, onCancel, onSubmit, story }: StoryFormModalProps) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [chapters, setChapters] = useState<ChapterFormData[]>([
    { title: '', description: '', readTime: '' }
  ]);

  useEffect(() => {
    if (story) {
      form.setFieldsValue({
        title: story.title,
        description: story.description,
        coverImage: story.coverImage,
        tags: story.tags,
        status: story.status
      });
      setChapters(story.chapters.map(chapter => ({
        title: chapter.title,
        description: chapter.description,
        readTime: chapter.readTime
      })));
    } else {
      form.resetFields();
      setChapters([{ title: '', description: '', readTime: '' }]);
    }
  }, [story, form, open]);

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const values = await form.validateFields();
      
      // Filter out empty chapters
      const validChapters = chapters.filter(chapter => 
        chapter.title.trim() && chapter.description.trim()
      );

      if (validChapters.length === 0) {
        message.error('Please add at least one chapter');
        return;
      }

      const storyData: Partial<Story> = {
        ...values,
        chapters: validChapters.map((chapter, index) => ({
          id: story?.chapters[index]?.id || Date.now().toString() + index,
          ...chapter,
          isRead: false
        }))
      };

      onSubmit(storyData);
      form.resetFields();
      setChapters([{ title: '', description: '', readTime: '' }]);
      message.success(story ? 'Story updated successfully!' : 'Story created successfully!');
    } catch (error) {
      console.error('Validation failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const addChapter = () => {
    setChapters([...chapters, { title: '', description: '', readTime: '' }]);
  };

  const removeChapter = (index: number) => {
    if (chapters.length > 1) {
      setChapters(chapters.filter((_, i) => i !== index));
    }
  };

  const updateChapter = (index: number, field: keyof ChapterFormData, value: string) => {
    const newChapters = [...chapters];
    newChapters[index] = { ...newChapters[index], [field]: value };
    setChapters(newChapters);
  };

  return (
    <Modal
      title={story ? 'Edit Story' : 'Create New Story'}
      open={open}
      onCancel={onCancel}
      footer={null}
      width={800}
      className="story-form-modal"
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        className="space-y-6"
      >
        {/* Basic Info */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Basic Information
          </h3>
          
          <Form.Item
            name="title"
            label="Story Title"
            rules={[{ required: true, message: 'Please enter a story title' }]}
          >
            <Input 
              placeholder="Enter your story title" 
              size="large"
              className="rounded-lg"
            />
          </Form.Item>

          <Form.Item
            name="description"
            label="Synopsis"
            rules={[{ required: true, message: 'Please enter a story description' }]}
          >
            <TextArea
              placeholder="Write a compelling synopsis for your story..."
              rows={4}
              className="rounded-lg"
            />
          </Form.Item>

          <Form.Item
            name="status"
            label="Status"
            rules={[{ required: true, message: 'Please select a status' }]}
            initialValue="draft"
          >
            <Select size="large" className="rounded-lg">
              <Option value="draft">Draft</Option>
              <Option value="ongoing">Ongoing</Option>
              <Option value="completed">Completed</Option>
            </Select>
          </Form.Item>
        </div>

        {/* Cover Image */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Cover Image
          </h3>
          <Form.Item
            name="coverImage"
            rules={[{ required: true, message: 'Please upload a cover image' }]}
          >
            <ImageUpload />
          </Form.Item>
        </div>

        {/* Categories */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Categories
          </h3>
          <Form.Item
            name="tags"
            rules={[{ required: true, message: 'Please select at least one category' }]}
          >
            <CategorySelector />
          </Form.Item>
        </div>

        {/* Chapters */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Chapters
            </h3>
            <Button
              type="dashed"
              icon={<PlusOutlined />}
              onClick={addChapter}
              className="rounded-lg"
            >
              Add Chapter
            </Button>
          </div>

          <div className="space-y-4 max-h-96 overflow-y-auto">
            {chapters.map((chapter, index) => (
              <div key={index} className="relative">
                <ChapterForm
                  chapter={chapter}
                  index={index}
                  onChange={updateChapter}
                  onRemove={chapters.length > 1 ? () => removeChapter(index) : undefined}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-700">
          <Button 
            onClick={onCancel}
            className="rounded-lg"
          >
            Cancel
          </Button>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            className="bg-blue-600 hover:bg-blue-700 border-blue-600 hover:border-blue-700 rounded-lg"
          >
            {story ? 'Update Story' : 'Create Story'}
          </Button>
        </div>
      </Form>
    </Modal>
  );
}

export default StoryFormModal;