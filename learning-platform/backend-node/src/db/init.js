const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../../.env') });

const pool = new Pool({
    user: process.env.POSTGRES_USER || 'postgres',
    host: process.env.POSTGRES_HOST || 'localhost',
    database: process.env.POSTGRES_DB || 'learning_platform',
    password: process.env.POSTGRES_PASSWORD || 'postgres',
    port: 5433,
});

async function initDatabase() {
    try {
        console.log('🔌 Connecting to database...');
        const client = await pool.connect();

        // DROP TABLES to reset schema (since vector dimensions changed)
        console.log('🗑️ Dropping existing tables...');
        await client.query(`
      DROP TABLE IF EXISTS user_progress CASCADE;
      DROP TABLE IF EXISTS lessons CASCADE;
      DROP TABLE IF EXISTS courses CASCADE;
      DROP TABLE IF EXISTS users CASCADE;
      DROP TABLE IF EXISTS knowledge_base CASCADE;
    `);

        console.log('📄 Reading schema file...');
        const schemaPath = path.join(__dirname, 'schema.sql');
        const schemaSql = fs.readFileSync(schemaPath, 'utf8');

        console.log('🚀 Executing schema...');
        await client.query(schemaSql);

        console.log('✅ Database initialization successful!');

        // Check if tables exist
        const res = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `);

        console.log('📊 Tables created:', res.rows.map(r => r.table_name).join(', '));

        client.release();
    } catch (err) {
        console.error('❌ Database initialization failed:', err);
        process.exit(1);
    } finally {
        await pool.end();
    }
}

initDatabase();
