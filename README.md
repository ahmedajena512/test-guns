# guns.lol Clone

A complete, production-ready link-in-bio platform inspired by guns.lol, built with Next.js 14, Firebase, and modern web technologies.

## 🚀 Features

- **Dark Aesthetic Design** - Glassmorphism, neon accents, smooth animations
- **Firebase Backend** - Authentication, Firestore, Storage
- **Real-time Editing** - Zustand-powered state management with instant preview
- **Extensive Customization** - Backgrounds, colors, fonts, effects, and more
- **Premium Feature System** - Gated features for monetization
- **TypeScript** - Full type safety throughout the application

## 📋 Prerequisites

- Node.js 20 or higher
- npm or yarn
- Firebase account

## 🛠️ Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Firebase

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable the following services:
   - **Authentication** → Email/Password provider
   - **Firestore Database** → Create database in production mode
   - **Storage** → Create default bucket

3. Get your Firebase configuration:
   - Project Settings → General → Your apps → Web app
   - Copy the config values

4. Create `.env.local` in the root directory:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Set Up Firestore Security Rules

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

### 4. Set Up Storage Security Rules

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
solar-meteor/
├── app/
│   ├── (auth)/              # Authentication pages
│   │   ├── login/
│   │   └── register/
│   ├── (dashboard)/         # Protected dashboard routes
│   │   └── manage/
│   ├── [username]/          # Dynamic profile pages
│   ├── upload/              # Image upload
│   └── api/                 # API routes
├── components/
│   ├── profile/             # Profile display components
│   ├── effects/             # Visual effects
│   ├── media/               # Audio player, Discord card
│   └── dashboard/           # Dashboard/CMS components
├── lib/
│   ├── firebase/            # Firebase config and helpers
│   ├── hooks/               # React hooks
│   ├── store/               # Zustand state management
│   ├── types/               # TypeScript definitions
│   └── utils/               # Utility functions
└── public/
    ├── badges/              # Badge SVG icons
    └── cursors/             # Custom cursor images
```

## 🎨 Customization Options

### Profile Customization
- **Overlay**: Click-to-enter screen with custom text and background
- **Backgrounds**: Solid colors, gradients, images, videos
- **Card Styling**: Opacity, glass effect, glow, shadows, rounded corners
- **Typography**: Custom fonts, gradient text, shadows
- **Profile Picture**: Shape options, spinning animation
- **Bio**: Normal or typewriter effect (premium)
- **Social Links**: Multiple platforms with hover effects

### Visual Effects
- Particle systems (rain, snow)
- CRT scanlines (premium)
- Custom cursors & trails (premium)
- Vignette and filters

### Premium Features
- Video backgrounds
- Custom font uploads
- Typewriter bio effect
- Advanced screen effects
- Custom cursors
- Multi-page tabs
- Branding removal

## 🔑 Routes

- `/` - Homepage
- `/login` - User login
- `/register` - User registration
- `/manage` - Dashboard (protected)
- `/[username]` - Public profile page
- `/upload` - Image host (protected)

## 🧪 Testing

1. **Register a User**
   - Go to `/register`
   - Create account with unique username

2. **View Profile**
   - Visit `/[your-username]`
   - See default profile

3. **Edit Profile** (Dashboard coming soon)
   - Go to `/manage`
   - Real-time editing interface

## 📦 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Firebase (Auth, Firestore, Storage)
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Icons**: React Icons

## 🚧 Development Status

### ✅ Completed
- Project infrastructure & configuration
- Firebase backend integration
- Authentication system (register, login)
- Profile display system
- Core components (overlay, background, profile card, etc.)
- Type system & state management

### 🔄 In Progress
- Dashboard/CMS for editing profiles
- Visual effects system
- Image host feature

### 📝 Planned
- Discord integration
- SEO & metadata customization
- Premium payment integration

## 📝 License

MIT

## 🤝 Contributing

Contributions welcome! Please read our contribution guidelines first.

---

Built with ❤️ using Next.js and Firebase
