export type InstagramMediaType = 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';

export type InstagramPost = {
  id: string;
  media_type: InstagramMediaType;
  media_url: string;
  permalink: string;
  thumbnail_url?: string; // Solo para videos
  caption?: string;
  timestamp: string; // ISO 8601
  children?: {
    data: Array<{
      id: string;
      media_type: 'IMAGE' | 'VIDEO';
      media_url: string;
      thumbnail_url?: string; // Solo para videos
    }>;
  };
};
