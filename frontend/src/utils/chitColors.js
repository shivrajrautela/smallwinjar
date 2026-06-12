const CHIT_COLORS = [
  '#FFF8E7',
  '#F5ECD7',
  '#FDECC0',
  '#FDE8C9',
  '#F5E6CA',
  '#FFF0D4',
  '#FCECC8',
  '#F8E8BE',
];

export const getRandomChitColor = () =>
  CHIT_COLORS[Math.floor(Math.random() * CHIT_COLORS.length)];

export default CHIT_COLORS;
