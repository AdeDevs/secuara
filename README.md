# Secuara - Cyber Security Consulting Services

## Overview
Secuara is a web application serving as the primary digital presence for a professional cyber security consulting firm. It showcases compliance expertise, consulting services, industry-specific solutions, and case studies. The platform is designed to provide potential clients with clear, accessible information regarding security posture assessments, compliance standards (such as SOC 2, ISO 27001, and CMMC), and lead engagement.

## Technical Stack
This project is built using modern web development standards and a robust technology stack to ensure high performance and maintainability:

* **Framework:** React 19 (TypeScript)
* **Build Tool:** Vite 6
* **Styling:** Tailwind CSS 4
* **Animations:** Motion (Framer Motion)
* **Icons:** Lucide React
* **Backend Integration Capabilities:** Express and GenAI SDK included for potential server-side operations and AI enhancements.

## Project Structure
* `src/components/` - Contains the modular React components that construct the user interface (e.g., HomeView, ServicesView, Navigation).
* `src/types.ts` - Shared TypeScript interfaces and type definitions used across the application to ensure strict typing.

## Getting Started

To run this application locally, ensure you have Node.js installed, then follow these steps:

1. Install the dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to the address provided in your terminal (typically `http://localhost:3000`).

## Build for Production
To build the application for deployment into a production environment, run the following command. The resulting static assets will be output to the `dist` directory.

   ```bash
   npm run build
   ```

## Code Quality
To verify the TypeScript codebase for any type errors or issues, you can run the linter:

   ```bash
   npm run lint
   ```

## License
Private and confidential. All rights reserved.
