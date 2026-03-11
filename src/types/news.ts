export interface NewsData {
  id: number;
  title: string;
  slug: string;
  content: string;
  author: string;
  created_at: string;
  image_url?: string; // Optional image URL for hero
  category?: string;  // Optional category
}

export interface NewsResponse {
  success: boolean;
  data: NewsData;
}
