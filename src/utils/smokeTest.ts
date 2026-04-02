import mysql from 'mysql2/promise';
import { env } from '../env.mjs';
import * as postmark from 'postmark';

(async () => {
  try {
    const connection = await mysql.createConnection({
      host: env.DATABASE_HOST,
      user: env.DATABASE_USERNAME,
      password: env.DATABASE_PASSWORD,
      database: 'vfi-1',
      ssl: {
        rejectUnauthorized: true
      }
    });
    
    // Test query
    const [rows]: any = await connection.execute('SELECT COUNT(*) as count FROM users'); 
    console.log(`✅ DB Success! Number of rows in users table: ${rows[0].count}`);
    
    await connection.end();
  } catch (error) {
    console.error('❌ Error connecting to PlanetScale:', error);
    console.log('ℹ️ Check that your PlanetScale host, username, password, and database name are correct, and that the branch is awake.');
  }


  try {
    // Verify Clerk Key
    const clerkKey = env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || '';
    console.log(`Clerk Publishable Key (first 4 chars): ${clerkKey.slice(0, 4)}`);
  } catch (error) {
    console.error('Error verifying Clerk Key:', error);
  }

  try {
    // Send email via Postmark
    const client = new postmark.ServerClient(env.POSTMARK_SERVER_TOKEN);
    await client.sendEmail({
      From: env.ALERT_EMAIL,
      To: 'webdev.00008@vfi.net',
      Subject: 'System Online',
      TextBody: 'The system is online and operational.',
    });
    console.log('System Online email sent successfully.');
  } catch (error) {
    console.error('Error sending email via Postmark:', error);
  }
})();
