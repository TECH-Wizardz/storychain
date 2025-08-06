export interface Chapter {
  id: string;
  title: string;
  description: string;
  readTime: string;
  isRead: boolean;
}

export interface Story {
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
  status: 'ongoing' | 'completed' | 'draft';
  wordCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface StoryFormData {
  title: string;
  description: string;
  coverImage: string;
  tags: string[];
  status: 'ongoing' | 'completed' | 'draft';
  chapters: ChapterFormData[];
}

export interface ChapterFormData {
  title: string;
  description: string;
  readTime: string;
}