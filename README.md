# Question Bank Initiative - Web App

A single-page Next.js web application for the Question Bank mentorship program.

## Features

- **Introduction Section**: Overview of the Question Bank initiative
- **Team Section**: Dynamically displays team members from a JSON file
- **Top Responder Dashboard**: Shows the current week's top responder with streak badges
- **Anonymous Message Submission**: Form that submits to Google Forms

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Configuration

### Updating Team Data

Edit `data/team-data.json` to update:
- Team members (name, department, level, picture)
- Top responder information (name, picture, week, streak)

### Setting Up Google Form Integration

1. Create a Google Form with a text field for messages
2. Open the form in edit mode and inspect the form field to find the entry ID (e.g., `entry.123456789`)
3. Open `components/MessageSubmission.tsx`
4. Replace `GOOGLE_FORM_ACTION` with your form's submission URL
5. Replace `ENTRY_IDS.message` with your form field's entry ID

### Adding Team Member Images

Place team member images in the `public/images/team/` directory and reference them in `team-data.json`.

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles
├── components/
│   ├── TeamSection.tsx     # Team members display
│   ├── TopResponderDashboard.tsx  # Top responder display
│   └── MessageSubmission.tsx      # Message form
├── data/
│   └── team-data.json      # Team and top responder data
└── public/
    └── images/             # Static images
```

## Build for Production

```bash
npm run build
npm start
```

## Technologies

- Next.js 14
- React 18
- TypeScript
- TailwindCSS

