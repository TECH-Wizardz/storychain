import React, { useState } from 'react';
import { Button, Rate, Tag, Avatar } from 'antd';
import { PlayCircleOutlined, HeartOutlined, ShareAltOutlined, UserOutlined } from '@ant-design/icons';

interface Story {
  id: string;
  title: string;
  author: string;
  coverImage: string;
  description: string;
  rating: number;
  totalRatings: number;
  readTime: string;
  views: number;
  chapters: Chapter[];
  tags: string[];
  status: 'ongoing' | 'completed';
  wordCount: number;
}

interface Chapter {
  id: string;
  title: string;
  description: string;
  readTime: string;
  isRead: boolean;
}

// Mock data for demonstration
const mockStory: Story = {
  id: '1',
  title: 'The Last Kingdom',
  author: 'Sarah Mitchell',
  coverImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
  description: 'In a world where magic has been forgotten, a young scholar discovers an ancient tome that reveals the secrets of the old kingdom. As she delves deeper into the mysteries, she uncovers a conspiracy that threatens to destroy everything she holds dear. With the help of unlikely allies, she must learn to harness the forgotten magic and save the kingdom from destruction.',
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
    },
    {
      id: '2',
      title: 'First Magic',
      description: 'Emma attempts her first spell with unexpected results.',
      readTime: '20 min',
      isRead: false
    },
    {
      id: '3',
      title: 'The Conspiracy',
      description: 'Dark forces reveal their plans for the kingdom.',
      readTime: '25 min',
      isRead: false
    },
    {
      id: '4',
      title: 'Unlikely Allies',
      description: 'Emma meets mysterious allies who may hold the key to victory.',
      readTime: '18 min',
      isRead: false
    },
    {
      id: '5',
      title: 'The Battle Begins',
      description: 'The first confrontation with the dark forces.',
      readTime: '30 min',
      isRead: false
    }
  ]
};

function StoryPage() {
  const [isLiked, setIsLiked] = useState(false);
  const [currentRating, setCurrentRating] = useState(0);

  const handleStartReading = () => {
    console.log('Starting to read:', mockStory.title);
    // Navigate to first chapter or reading interface
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const handleShare = () => {
    // Implement share functionality
    console.log('Sharing story');
  };

  const handleRate = (value: number) => {
    setCurrentRating(value);
    console.log('Rating:', value);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <div className="relative h-[70vh] overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.8)), url(${mockStory.coverImage})`
          }}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
        
        {/* Content */}
        <div className="relative z-10 h-full flex items-end">
          <div className="container mx-auto px-6 pb-16">
            <div className="flex flex-col lg:flex-row gap-8 items-end">
              {/* Cover Image */}
              <div className="flex-shrink-0">
                <div className="w-48 h-72 rounded-lg overflow-hidden shadow-2xl">
                  <img 
                    src={mockStory.coverImage} 
                    alt={mockStory.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Story Info */}
              <div className="flex-1 space-y-4">
                <div className="space-y-2">
                  <h1 className="text-4xl lg:text-6xl font-bold">{mockStory.title}</h1>
                  <div className="flex items-center gap-4 text-gray-300">
                    <span>By {mockStory.author}</span>
                    <span>•</span>
                    <span>{mockStory.readTime}</span>
                    <span>•</span>
                    <span>{mockStory.views.toLocaleString()} views</span>
                  </div>
                </div>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {mockStory.tags.map((tag) => (
                    <Tag key={tag} className="bg-red-600 border-red-600 text-white">
                      {tag}
                    </Tag>
                  ))}
                  <Tag className={`border ${mockStory.status === 'completed' ? 'bg-green-600 border-green-600' : 'bg-yellow-600 border-yellow-600'} text-white`}>
                    {mockStory.status === 'completed' ? 'Completed' : 'Ongoing'}
                  </Tag>
                </div>
                
                {/* Rating */}
                <div className="flex items-center gap-4">
                  <Rate 
                    disabled 
                    defaultValue={mockStory.rating} 
                    className="text-yellow-400"
                  />
                  <span className="text-gray-300">
                    {mockStory.rating} ({mockStory.totalRatings} ratings)
                  </span>
                </div>
                
                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4">
                  <Button 
                    type="primary" 
                    size="large"
                    icon={<PlayCircleOutlined />}
                    onClick={handleStartReading}
                    className="bg-red-600 hover:bg-red-700 border-red-600 hover:border-red-700 h-12 px-8 text-lg"
                  >
                    Start Reading
                  </Button>
                  
                  <Button 
                    size="large"
                    icon={<HeartOutlined />}
                    onClick={handleLike}
                    className={`border-gray-400 text-gray-300 hover:text-white ${isLiked ? 'text-red-500' : ''}`}
                  >
                    {isLiked ? 'Liked' : 'Like'}
                  </Button>
                  
                  <Button 
                    size="large"
                    icon={<ShareAltOutlined />}
                    onClick={handleShare}
                    className="border-gray-400 text-gray-300 hover:text-white"
                  >
                    Share
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Synopsis</h2>
              <p className="text-gray-300 leading-relaxed text-lg">
                {mockStory.description}
              </p>
            </div>

            {/* Chapters */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Chapters</h2>
                <span className="text-gray-400">{mockStory.chapters.length} chapters</span>
              </div>
              
              <div className="space-y-4">
                {mockStory.chapters.map((chapter, index) => (
                  <div 
                    key={chapter.id}
                    className="bg-gray-800 rounded-lg p-4 hover:bg-gray-700 transition-colors cursor-pointer border border-gray-700"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{chapter.title}</h3>
                          <p className="text-gray-400 text-sm">{chapter.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-gray-400 text-sm">{chapter.readTime}</span>
                        {chapter.isRead && (
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Story Stats */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">Story Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Word Count</span>
                  <span className="font-semibold">{mockStory.wordCount.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Chapters</span>
                  <span className="font-semibold">{mockStory.chapters.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Read Time</span>
                  <span className="font-semibold">{mockStory.readTime}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Views</span>
                  <span className="font-semibold">{mockStory.views.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Rate This Story */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">Rate This Story</h3>
              <div className="space-y-4">
                <Rate 
                  value={currentRating}
                  onChange={handleRate}
                  className="text-yellow-400 text-2xl"
                />
                {currentRating > 0 && (
                  <p className="text-gray-300 text-sm">
                    You rated this story {currentRating} stars
                  </p>
                )}
              </div>
            </div>

            {/* Author Info */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">About the Author</h3>
              <div className="flex items-center gap-4">
                <Avatar size={64} icon={<UserOutlined />} />
                <div>
                  <h4 className="font-semibold text-lg">{mockStory.author}</h4>
                  <p className="text-gray-400 text-sm">Fantasy & Adventure Writer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StoryPage;