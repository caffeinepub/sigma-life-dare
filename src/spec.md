# RealLife Dare   Truth or Dare Web Application

## Overview
A safe, free real-world Truth or Dare web application that promotes positive actions and personal growth. The app works offline and focuses on performance and user safety.

## Core Features

### Truth or Dare Generator
- Two main buttons: "Truth" and "Dare" for instant content generation
- Pre-moderated content only, no user-generated content
- Six categories: Confidence, Social, Self-reflection, Productivity, Kindness, Fun
- All content designed to be positive, safe, inclusive, and mentally healthy

### Difficulty Levels
- Three levels: Easy, Medium, Hard (all maintaining safety standards)
- Manual difficulty selection available to users
- Content scales appropriately with selected difficulty

### Completion Tracking
- Optional "Done" confirmation button for completed challenges
- Optional short text reflection field for user thoughts
- No mandatory photo, video, or public sharing requirements

### Daily Challenge Mode
- One special daily dare presented to users
- Encourages regular engagement without pressure mechanisms

### Content Categories
The backend stores pre-moderated truths and dares organized by:
- Category (Confidence, Social, Self-reflection, Productivity, Kindness, Fun)
- Difficulty level (Easy, Medium, Hard)
- Content type (Truth or Dare)

### Offline Support
- Content cached locally for offline functionality
- App remains fully functional without internet connection

### Admin Panel
- Secure admin panel accessible at `/admin` route
- Authentication required for admin access only
- Responsive dashboard displaying key metrics:
  - Total users count
  - Total revenue amount
  - Revenue per user calculation (Total revenue ÷ total users)
- Visual cards layout for each metric with clean design
- Real-time statistics fetched from backend APIs

## Backend Data Storage
- Pre-moderated truth and dare content with categories and difficulty levels
- Daily challenge content that rotates regularly
- Content filtering and safety validation rules
- User count tracking data
- Revenue tracking data
- Admin authentication credentials

## Backend Operations
- Serve truth and dare content based on category and difficulty filters
- Provide daily challenge content
- Content moderation and safety validation
- Handle content reporting functionality
- Admin authentication and session management
- Track and store user count metrics
- Track and store revenue data
- Provide API endpoints for admin dashboard statistics
- Calculate revenue per user metrics

## User Interface
- Mobile-first responsive design
- Minimalist layout with central Truth/Dare buttons
- Dark and light mode support
- Large, readable fonts and smooth animations
- "Done", "Next", and difficulty selection controls
- Clear cache/reset option for local data
- Admin panel with responsive dashboard layout
- Visual metric cards for statistics display

## Safety Features
- Content filter enforcing non-violent, non-sexual, non-abusive prompts
- "Report issue" button on every screen
- Safety disclaimer prominently displayed
- Guest mode only - no login required for main app
- All user data stored locally only
- Secure admin authentication for admin panel access

## Performance Requirements
- Instant load time under 2 seconds
- Optimized for low RAM devices
- Graceful error handling across all screens
- Button debouncing to prevent crashes
- Stable operation during backgrounding, rotation, and network loss
