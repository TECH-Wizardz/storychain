# Author Dashboard

A minimalistic and clean author dashboard for managing stories in the StoryChain application.

## Features

- **Story Management**: View, create, edit, and delete stories
- **Clean UI**: Modern, minimalist design with dark mode support
- **Reusable Components**: Modular components for easy maintenance and reuse
- **Image Upload**: Cover photo upload with preview functionality
- **Category Management**: Tag-based categorization with custom category support
- **Chapter Management**: Dynamic chapter creation and editing
- **Story Statistics**: Overview of views, ratings, word count, etc.

## Components Overview

### Main Components

#### `AuthorDashboard`
The main dashboard component that orchestrates the entire author experience.

**Features:**
- Story statistics overview
- Tabbed view (All Stories, Published, Drafts)
- Create new story functionality
- Story management actions

#### `StoryFormModal`
A comprehensive modal for creating and editing stories.

**Features:**
- Story metadata (title, description, status)
- Cover image upload
- Category selection
- Chapter management
- Form validation

### Reusable Components

#### `ImageUpload`
A drag-and-drop image upload component with preview functionality.

**Props:**
```typescript
interface ImageUploadProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
}
```

**Features:**
- File type validation (JPG, PNG, WebP)
- File size validation (up to 10MB)
- Image preview with aspect ratio preservation
- Remove/replace functionality

#### `CategorySelector`
A multi-select component for managing story categories.

**Props:**
```typescript
interface CategorySelectorProps {
  value?: string[];
  onChange?: (value: string[]) => void;
  placeholder?: string;
  maxCount?: number;
}
```

**Features:**
- Predefined categories
- Custom category creation
- Maximum category limit (default: 5)
- Search functionality

#### `ChapterForm`
Individual chapter form component for dynamic chapter management.

**Props:**
```typescript
interface ChapterFormProps {
  chapter: ChapterFormData;
  index: number;
  onChange: (index: number, field: keyof ChapterFormData, value: string) => void;
  onRemove?: () => void;
}
```

**Features:**
- Chapter title and description
- Read time estimation
- Remove functionality (if multiple chapters)

#### `StoryList`
Grid layout component for displaying story cards.

**Props:**
```typescript
interface StoryListProps {
  stories: Story[];
  onEdit: (story: Story) => void;
  onDelete: (storyId: string) => void;
}
```

#### `DashboardStoryCard`
Individual story card component with management actions.

**Features:**
- Story preview with cover image
- Status indicators
- Rating display
- Story statistics (views, chapters, word count)
- Action menu (edit, view, delete)
- Responsive design

## Types

### Core Types

```typescript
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
  status: 'ongoing' | 'completed' | 'draft';
  wordCount: number;
  createdAt: string;
  updatedAt: string;
}

interface Chapter {
  id: string;
  title: string;
  description: string;
  readTime: string;
  isRead: boolean;
}
```

## Usage Examples

### Using Individual Components

```tsx
import { CategorySelector, ImageUpload, ChapterForm } from './components';

// Category Selector
<CategorySelector
  value={selectedCategories}
  onChange={setSelectedCategories}
  maxCount={3}
  placeholder="Select story categories"
/>

// Image Upload
<ImageUpload
  value={coverImage}
  onChange={setCoverImage}
  placeholder="Upload story cover"
/>

// Chapter Form
<ChapterForm
  chapter={chapterData}
  index={0}
  onChange={handleChapterChange}
  onRemove={handleRemoveChapter}
/>
```

### Integrating with Forms

```tsx
import { Form } from 'antd';
import { CategorySelector, ImageUpload } from './components';

<Form layout="vertical">
  <Form.Item name="coverImage" rules={[{ required: true }]}>
    <ImageUpload />
  </Form.Item>
  
  <Form.Item name="categories" rules={[{ required: true }]}>
    <CategorySelector maxCount={5} />
  </Form.Item>
</Form>
```

## Styling

The dashboard uses Tailwind CSS for styling with support for:
- **Dark Mode**: Automatic dark/light theme switching
- **Responsive Design**: Mobile-first approach
- **Glass Morphism**: Modern backdrop blur effects
- **Smooth Animations**: Hover effects and transitions

## Navigation

The dashboard is accessible via:
- URL: `/dashboard`
- Navbar: "Dashboard" link

## Future Enhancements

- [ ] Story analytics and insights
- [ ] Collaboration features
- [ ] Version control for stories
- [ ] Export functionality
- [ ] Social sharing integration
- [ ] Advanced filtering and search
- [ ] Bulk operations
- [ ] Story templates