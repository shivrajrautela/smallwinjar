/**
 * Seeder — populates the database with a demo user, sample wins, and sample goals.
 *
 * Run from the backend directory:
 *   node src/seeders/seeder.js
 */

import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment variables (path is relative to cwd, which should be /backend)
dotenv.config();

import User from '../models/User.js';
import Win from '../models/Win.js';
import Goal from '../models/Goal.js';

// ─── Chit-color palette ────────────────────────────────────────────────────────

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

const randomChitColor = () =>
  CHIT_COLORS[Math.floor(Math.random() * CHIT_COLORS.length)];

/**
 * Return a random Date within the last N days to make the timeline feel lived-in.
 */
const randomRecentDate = (daysBack = 30) => {
  const now = Date.now();
  const offset = Math.floor(Math.random() * daysBack * 24 * 60 * 60 * 1000);
  return new Date(now - offset);
};

// ─── Seed data ─────────────────────────────────────────────────────────────────

const demoUser = {
  username: 'demo',
  email: 'demo@smallwins.app',
  password: 'demo1234', // Will be hashed by pre-save hook
  avatar: '🌟',
};

const sampleWins = [
  {
    title: 'Called mom just to say hi',
    description:
      'No reason, no agenda — just wanted to hear her voice. She sounded so happy.',
    category: 'social',
    emoji: '📞',
  },
  {
    title: 'Cooked a full meal from scratch',
    description:
      'Made pasta with homemade sauce instead of ordering in. It actually tasted great!',
    category: 'skill',
    emoji: '🍳',
  },
  {
    title: 'Went for a morning walk',
    description:
      'Got outside before the day got busy. The air was crisp and everything felt calmer.',
    category: 'health',
    emoji: '🌅',
  },
  {
    title: 'Said no to overtime on a Friday',
    description:
      'Chose rest over extra hours. Spent the evening reading and doing absolutely nothing.',
    category: 'work',
    emoji: '💪',
  },
  {
    title: 'Finished reading a whole book',
    description:
      'Finally turned the last page of a novel I started months ago. Felt so satisfying.',
    category: 'personal',
    emoji: '📚',
  },
  {
    title: 'Asked for help when I needed it',
    description:
      "Reached out to a friend instead of bottling it up. It's a small thing, but it matters.",
    category: 'social',
    emoji: '🤝',
  },
  {
    title: 'Organized my messy desk',
    description:
      'Cleared the clutter, wiped it down, and now there\'s room to think.',
    category: 'personal',
    emoji: '✨',
  },
  {
    title: 'Drank 8 glasses of water',
    description:
      'Kept a tally on a sticky note and actually hit the goal by evening. Tiny but mighty.',
    category: 'health',
    emoji: '💧',
  },
];

const sampleGoals = [
  {
    title: 'Learn to make sourdough bread',
    description:
      'Start a starter, nurture it, and bake a loaf I\'m proud to share.',
    category: 'skill',
    emoji: '🍞',
    status: 'pending',
  },
  {
    title: 'Call an old friend I miss',
    description:
      'We drifted apart but I still think about them. One phone call is all it takes.',
    category: 'social',
    emoji: '💛',
    status: 'pending',
  },
  {
    title: 'Run for 10 minutes without stopping',
    description:
      'Not a marathon — just ten honest minutes. Build from there.',
    category: 'health',
    emoji: '🏃',
    status: 'pending',
  },
];

// ─── Main ──────────────────────────────────────────────────────────────────────

const seed = async () => {
  try {
    console.log('🌱 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected\n');

    // Clear existing data
    await User.deleteMany({});
    await Win.deleteMany({});
    await Goal.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create demo user (password will be hashed by the pre-save hook)
    const user = await User.create(demoUser);
    console.log(`👤 Created demo user: ${user.username} (${user.email})`);

    // Create wins
    const winsToInsert = sampleWins.map((w) => ({
      ...w,
      userId: user._id,
      chitColor: randomChitColor(),
      dateAchieved: randomRecentDate(),
    }));
    const wins = await Win.insertMany(winsToInsert);
    console.log(`🏆 Created ${wins.length} sample wins`);

    // Create goals
    const goalsToInsert = sampleGoals.map((g) => ({
      ...g,
      userId: user._id,
      chitColor: randomChitColor(),
    }));
    const goals = await Goal.insertMany(goalsToInsert);
    console.log(`🎯 Created ${goals.length} sample goals`);

    console.log('\n✅ Seeding complete!');
    console.log('   Login with:  demo@smallwins.app / demo1234\n');

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seed();
