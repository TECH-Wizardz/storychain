import React, { useState } from 'react';
import { Button, Tabs, Space } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import StoryList from './components/StoryList';
import StoryFormModal from './components/StoryFormModal';
import { Story } from './types';

// Mock data for demonstration
const mockStories: Story[] = [
  {
    id: '1',
    title: 'The Last Kingdom',
    author: 'Sarah Mitchell',
    coverImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
    description: 'In a world where magic has been forgotten, a young scholar discovers an ancient tome that reveals the secrets of the old kingdom.',
    rating: 4.5,
    totalRatings: 1247,
    readTime: '2 hours',
    views: 15420,
    status: 'ongoing',
    wordCount: 125000,
    tags: ['Fantasy', 'Adventure', 'Magic', 'Romance'],
    chapters: [
      {
        id: '1',
        title: 'The Discovery',
        description: 'Emma finds the ancient tome in the university library.',
        readTime: '15 min',
        isRead: false
      }
    ],
    createdAt: '2024-01-15',
    updatedAt: '2024-01-20'
  }
];

function AuthorDashboard() {
  const [stories, setStories] = useState<Story[]>(mockStories);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStory, setEditingStory] = useState<Story | null>(null);

  const handleCreateStory = () => {
    setEditingStory(null);
    setIsModalOpen(true);
  };

  const handleEditStory = (story: Story) => {
    setEditingStory(story);
    setIsModalOpen(true);
  };

  const handleStorySubmit = (storyData: Partial<Story>) => {
    if (editingStory) {
      // Update existing story
      setStories(prev => prev.map(story => 
        story.id === editingStory.id 
          ? { ...story, ...storyData, updatedAt: new Date().toISOString().split('T')[0] }
          : story
      ));
    } else {
      // Create new story
      const newStory: Story = {
        id: Date.now().toString(),
        author: 'Current User', // This would come from auth context
        rating: 0,
        totalRatings: 0,
        views: 0,
        readTime: '0 min',
        wordCount: 0,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
        ...storyData
      } as Story;
      setStories(prev => [newStory, ...prev]);
    }
    setIsModalOpen(false);
    setEditingStory(null);
  };

  const handleDeleteStory = (storyId: string) => {
    setStories(prev => prev.filter(story => story.id !== storyId));
  };

  const tabItems = [
    {
      key: 'all',
      label: 'All Stories',
      children: (
        <StoryList 
          stories={stories}
          onEdit={handleEditStory}
          onDelete={handleDeleteStory}
        />
      )
    },
    {
      key: 'published',
      label: 'Published',
      children: (
        <StoryList 
          stories={stories.filter(story => story.status === 'completed')}
          onEdit={handleEditStory}
          onDelete={handleDeleteStory}
        />
      )
    },
    {
      key: 'drafts',
      label: 'Drafts',
      children: (
        <StoryList 
          stories={stories.filter(story => story.status === 'ongoing')}
          onEdit={handleEditStory}
          onDelete={handleDeleteStory}
        />
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Author Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Manage your stories and track their performance
            </p>
          </div>
          <Button
            type="primary"
            size="large"
            icon={<PlusOutlined />}
            onClick={handleCreateStory}
            className="bg-blue-600 hover:bg-blue-700 border-blue-600 hover:border-blue-700"
          >
            Create New Story
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Stories</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stories.length}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <span className="text-blue-600 dark:text-blue-400 text-xl">📚</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Views</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stories.reduce((sum, story) => sum + story.views, 0).toLocaleString()}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <span className="text-green-600 dark:text-green-400 text-xl">👁️</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Average Rating</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stories.length > 0 
                    ? (stories.reduce((sum, story) => sum + story.rating, 0) / stories.length).toFixed(1)
                    : '0.0'
                  }
                </p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                <span className="text-yellow-600 dark:text-yellow-400 text-xl">⭐</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Words</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stories.reduce((sum, story) => sum + story.wordCount, 0).toLocaleString()}
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                <span className="text-purple-600 dark:text-purple-400 text-xl">✍️</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stories Tabs */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
          <Tabs 
            defaultActiveKey="all" 
            items={tabItems}
            className="px-6"
          />
        </div>

        {/* Story Form Modal */}
        <StoryFormModal
          open={isModalOpen}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingStory(null);
          }}
          onSubmit={handleStorySubmit}
          story={editingStory}
        />
      </div>
    </div>
  );
}

export default AuthorDashboard;