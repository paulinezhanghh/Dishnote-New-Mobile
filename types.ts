
export type NavItem = 'Explore' | 'Challenges' | 'Create' | 'Notifications' | 'Profile' | 'CreateChallenge' | 'ChallengeDetail' | 'RecipeDetail';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Seasonal';

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  dateEarned: string;
}

export interface User {
  id: string;
  name: string;
  avatarUrl: string;
  recipesCount: number;
  followersCount: number;
  followingCount: number;
  badges: Badge[];
}

export interface Ingredient {
  name: string;
  amount: string;
}

export interface Recipe {
  id: string;
  user: User;
  imageUrl: string;
  title: string;
  ingredients: Ingredient[];
  steps: string[];
  calories: number;
  nutrients: string;
  likes: number;
  commentsCount: number;
  isBookmarked: boolean;
  timestamp: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  creator: User;
  participants: number;
  timeFrame: string;
  imageUrl: string;
  difficulty: DifficultyLevel;
  isPrivate: boolean;
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'challenge_join' | 'milestone';
  user: User;
  postTitle?: string;
  challengeTitle?: string;
  timestamp: string;
  read: boolean;
}

export interface Comment {
  id: string;
  user: User;
  text: string;
  timestamp: string;
}