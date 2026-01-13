# The Daily Grind Server

A simple Express.js web server for The Daily Grind coffee shop.

## Features

- Homepage with welcome message
- Contact page with shop information
- Clean, responsive design
- Express.js backend server

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

3. Visit the website:
   - Homepage: http://localhost:3000
   - Contact: http://localhost:3000/contact

## Project Structure

```
daily-grind-server/
├── package.json
├── server.js
├── public/
│   ├── index.html
│   └── contact.html
└── README.md
```

## Deployment

This project can be deployed to various platforms:

- **GitHub Pages**: Use GitHub Actions to build and deploy
- **Heroku**: Push to Heroku with automatic deployment
- **Vercel**: Connect your GitHub repository for automatic deployments
- **Netlify**: Deploy directly from GitHub

## Development

- `npm start` - Start the production server
- `npm run dev` - Start the development server

## Requirements Met

Project Setup (package.json, dependencies)
File Structure (server.js, public/, HTML files)
Server Configuration (Express app, port listening)
Routing (/ and /contact routes)
Static File Serving (HTML files)
