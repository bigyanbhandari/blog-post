export type BlogList = {
  id: string;
  title: string;
  category: string;
  coverImage: string;
  description: string;
};

export interface PaginatedResponse<T> {
  first: number;
  prev: number | null;
  next: number | null;
  last: number;
  pages: number;
  items: number;
  data: T[];
}
