# Eliakim Luxury Safari: Vercel deployment

This is the Vite + React website source exported from AppDeploy and prepared for Vercel.

## Deploy
1. Extract this ZIP. The `source` folder contains the project.
2. In Vercel, create a new project and import the extracted project folder (or push the folder to GitHub and import the repository).
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Deploy.

The original AppDeploy AI endpoint is not included in a Vercel static frontend deployment. The chat panel has been changed to a local, rule-based safari information helper. Booking enquiries continue to use the website form, email and WhatsApp links. No booking is confirmed by the local chat helper.

The project uses Vite 8. Use a Node.js version supported by Vite 8 (Node.js 20.19+ or 22.12+).

Destination imagery update: each destination card now displays a three-photo collage. Images are loaded from Unsplash and require an internet connection.
