# Admin Setup Guide

## 1. Environment Variables

Add these to your `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

**Important**: The service role key is needed to create admin users. You can find it in your Supabase project settings under "API".

## 2. Database Setup

Run the updated SQL schema in your Supabase SQL Editor:

```sql
-- The schema.sql file has been updated with proper RLS policies
-- Run the entire file to ensure all policies are in place
```

## 3. Create Admin User

### Option A: Using the Script (Recommended)

1. Install dependencies if not already done:
   ```bash
   npm install dotenv
   ```

2. Run the user creation script:
   ```bash
   node scripts/create-admin-user.js admin@yourdomain.com yourpassword
   ```

### Option B: Using Supabase Dashboard

1. Go to your Supabase project dashboard
2. Navigate to Authentication > Users
3. Click "Add user"
4. Enter email and password
5. Check "Auto Confirm User" to skip email verification

## 4. Access Admin Panel

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Navigate to `/admin/login`
3. Use the credentials you created

## 5. Admin Features

The admin panel includes:

- **Articles Management**: Create, edit, delete, and publish articles
- **News Management**: Create, edit, delete, and publish news items
- **Authentication**: Secure login/logout
- **Responsive Design**: Works on desktop and mobile

## 6. Security Notes

- The admin panel is protected by authentication
- Only authenticated users can create/edit/delete content
- Public users can only read published content
- RLS policies ensure data security

## 7. Troubleshooting

### "Row Level Security Policy" Error
- Make sure you've run the updated schema.sql
- Verify your user is authenticated
- Check that RLS policies are properly set up

### "Invalid Login Credentials"
- Verify the user exists in Supabase Auth
- Check email/password spelling
- Ensure the user is confirmed

### "User Not Found"
- Make sure you're using the correct email
- Check Supabase Auth dashboard for user existence
