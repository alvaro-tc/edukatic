import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from '../configs/mongodb.js';
import User from '../models/User.js';

// Load .env
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

async function upsertTestUser() {
  try {
    await connectDB();

    // Allow passing userId via CLI: node create_test_user.js <userId>
    const args = process.argv.slice(2);
    const userId = args[0] || 'test_user_local';

    const userPayload = {
      _id: userId,
      name: 'Usuario de Prueba',
      email: `${userId}@example.com`,
      imageUrl: 'https://placehold.co/100x100',
    };

    const user = await User.findByIdAndUpdate(userId, userPayload, { upsert: true, new: true, setDefaultsOnInsert: true });
    console.log('User upserted:', user);
    process.exit(0);
  } catch (err) {
    console.error('Error upserting test user:', err);
    process.exit(1);
  }
}

upsertTestUser();
