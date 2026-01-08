# Lumaro Global - Corporate Gifting Website

A premium corporate gifting platform built with Next.js, React, Tailwind CSS, and Instant DB.

## 🎨 Theme Colors

- **Orange**: Primary accent color (#f97316)
- **Yellow**: Secondary accent color (#eab308)
- **Brown**: Base/brand color (#3a2818)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- An Instant DB account (sign up at [instant.dev](https://instant.dev))

### Installation

1. Clone the repository (or navigate to the project directory)

2. Install dependencies:
```bash
npm install
```

3. Setup Instant DB:
```bash
npx instant-cli init
```
This will create your Instant DB app and generate the necessary configuration.

4. Create a `.env.local` file in the root directory:
```bash
cp .env.example .env.local
```

5. Add your Instant DB App ID to `.env.local`:
```
NEXT_PUBLIC_INSTANT_APP_ID=your_app_id_here
```

6. Run the development server:
```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
lumaro-global/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles & theme
├── components/            # React components
│   ├── Navbar.tsx        # Navigation bar
│   ├── Hero.tsx          # Hero section
│   ├── Features.tsx      # Features showcase
│   ├── Services.tsx      # Services section
│   ├── Occasions.tsx     # Occasions calendar
│   ├── Contact.tsx       # Contact form
│   └── Footer.tsx        # Footer
├── lib/                  # Utilities and configs
│   └── db.ts            # Instant DB configuration
├── public/              # Static assets
│   ├── logo.svg        # Company logo
│   └── images/         # Image assets
└── package.json        # Dependencies
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Key Features

- **On-Time Delivery**: Guaranteed timely delivery
- **Premium Quality**: High-quality curated gifts
- **Every Occasion**: Coverage for all calendar events
- **Employee Appreciation**: Thoughtful team recognition
- **Milestone Celebrations**: Achievement commemorations
- **Joining Kits**: Comprehensive onboarding packages

## 📝 Development Guidelines

### Component Development

1. **Component Location**: Place all reusable components in the `components/` directory
2. **TypeScript**: Use TypeScript for all new components
3. **Styling**: Use Tailwind CSS utility classes
4. **Naming**: Use PascalCase for component files (e.g., `Hero.tsx`)

### Styling Guidelines

1. **Theme Colors**: Use the predefined orange, yellow, and brown color palette from `globals.css`
2. **Responsive Design**: Always design mobile-first using Tailwind breakpoints
3. **Accessibility**: Ensure proper contrast ratios (WCAG AA minimum)
4. **Consistency**: Follow the existing design patterns

### Code Quality

1. **TypeScript**: Enable strict mode (already configured)
2. **Linting**: Run `npm run lint` before committing
3. **Formatting**: Use consistent formatting (consider adding Prettier)
4. **Comments**: Add comments for complex logic

### Database (Instant DB)

1. **Schema**: Update `lib/db.ts` when adding new data models
2. **Queries**: Use Instant DB's query API for data fetching
3. **Mutations**: Use Instant DB's mutation API for data updates
4. **Real-time**: Leverage Instant DB's real-time subscriptions when needed

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository in Vercel
3. Add environment variables (especially `NEXT_PUBLIC_INSTANT_APP_ID`)
4. Deploy!

### Other Platforms

1. Build the project: `npm run build`
2. Start the server: `npm run start`
3. Configure environment variables on your hosting platform

## 🔧 Configuration

### Instant DB Setup

1. Visit [instant.dev](https://instant.dev) and create an account
2. Create a new app
3. Copy the App ID to your `.env.local` file
4. Define your schema in the Instant DB dashboard (use `lib/db.ts` as reference)

### Image Optimization

- External images from Unsplash are already configured in `next.config.ts`
- Add more domains in `next.config.ts` if needed
- Use Next.js `Image` component for local images when possible

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Instant DB Documentation](https://instant.dev/docs)
- [React Documentation](https://react.dev)

## 📄 License

Private - All rights reserved © Lumaro Global

## 🤝 Support

For questions or support, contact: info@lumaroglobal.com

---

**Lumaro Global** - Where Value Meets Vision
# Lumaro-Global
