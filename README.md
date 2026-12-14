# Riwayat × Jazbaat

The official festival website for **Riwayat × Jazbaat**, the annual cultural fest collaboration at IIITDM Jabalpur. Riwayat represents the Sanskriti of IIITDMJ, and Jazbaat is the institute's Dramatics Society.

The site brings festival information into one place: visitors can explore events, read competition details and rules, and find registration links.

> **Festival reach:** The website had 500+ unique visitors during the fest.

## Why this was built

The website was built to give festival attendees and participants a clear, engaging online home for Riwayat × Jazbaat. Instead of relying only on scattered announcements, visitors can use the site to:

- Discover the festival's events and performance categories.
- Check event details, schedules, rules, and eligibility.
- Find registration links and event contacts.
- Browse festival imagery and highlights.

## What's included

- **Home page:** Festival introduction, countdown, announcements, and links to events and registration.
- **Events:** Details for Nukkad Natak (*Sahi Aur Galat*), Filmy Night (IIIT's Got Talent and Filmy Cosplay), and Antarang (Monoact Competition).
- **Registration:** Registration calls to action connected.
- **Gallery:** A categorized image gallery with a keyboard-accessible lightbox.
- **Responsive visual design:** Animated page elements, event carousels, an interactive background, and mobile navigation.

The gallery route is implemented, though its link is currently commented out in the main navigation.

## Tech stack

- **React 19** for the component-based user interface.
- **Vite 8** for local development and production builds.
- **React Router 7** for client-side page navigation.
- **Tailwind CSS 3** with PostCSS and Autoprefixer for styling.
- **Framer Motion** for animations and transitions.
- **tsParticles** for the particle background.
- **Lucide React** for icons.
- **JavaScript (ES modules)** for application code.

## Run locally

### Requirements

- Node.js **20.19+** or **22.12+**
- npm

### Start the development server

```bash
git clone <repository-url>
cd <repository-directory>
npm ci
npm run dev