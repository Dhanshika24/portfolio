Engineering Notes
1. Initial Setup
The project was initialized using Vite with React and TypeScript.
Tailwind CSS was added manually and configured for utility based styling.
2. Issues Faced
Tailwind Not Applying
Tailwind classes were not being detected initially.
The issue was caused by incorrect configuration and running the server from the wrong directory.
Fix:
Updated tailwind.config.js content paths
Ensured index.css included Tailwind directives
Restarted server from correct project folder
Folder Path Confusion
The development server was initially started from the wrong directory level.
Fix:
Navigated to MyPortfolio\portfolio before running npm commands
Anchor Scroll Issue
The "View My Work" button did not scroll to the About section.
Fix:
Added id="about" to About section
Replaced button with anchor tag using href="#about"
3. Production Verification
Before deployment:
Ran npm run build
Ran npm run preview
Verified layout, navigation, and responsiveness
4. Key Learnings
Always confirm working directory before running commands
Test production build before pushing to GitHub
Debug step by step instead of randomly changing files
Documentation improves clarity and confidence