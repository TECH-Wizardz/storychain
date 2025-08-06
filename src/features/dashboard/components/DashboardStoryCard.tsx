import React, { useState } from 'react';
import { Card, Button, Tag, Dropdown, Modal, Rate } from 'antd';
import { 
  EditOutlined, 
  DeleteOutlined, 
  EyeOutlined, 
  MoreOutlined,
  ExclamationCircleOutlined 
} from '@ant-design/icons';
import { Story } from '../types';

const { Meta } = Card;
const { confirm } = Modal;

interface DashboardStoryCardProps {
  story: Story;
  onEdit: () => void;
  onDelete: () => void;
}

function DashboardStoryCard({ story, onEdit, onDelete }: DashboardStoryCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleDelete = () => {
    confirm({
      title: 'Delete Story',
      icon: <ExclamationCircleOutlined />,
      content: `Are you sure you want to delete "${story.title}"? This action cannot be undone.`,
      okText: 'Yes, Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: onDelete,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'green';
      case 'ongoing':
        return 'blue';
      case 'draft':
        return 'orange';
      default:
        return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'ongoing':
        return 'Ongoing';
      case 'draft':
        return 'Draft';
      default:
        return status;
    }
  };

  const menuItems = [
    {
      key: 'edit',
      label: 'Edit Story',
      icon: <EditOutlined />,
      onClick: onEdit,
    },
    {
      key: 'view',
      label: 'View Story',
      icon: <EyeOutlined />,
      onClick: () => {
        // Navigate to story view
        console.log('Navigate to story:', story.id);
      },
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'delete',
      label: 'Delete Story',
      icon: <DeleteOutlined />,
      onClick: handleDelete,
      danger: true,
    },
  ];

  return (
    <Card
      className="group hover:shadow-lg transition-all duration-300 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
      cover={
        <div className="relative overflow-hidden h-48">
          <img
            alt={story.title}
            src={story.coverImage}
            className={`w-full h-full object-cover transition-all duration-300 group-hover:scale-105 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
          />
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse flex items-center justify-center">
              <div className="text-gray-400 dark:text-gray-500">📖</div>
            </div>
          )}
          
          {/* Status Badge */}
          <div className="absolute top-3 left-3">
            <Tag color={getStatusColor(story.status)} className="border-0 shadow-sm">
              {getStatusText(story.status)}
            </Tag>
          </div>

          {/* Actions Menu */}
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <Dropdown
              menu={{ items: menuItems }}
              placement="bottomRight"
              trigger={['click']}
            >
              <Button
                type="text"
                icon={<MoreOutlined />}
                className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm hover:bg-white dark:hover:bg-gray-800 shadow-sm"
                size="small"
              />
            </Dropdown>
          </div>

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      }
      actions={[
        <Button 
          key="edit" 
          type="text" 
          icon={<EditOutlined />}
          onClick={onEdit}
          className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
        >
          Edit
        </Button>,
        <Button 
          key="view" 
          type="text" 
          icon={<EyeOutlined />}
          className="text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300"
        >
          View
        </Button>,
        <Button 
          key="delete" 
          type="text" 
          icon={<DeleteOutlined />}
          onClick={handleDelete}
          className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
        >
          Delete
        </Button>,
      ]}
    >
      <Meta
        title={
          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900 dark:text-white truncate">
              {story.title}
            </h3>
            {story.rating > 0 && (
              <div className="flex items-center gap-1">
                <Rate 
                  disabled 
                  defaultValue={story.rating} 
                  className="text-yellow-400 text-xs"
                />
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  ({story.totalRatings})
                </span>
              </div>
            )}
          </div>
        }
        description={
          <div className="space-y-3">
            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
              {story.description}
            </p>
            
            {/* Tags */}
            <div className="flex flex-wrap gap-1">
              {story.tags.slice(0, 2).map((tag) => (
                <Tag 
                  key={tag} 
                  size="small" 
                  className="text-xs"
                  color="blue"
                >
                  {tag}
                </Tag>
              ))}
              {story.tags.length > 2 && (
                <Tag size="small" className="text-xs">
                  +{story.tags.length - 2}
                </Tag>
              )}
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 dark:text-gray-400 pt-2 border-t border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-1">
                <span>📖</span>
                <span>{story.views.toLocaleString()} views</span>
              </div>
              <div className="flex items-center gap-1">
                <span>📝</span>
                <span>{story.chapters.length} chapters</span>
              </div>
              <div className="flex items-center gap-1">
                <span>📊</span>
                <span>{story.wordCount.toLocaleString()} words</span>
              </div>
              <div className="flex items-center gap-1">
                <span>🕒</span>
                <span>{story.readTime}</span>
              </div>
            </div>
            
            {/* Updated date */}
            <div className="text-xs text-gray-400 dark:text-gray-500">
              Updated {new Date(story.updatedAt).toLocaleDateString()}
            </div>
          </div>
        }
      />
    </Card>
  );
}

export default DashboardStoryCard;