import bcrypt from 'bcryptjs';
import { sql } from '../src/config/db.js';

const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;
if (!email || !password) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD before running this script');
if (password.length < 12) throw new Error('ADMIN_PASSWORD must be at least 12 characters');
const passwordHash = await bcrypt.hash(password, 12);
await sql`INSERT INTO admin_users (email, password_hash) VALUES (${email.toLowerCase()}, ${passwordHash}) ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash`;
console.log(`Admin account ready for ${email.toLowerCase()}`);
