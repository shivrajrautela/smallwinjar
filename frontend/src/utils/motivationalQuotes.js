const QUOTES = [
  'Every small win is proof that you can.',
  'You did something hard today. That matters.',
  'The jar remembers, even when you forget.',
  'Look how far you\u2019ve come. Really look.',
  'Tiny steps still move you forward.',
  'You showed up. That\u2019s the hardest part.',
  'This win is yours. Nobody can take it away.',
  'Courage isn\u2019t the absence of fear \u2014 it\u2019s dropping a chit in the jar anyway.',
  'Future you will smile reading this.',
  'Small doesn\u2019t mean unimportant.',
  'You\u2019re building something beautiful, one win at a time.',
  'The fact that you\u2019re tracking wins says everything about who you are.',
  'Not every victory needs an audience. This jar is enough.',
  'Yesterday\u2019s scary thing is today\u2019s win. That\u2019s growth.',
  'Be proud. You earned this.',
  'One chit at a time, one day at a time.',
  'Your jar is getting heavier. That\u2019s a good thing.',
  'You didn\u2019t give up. That\u2019s the win.',
  'Some wins are quiet. They still count.',
  'This is what momentum looks like.',
];

export const getRandomQuote = () =>
  QUOTES[Math.floor(Math.random() * QUOTES.length)];

export default QUOTES;
