export type SliderMockItem = {
  name: string;
  number: number;
  followers: number;
  volume: number;
};

const NAMES = [
  'Ava Johnson',
  'Noah Williams',
  'Sophia Brown',
  'Liam Davis',
  'Isabella Miller',
  'Ethan Wilson',
  'Mia Moore',
  'Oliver Taylor',
  'Charlotte Anderson',
  'James Thomas',
  'Amelia Jackson',
  'Benjamin White',
  'Harper Harris',
  'Lucas Martin',
  'Evelyn Thompson',
];

export const sliderMockData: SliderMockItem[] = NAMES.map((name, i) => ({
  name,
  number: i + 1,
  followers: 1000 + i * 137,
  volume: 500 + i * 91,
}));
