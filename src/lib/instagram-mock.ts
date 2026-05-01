import { InstagramPost } from '@/types/instagram';

export const mockInstagramPosts: InstagramPost[] = [
  {
    id: 'mock_1',
    media_type: 'IMAGE',
    media_url: 'https://picsum.photos/seed/shalom1/800/800',
    permalink: 'https://www.instagram.com/p/mock1/',
    caption: 'Mock Instagram Post 1',
    timestamp: new Date().toISOString(),
  },
  {
    id: 'mock_2',
    media_type: 'VIDEO',
    media_url:
      'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    thumbnail_url: 'https://picsum.photos/seed/shalom2/800/800',
    permalink: 'https://www.instagram.com/p/mock2/',
    caption: 'Mock Instagram Post 2',
    timestamp: new Date().toISOString(),
  },
  {
    id: 'mock_3',
    media_type: 'CAROUSEL_ALBUM',
    media_url: 'https://picsum.photos/seed/shalom3_1/800/800',
    permalink: 'https://www.instagram.com/p/mock3/',
    caption: 'Mock Instagram Post 3',
    timestamp: new Date().toISOString(),
    children: {
      data: [
        {
          id: 'mock_3_1',
          media_type: 'IMAGE',
          media_url: 'https://picsum.photos/seed/shalom3_1/800/800',
        },
        {
          id: 'mock_3_2',
          media_type: 'VIDEO',
          media_url:
            'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
          thumbnail_url: 'https://picsum.photos/seed/shalom3_2/800/800',
        },
      ],
    },
  },
  {
    id: 'mock_4',
    media_type: 'IMAGE',
    media_url: 'https://picsum.photos/seed/shalom4/800/800',
    permalink: 'https://www.instagram.com/p/mock4/',
    caption: 'Mock Instagram Post 4',
    timestamp: new Date().toISOString(),
  },
  {
    id: 'mock_5',
    media_type: 'VIDEO',
    media_url:
      'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    thumbnail_url: 'https://picsum.photos/seed/shalom5/800/800',
    permalink: 'https://www.instagram.com/p/mock5/',
    caption: 'Mock Instagram Post 5',
    timestamp: new Date().toISOString(),
  },
  {
    id: 'mock_6',
    media_type: 'IMAGE',
    media_url: 'https://picsum.photos/seed/shalom6/800/800',
    permalink: 'https://www.instagram.com/p/mock6/',
    caption: 'Mock Instagram Post 6',
    timestamp: new Date().toISOString(),
  },
];
