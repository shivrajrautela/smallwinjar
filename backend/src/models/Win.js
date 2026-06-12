import mongoose from 'mongoose';

const winSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    category: {
      type: String,
      enum: ['social', 'skill', 'health', 'work', 'personal', 'other'],
      default: 'personal',
    },
    emoji: {
      type: String,
      default: '🏆',
    },
    chitColor: {
      type: String,
    },
    dateAchieved: {
      type: Date,
      default: Date.now,
    },
    isFromGoal: {
      type: Boolean,
      default: false,
    },
    sourceGoalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Goal',
      default: null,
    },
  },
  { timestamps: true }
);

// Compound index for efficient per-user timeline queries
winSchema.index({ userId: 1, createdAt: -1 });

const Win = mongoose.model('Win', winSchema);

export default Win;
