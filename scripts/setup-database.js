// Script to set up the database with proper policies
// Run this with: node scripts/setup-database.js

const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase environment variables');
  console.log('Please add SUPABASE_SERVICE_ROLE_KEY to your .env.local file');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

async function setupDatabase() {
  try {
    console.log('Setting up database policies...');
    
    // Read the schema file
    const schemaPath = path.join(__dirname, '..', 'supabase', 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    
    // Split by semicolon and execute each statement
    const statements = schema
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0 && !stmt.startsWith('--'));
    
    for (const statement of statements) {
      if (statement.trim()) {
        try {
          const { error } = await supabase.rpc('exec_sql', { sql: statement });
          if (error) {
            console.log(`Warning: ${error.message}`);
          }
        } catch (err) {
          console.log(`Warning: ${err.message}`);
        }
      }
    }
    
    console.log('✅ Database setup completed!');
    console.log('\nNext steps:');
    console.log('1. Create storage buckets in Supabase dashboard:');
    console.log('   - Go to Storage > Create Bucket');
    console.log('   - Create "images" bucket (public)');
    console.log('   - Create "pdfs" bucket (public)');
    console.log('2. Create an admin user:');
    console.log('   node scripts/create-admin-user.js admin@yourdomain.com yourpassword');
    console.log('3. Access admin panel at /admin/login');
    
  } catch (error) {
    console.error('Error setting up database:', error.message);
  }
}

setupDatabase();
