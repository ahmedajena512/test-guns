# Deployment Guide

## Prerequisites
- GitHub account
- Vercel account (can sign up with GitHub)
- Firebase project with credentials

## Step 1: Environment Variables for Vercel

When deploying to Vercel, you'll need to add these environment variables in the Vercel dashboard:

```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
```

## Step 2: Deploy to Vercel

### Option 1: Vercel CLI (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel
```

### Option 2: Vercel Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Add environment variables in "Environment Variables" section
5. Click "Deploy"

## Step 3: Firebase Configuration for Production

### Update Firebase Security Rules

**Firestore:**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }
    
    match /profiles/{username} {
      allow read: if true;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.username == username;
    }
    
    match /uploads/{uploadId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

**Storage:**
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && request.resource.size < 10 * 1024 * 1024;
    }
  }
}
```

### Add Authorized Domain in Firebase
1. Go to Firebase Console → Authentication → Settings → Authorized domains
2. Add your Vercel domain (e.g., `your-app.vercel.app`)

## Step 4: Post-Deployment Checklist

- [ ] Test user registration
- [ ] Test login
- [ ] Test profile viewing (visit `/username`)
- [ ] Verify Firebase Authentication works
- [ ] Verify Firestore reads/writes work
- [ ] Check that uploads to Firebase Storage work
- [ ] Test responsive design on mobile

## Vercel Deployment Configuration

Vercel should auto-detect Next.js settings, but here's the config:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "framework": "nextjs",
  "installCommand": "npm install"
}
```

## Custom Domain (Optional)

To add a custom domain:
1. Go to Vercel project → Settings → Domains
2. Add your domain
3. Update DNS records as instructed
4. Update Firebase authorized domains
5. Update `NEXT_PUBLIC_APP_URL` environment variable

## Troubleshooting

### Build Fails
- Check all environment variables are set
- Verify TypeScript compiles locally with `npm run build`
- Check build logs in Vercel dashboard

### Firebase Errors
- Verify all Firebase credentials are correct
- Check Firebase security rules
- Ensure authorized domains include your Vercel domain

### Runtime Errors
- Check Vercel function logs
- Verify environment variables in production
- Test locally with production build: `npm run build && npm start`

---

**Note**: Remember to never commit `.env.local` to Git. All Firebase credentials should only be in Vercel environment variables.
