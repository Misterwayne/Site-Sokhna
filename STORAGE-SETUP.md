# Storage Setup Guide

## The Problem
You're getting a 403 "Unauthorized" error when uploading images and PDFs because Supabase Storage also has Row Level Security (RLS) policies that need to be configured.

## Solution

### 1. Update Database Policies
Run the updated `supabase/schema.sql` in your Supabase SQL Editor. The new schema includes storage policies.

### 2. Create Storage Buckets
In your Supabase dashboard:

1. Go to **Storage** in the left sidebar
2. Click **"Create Bucket"**
3. Create two buckets:
   - **Name**: `images` | **Public**: ✅ Yes
   - **Name**: `pdfs` | **Public**: ✅ Yes

### 3. Verify Storage Policies
After running the schema, check that these policies exist in **Storage > Policies**:

**For `images` bucket:**
- `Allow public read access to images` (SELECT)
- `Allow authenticated users to upload images` (INSERT)
- `Allow authenticated users to update images` (UPDATE)
- `Allow authenticated users to delete images` (DELETE)

**For `pdfs` bucket:**
- `Allow public read access to pdfs` (SELECT)
- `Allow authenticated users to upload pdfs` (INSERT)
- `Allow authenticated users to update pdfs` (UPDATE)
- `Allow authenticated users to delete pdfs` (DELETE)

### 4. Test Upload
1. Go to `/admin/login`
2. Log in with your admin credentials
3. Try creating an article with an image and PDF
4. The uploads should now work!

## Manual Policy Creation (if needed)

If the automatic setup doesn't work, you can create the policies manually in the Supabase dashboard:

### Storage Policies for Images Bucket:
```sql
-- Public read access
CREATE POLICY "Allow public read access to images" ON storage.objects
  FOR SELECT USING (bucket_id = 'images');

-- Authenticated upload
CREATE POLICY "Allow authenticated users to upload images" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'images' AND 
    auth.role() = 'authenticated'
  );

-- Authenticated update
CREATE POLICY "Allow authenticated users to update images" ON storage.objects
  FOR UPDATE USING (
    bucket_id = 'images' AND 
    auth.role() = 'authenticated'
  );

-- Authenticated delete
CREATE POLICY "Allow authenticated users to delete images" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'images' AND 
    auth.role() = 'authenticated'
  );
```

### Storage Policies for PDFs Bucket:
```sql
-- Public read access
CREATE POLICY "Allow public read access to pdfs" ON storage.objects
  FOR SELECT USING (bucket_id = 'pdfs');

-- Authenticated upload
CREATE POLICY "Allow authenticated users to upload pdfs" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'pdfs' AND 
    auth.role() = 'authenticated'
  );

-- Authenticated update
CREATE POLICY "Allow authenticated users to update pdfs" ON storage.objects
  FOR UPDATE USING (
    bucket_id = 'pdfs' AND 
    auth.role() = 'authenticated'
  );

-- Authenticated delete
CREATE POLICY "Allow authenticated users to delete pdfs" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'pdfs' AND 
    auth.role() = 'authenticated'
  );
```

## Troubleshooting

### Still getting 403 errors?
1. Check that you're logged in to the admin panel
2. Verify the storage buckets exist and are public
3. Check that the storage policies are created
4. Try refreshing the page and logging in again

### Files not showing up?
1. Check the browser console for errors
2. Verify the file URLs are being generated correctly
3. Check that the files are actually uploaded in the Storage dashboard
