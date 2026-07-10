# Student Connect

A front-end web project for students to connect, share resources, and stay in touch across campuses — built with plain HTML, CSS, and JavaScript.

## About

Student Connect is a small social platform concept aimed at students who want an easier way to engage with classmates, swap notes, and ask for help outside of lecture hours. It started as a coursework project and grew into a full multi-page site covering the core flow you'd expect from a student community app: landing page, sign up, a feed to post and read updates, a profile page, and an about page with community guidelines.

The design leans on a dark navy and white palette to keep things clean and easy to read, with card-based layouts for features and posts so content doesn't feel cramped.

## Features

- **Home** – hero section introducing the platform, with a quick rundown of what students can expect (engagement, academic partnerships, and community groupchats).
- **About** – explains the purpose of the platform, lists community guidelines, and includes contact details for support.
- **Feed** – a activity feed where students can write a post and see recent posts from others, including an image placeholder for posts with attachments.
- **Sign Up** – a registration form covering name, student number, campus (Durban, Johannesburg, Cape Town, or Distance), email, password, interests, and a short bio, with client-side validation for email format and a 9-digit student number.
- **Profile** – a personal profile page showing bio, interest tags, stats (posts, friends, groups), and recent activity.

## Tech Stack

- HTML5
- CSS3 (custom styling, no framework)
- Vanilla JavaScript for form validation

No backend or database is connected yet — this is a static front-end build, so data isn't actually saved anywhere yet (signing up or posting won't persist after a refresh). I also did receive occasional help from AI for debugging and small fixes.

## Project Structure

├── index.html          # Home page
├── about.html          # About page
├── feed.html           # Activity feed
├── signup.html         # Sign up form
├── profile.html        # User profile
├── style.css           # Site-wide styling
├── script.js           # Sign up form validation
├── StudentConnect.png  # Logo used on the home page
└── profile.jpeg        # Profile picture used on the profile page

## Running It Locally
No build tools or installs needed. Just clone the repo and open `index.html` in your browser:
git clone https://github.com/Lyson-Rampersad/student-connect.git
cd student-connect
open index.html

## Author

Built by Lyson Rampersad.

## License

© 2026 Lyson Rampersad. All rights reserved. This code is not licensed for reuse or distribution.

## Author

Built by **Lyson Rampersad**.
