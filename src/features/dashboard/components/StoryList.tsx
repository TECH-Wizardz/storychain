import React from 'react';
import { Empty } from 'antd';
import DashboardStoryCard from './DashboardStoryCard';
import { Story } from '../types';

interface StoryListProps {
  stories: Story[];
  onEdit: (story: Story) => void;
  onDelete: (storyId: string) => void;
}

function StoryList({ stories, onEdit, onDelete }: StoryListProps) {
  if (stories.length === 0) {
    return (
      <div className="py-16">
        <Empty
          description={
            <span className="text-gray-500 dark:text-gray-400">
              No stories found. Create your first story to get started!
            </span>
          }
          image={
            <div className="text-6xl mb-4">📚</div>
          }
        />
      </div>
    );
  }

  return (
    <div className="py-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {stories.map((story) => (
          <DashboardStoryCard
            key={story.id}
            story={story}
            onEdit={() => onEdit(story)}
            onDelete={() => onDelete(story.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default StoryList;