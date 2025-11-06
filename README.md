# BuildAR - Next.js Project

B2B SaaS platform voor hekwerkbedrijven met 3D & AR visualisatie.

## 🚀 Quick Start

### 1. Installeer Dependencies

```bash
pnpm install
```

### 2. Environment Variables

Kopieer `.env.example` naar `.env.local`:

```bash
cp .env.example .env.local
```

Vul je Supabase credentials in:
- `NEXT_PUBLIC_SUPABASE_URL` - Je Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Je Supabase anon key
- `SUPABASE_SERVICE_ROLE_KEY` - Je Supabase service role key (server-only!)

### 3. Start Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in je browser.

## 📁 Project Structuur

```
src/
├── app/
│   ├── (auth)/              # Authentication routes (login)
│   ├── (dashboard)/         # Protected dashboard routes
│   ├── api/                 # API routes
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/
│   ├── ui/                  # Reusable UI components
│   ├── auth/                # Auth-specific components
│   └── dashboard/           # Dashboard components
├── lib/
│   ├── supabase/           # Supabase clients & types
│   └── utils.ts            # Utility functions
├── hooks/                   # Custom React hooks
└── middleware.ts           # Auth middleware
```

## 🔐 Authentication

Login credentials (test account):
- Email: `jan@hekpro.nl`
- Password: [het wachtwoord dat je in Supabase hebt ingesteld]

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **UI Components:** Custom components met Radix UI patterns

## 📝 Available Scripts

```bash
# Development
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Lint code
pnpm lint

# Type check
pnpm type-check
```

## 🔧 Features

### Implemented ✅
- [x] Authentication (login/logout)
- [x] Protected routes
- [x] Dashboard met statistieken
- [x] Database queries met RLS
- [x] Type-safe Supabase client
- [x] Responsive UI met Tailwind

### Coming Soon 🚧
- [ ] Projects CRUD
- [ ] 3D Models library
- [ ] AR viewer met Three.js
- [ ] File uploads (R2/S3)
- [ ] Analytics dashboard
- [ ] User management
- [ ] Stripe integration

## 🐛 Troubleshooting

### Database Connection Error
Check je `.env.local` - zorg dat alle Supabase variabelen correct zijn.

### Authentication Redirect Loop
Clear je browser cookies en probeer opnieuw in te loggen.

### TypeScript Errors
Run `pnpm type-check` om alle type errors te zien.

## 📚 Documentation

- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

## 🎯 Next Steps

1. Test de login functionaliteit
2. Verken het dashboard
3. Begin met het bouwen van de Projects CRUD
4. Voeg 3D model upload toe
5. Implementeer Three.js AR viewer

---

Made with ❤️ for BuildAR
