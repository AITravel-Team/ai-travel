import type { ImageSourcePropType } from 'react-native';
export type DiscoveryPhoto = 'hoi-an' | 'hoi-an-explore' | 'my-khe' | 'cau-rong';
export const discoveryPhotos: Record<
  DiscoveryPhoto,
  { source: ImageSourcePropType; label: string; author: string; license: string; url: string }
> = {
  'hoi-an': {
    source: require('./assets/hoi-an-detail.png'),
    label: 'Chùa Cầu, Hội An',
    author: 'Steffen Schmitz',
    license: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Hội_An,_Chùa_Cầu,_2020-01_CN-01.jpg',
  },
  'hoi-an-explore': {
    source: require('./assets/hoi-an-explore.png'),
    label: 'Hội An (I)',
    author: 'Supanut Arunoprayote',
    license: 'CC BY 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Hoi_An_(I).jpg',
  },
  'my-khe': {
    source: require('./assets/my-khe.png'),
    label: 'My Khe Beach, Da Nang, Vietnam',
    author: 'Ray in Manila',
    license: 'CC BY 2.0',
    url: 'https://commons.wikimedia.org/wiki/File:My_Khe_Beach,_Da_Nang,_Vietnam.jpg',
  },
  'cau-rong': {
    source: require('./assets/dragon-bridge.png'),
    label: 'Da Nang Dragon Bridge 2020 IMG 3909',
    author: 'Kuroczynski',
    license: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Da_Nang_Dragon_Bridge_2020_IMG_3909.jpg',
  },
};
