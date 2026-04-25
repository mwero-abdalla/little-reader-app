export interface Parent {
  id: string;
  name: string;
  pin: string;
  createdAt: number;
}

export interface Profile {
  id: string;
  parentId: string;
  name: string;
  avatar?: string;
  color?: string;
  createdAt: number;
}

export interface Story {
  id: string;
  profileId: string;
  title: string;
  content: string;
  sourceType?: 'text' | 'pdf' | 'docx';
  wordCount: number;
  isCompleted: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface Exercise {
  id: string;
  profileId: string;
  storyId: string;
  type: 'fill_blank' | 'match' | 'pronunciation';
  question: string;
  answer: string;
  options?: string[];
  isCorrect?: boolean;
  createdAt: number;
}

export interface Progress {
  id: string;
  profileId: string;
  wordsRead: number;
  storiesCompleted: number;
  exercisesCompleted: number;
  exercisesCorrect: number;
  currentStreak: number;
  lastReadDate?: number;
  lastReadStoryId?: string;
  createdAt: number;
  updatedAt: number;
}

export interface Achievement {
  id: string;
  profileId: string;
  type: 'first_story' | 'ten_stories' | 'first_exercise' | 'streak_3' | 'streak_7' | 'word_master';
  title: string;
  description: string;
  unlockedAt?: number;
}

export type ExerciseType = 'fill_blank' | 'match' | 'pronunciation';

export type SourceType = 'text' | 'pdf' | 'docx';

export type RootStackParamList = {
  ParentSetup: undefined;
  ParentLogin: undefined;
  ParentDashboard: undefined;
  AddChildProfile: undefined;
  ChildProfileSelection: undefined;
  MainTabs: undefined;
  Reading: { storyId: string };
  ReadingContent: { storyId: string };
  StoryDetail: { storyId: string };
  AddStory: undefined;
  ExercisePractice: { storyId: string };
  EditProfile: { profileId: string };
};

export type MainTabParamList = {
  Library: undefined;
  Practice: undefined;
  Progress: undefined;
  Settings: undefined;
};