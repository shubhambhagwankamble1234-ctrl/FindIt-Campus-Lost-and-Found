export type ItemCategory =
  | 'Electronics'
  | 'ID & Books'
  | 'Personal'
  | 'Accessories'
  | 'Stationery';

export type CategoryFilter = 'All' | ItemCategory;

export type ItemStatus = 'Available' | 'Claim Requested' | 'Claimed';

export type SortOption = 'newest' | 'oldest' | 'alphabetical';

export type Language = 'en' | 'hi' | 'mr';

export type Theme = 'light' | 'dark';

export type VisualKey =
  | 'calculator'
  | 'water-bottle'
  | 'backpack'
  | 'math-notebook'
  | 'earbuds'
  | 'student-notebook'
  | 'wallet'
  | 'drawing-box'
  | 'generic';

export interface FoundItem {
  id: string;
  name: string;
  category: ItemCategory;
  location: string;
  dateFound: string; // YYYY-MM-DD
  shortDescription: string;
  description: string;
  status: ItemStatus;
  imageUrl?: string;
  visualKey: VisualKey;
  createdAt: number;
  isUserSubmitted?: boolean;
  /** Stored locally only; never exposed publicly on cards or details modal */
  privateReporter?: {
    studentName: string;
    studentId: string;
  };
}

export type ClaimStage = 'submitted' | 'review' | 'ready';

export interface ClaimRequest {
  id: string;
  itemId: string;
  itemName: string;
  studentName: string;
  studentId: string;
  email: string;
  additionalInfo: string;
  submittedAt: number;
  stage?: ClaimStage;
  isDemo?: boolean;
}

export interface FeedbackEntry {
  id: string;
  studentName: string;
  rating: number;
  message: string;
  department?: string;
  createdAt: number;
  isDemo?: boolean;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}
