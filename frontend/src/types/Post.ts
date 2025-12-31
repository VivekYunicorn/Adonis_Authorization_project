export interface Post {
  id: number;
  userId: number;
  caption: string | null;
  imagePath: string;
  createdAt: string;
  updatedAt: string;
}