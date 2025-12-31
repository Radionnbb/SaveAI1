# Phase 2: Authentication Setup Guide

## Overview
This guide will help you complete the Supabase authentication setup for the SaveAI application.

## What's Included ✅

### 1. Supabase Client Configuration
- ✅ Browser client (`lib/supabase/client.ts`)
- ✅ Server client (`lib/supabase/server.ts`)
- ✅ Middleware helper (`lib/supabase/middleware.ts`)

### 2. Authentication Logic
- ✅ Sign in functionality
- ✅ Sign up functionality
- ✅ Sign out functionality
- ✅ Password reset flow
- ✅ Password update functionality
- ✅ User session management

### 3. Middleware Protection
- ✅ Route protection for authenticated pages
- ✅ Session refresh on navigation
- ✅ Automatic redirect to `/auth` for unauthenticated users

### 4. UI Components
- ✅ Enhanced auth page with real Supabase integration
- ✅ Password reset page
- ✅ Forgot password flow
- ✅ Toast notifications for user feedback

## Setup Instructions

### Step 1: Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project"
3. Create a new organization (if you don't have one)
4. Click "New Project"
5. Fill in:
   - **Project name**: saveai (or your preferred name)
   - **Database Password**: Create a strong password (save it!)
   - **Region**: Choose closest to your users
   - **Pricing Plan**: Free tier is fine for development

6. Wait 2-3 minutes for project to be created

### Step 2: Get Your Supabase Credentials

1. In your Supabase dashboard, click on your project
2. Go to **Settings** (gear icon in sidebar) → **API**
3. Copy these values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public** key (under "Project API keys")

### Step 3: Configure Environment Variables

1. Create a `.env.local` file in the project root:
```bash
cp .env.local.example .env.local
```

2. Edit `.env.local` and add your credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Step 4: Set Up Authentication in Supabase

1. In Supabase dashboard, go to **Authentication** → **Providers**
2. Enable **Email** provider (should be enabled by default)
3. Configure email templates (optional):
   - Go to **Authentication** → **Email Templates**
   - Customize "Confirm signup" and "Reset password" templates

### Step 5: Configure Email Settings (Optional but Recommended)

For production, configure a custom SMTP server:
1. Go to **Settings** → **Auth**
2. Scroll to **SMTP Settings**
3. Enable custom SMTP and add your email service credentials

For development, Supabase's built-in email works fine (limited to 3 emails/hour).

### Step 6: Set Up Database Schema (Optional - for user profiles)

Run this SQL in Supabase SQL Editor (**SQL Editor** in sidebar):

```sql
-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view their own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Create trigger to auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, name)
  VALUES (new.id, new.raw_user_meta_data->>'name');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

### Step 7: Install Dependencies

```bash
cd /workspace/extracted_project
pnpm add @supabase/ssr @supabase/supabase-js
```

### Step 8: Test the Authentication

1. Start the development server:
```bash
pnpm run dev
```

2. Navigate to `http://localhost:3000/auth`

3. Test the following flows:
   - ✅ Sign up with a new email
   - ✅ Check your email for verification link
   - ✅ Sign in with your credentials
   - ✅ Test "Forgot password" flow
   - ✅ Try accessing `/search` (should redirect if not logged in)
   - ✅ Sign out

## File Structure

```
/workspace/extracted_project/
├── lib/
│   ├── supabase/
│   │   ├── client.ts          # Browser client
│   │   ├── server.ts          # Server client
│   │   └── middleware.ts      # Middleware helper
│   └── auth/
│       └── actions.ts         # Server actions for auth
├── app/
│   ├── auth/
│   │   ├── page.tsx           # Sign in/up page
│   │   └── reset-password/
│   │       └── page.tsx       # Password reset page
│   └── api/
│       └── auth/
│           └── reset-password/
│               └── route.ts   # Password reset API
├── middleware.ts              # Next.js middleware
└── .env.local                 # Environment variables (create this)
```

## Features Implemented

### ✅ Authentication Features
- Email/password sign up
- Email/password sign in
- Sign out
- Password reset via email
- Email verification
- Session management
- Protected routes

### ✅ Security Features
- Row Level Security (RLS) ready
- Secure cookie handling
- CSRF protection via Supabase
- Automatic session refresh
- Server-side session validation

### ✅ User Experience
- Toast notifications for all actions
- Loading states
- Error handling
- Password validation
- Responsive design

## Troubleshooting

### Issue: "Invalid API key"
- Double-check your `.env.local` file
- Make sure you copied the **anon public** key, not the service role key
- Restart your dev server after changing `.env.local`

### Issue: "Email not sent"
- Check Supabase email rate limits (3/hour on free tier)
- Verify email provider is enabled in Supabase dashboard
- Check spam folder

### Issue: "User not redirected after login"
- Clear browser cookies
- Check middleware configuration
- Verify `NEXT_PUBLIC_SITE_URL` is correct

### Issue: "Session not persisting"
- Check browser cookie settings
- Verify middleware is running
- Check for console errors

## Next Steps

After completing Phase 2, you should have:
- ✅ Working authentication system
- ✅ Protected routes
- ✅ User session management
- ✅ Password reset functionality

You can now proceed to:
- Add user profile management
- Implement user-specific features
- Add social authentication (Google, GitHub, etc.)
- Set up database tables with RLS policies

## Support

If you encounter issues:
1. Check the [Supabase Documentation](https://supabase.com/docs/guides/auth)
2. Review the [Next.js App Router guide](https://supabase.com/docs/guides/auth/server-side/nextjs)
3. Check browser console for errors
4. Verify all environment variables are set correctly