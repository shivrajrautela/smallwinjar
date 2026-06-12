import app from './src/app.js';
import connectDB from './src/config/db.js';
import config from './src/config/env.js';

const start = async () => {
  // Connect to MongoDB first, then start listening
  await connectDB();

  app.listen(config.port, () => {
    console.log(
      `🫙  Small Wins Jar API running in ${config.nodeEnv} mode on port ${config.port}`
    );
  });
};

start();
