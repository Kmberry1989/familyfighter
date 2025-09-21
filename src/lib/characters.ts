export type Character = {
  id: string;
  name: string;
  imageId: string;
  description: string;
};

export const characters: Character[] = [
  {
    id: '1',
    name: 'Ryu-san',
    imageId: 'char-1',
    description: 'A wandering warrior searching for the meaning of strength.',
  },
  {
    id: '2',
    name: 'Chun-li',
    imageId: 'char-2',
    description: 'The strongest woman in the world, seeking justice.',
  },
  {
    id: '3',
    name: 'Blanka-chan',
    imageId: 'char-3',
    description: 'A feral man from the Amazon with the power of electricity.',
  },
  {
    id: '4',
    name: 'Guile-kun',
    imageId: 'char-4',
    description: 'A major in the US Air Force, seeking to avenge his friend.',
  },
];
