# Contributing to AI Merit Badge Games

Thank you for your interest in contributing! This project helps Scouts BSA learn about AI through interactive games.

## Getting Started

1. **Fork and clone** the repository
2. **Install dependencies**: `npm install`
3. **Start the dev server**: `npm run dev`
4. Open [http://localhost:5173](http://localhost:5173) in your browser

## How to Contribute

### Reporting Bugs

Open an issue using the bug report template. Include steps to reproduce, expected vs. actual behavior, and your environment (browser, OS).

### Suggesting Features

Open an issue using the feature request template. Describe the feature and how it would support merit badge instruction.

### Submitting Changes

1. Create a branch from `main` (e.g., `fix/typo-in-scenario`, `feature/new-game-mode`)
2. Make your changes
3. Run `npm run build` to ensure the project builds
4. Open a pull request with a clear description of the change

## Adding or Updating Scenarios

**Do not edit files in `notes/`.** The content there is copyrighted by Scouting America and is used solely to support merit badge instruction. Contributors should not modify that material.

Add new scenarios directly to the data files used by the app:

| Game | Data file |
|------|-----------|
| AI or Not | `src/data/scenarios.js` |
| What Would You Do | `src/data/whatWouldYouDo.json` |

**AI or Not** — Add new scenario objects to the `scenarios` array in `src/data/scenarios.js`. Each scenario needs: `id`, `title`, `description`, `answer` (`"ai"` or `"not-ai"`), `explanation`, `discuss`, `scoutConnection` (string or `null`), and `followUpQuestions` (array of strings). Follow the structure of existing entries.

**What Would You Do** — Add new scenario objects to the `scenarios` array in `src/data/whatWouldYouDo.json`. Each scenario needs: `id`, `title`, `description`, `keyConsiderations` (array of `{ "section": "...", "items": ["..."] }`), `scoutLawConnections` (array of strings), and `discussionQuestions` (array of strings). Follow the structure of existing entries.

## Code Style

- Use existing patterns in the codebase
- Follow the project's formatting (Tailwind for styles, JSX for components)

## Questions?

Open an issue or discussion and we'll do our best to help.
