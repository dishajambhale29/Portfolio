# Disha — Developer Portfolio

A modern, responsive developer portfolio built with **React.js (Vite)**, **Tailwind CSS v4**, **Framer Motion**, **Lucide React**, **Sonner**, and **EmailJS**.

## Getting Started

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run lint
npm run build
npm run preview
```

## Configuration

### 1. Personal Details & Social Links
Update `src/data/profile.js`:
- `email`: Your real email address (until set, a labeled placeholder is shown)
- `github`: Your GitHub profile URL
- `linkedin`: Your LinkedIn profile URL
- `resume`: Defaults to `/resume.pdf` — place your resume PDF at `public/resume.pdf`

### 2. Project Links
Update `src/data/projects.js` with your real `liveUrl` and `githubUrl` values. Empty links display an informational toast instead of opening a broken page.

### 3. Contact Service (WhatsApp & EmailJS)
Copy `.env.example` to `.env` and configure WhatsApp and/or EmailJS:

```env
# Digits only with country code (example: 919876543210)
VITE_WHATSAPP_NUMBER=

# Optional EmailJS fallback
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

- **WhatsApp**: You can set `VITE_WHATSAPP_NUMBER` in `.env` or `whatsapp` in `src/data/profile.js`. The form validates all fields and opens WhatsApp (`https://wa.me/...`) with the formatted message pre-filled.
- **EmailJS**: The template receives `from_name`, `from_email`, `subject`, `message`, and `to_name`. Unconfigured services show a clear notification instead of a fake success message.
