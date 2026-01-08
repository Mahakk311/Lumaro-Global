# Lumaro Global - Setup Guide

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Setup Instant DB**
   ```bash
   npx instant-cli init
   ```
   This will:
   - Create an Instant DB account if you don't have one
   - Create a new app
   - Generate configuration files
   - Provide you with an App ID

3. **Configure Environment Variables**
   ```bash
   cp .env.example .env.local
   ```
   Then edit `.env.local` and add your Instant DB App ID:
   ```
   NEXT_PUBLIC_INSTANT_APP_ID=your_app_id_here
   ```

4. **Configure Instant DB Schema**
   - Go to your Instant DB dashboard at https://instant.dev
   - Navigate to your app's schema section
   - Add the following tables based on `lib/db.ts`:
     - `inquiries` - Contact form submissions
     - `orders` - Customer orders (optional for future)
     - `catalog` - Product catalog (optional for future)

5. **Run Development Server**
   ```bash
   npm run dev
   ```

6. **Open in Browser**
   Navigate to http://localhost:3000

## Instant DB Schema Setup

### Inquiries Table
```javascript
{
  id: "id",           // Auto-generated
  name: "string",     // Required
  email: "string",    // Required
  company: "string",  // Optional
  phone: "string",    // Optional
  message: "string",  // Required
  createdAt: "number", // Timestamp
  status: "string"    // "new", "contacted", "resolved"
}
```

### Orders Table (Optional)
```javascript
{
  id: "id",
  companyId: "id",
  occasion: "string",
  deliveryDate: "number",
  items: "json",
  status: "string",
  createdAt: "number"
}
```

### Catalog Table (Optional)
```javascript
{
  id: "id",
  name: "string",
  description: "string",
  category: "string",
  price: "number",
  imageUrl: "string",
  available: "boolean"
}
```

## Enabling Instant DB Integration

Once Instant DB is configured, uncomment the imports in `components/Contact.tsx`:

```typescript
import { useInstant } from "@/lib/db";
```

Then update the `handleSubmit` function to use Instant DB:

```typescript
const { db } = useInstant();

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);
  
  await db.transact(
    db.tx.inquiries[db.id()].update({
      name: formData.name,
      email: formData.email,
      company: formData.company || "",
      phone: formData.phone || "",
      message: formData.message,
      createdAt: Date.now(),
      status: "new",
    })
  );
  
  // Handle success...
};
```

## Customization

### Colors
Edit `app/globals.css` to customize the theme colors.

### Logo
Replace `public/logo.svg` with your custom logo (maintain SVG format for best quality).

### Content
- Update company information in `components/Footer.tsx` and `components/Contact.tsx`
- Modify service offerings in `components/Services.tsx`
- Adjust features in `components/Features.tsx`

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variable: `NEXT_PUBLIC_INSTANT_APP_ID`
4. Deploy

### Other Platforms
1. Build: `npm run build`
2. Start: `npm run start`
3. Configure environment variables on your hosting platform

## Troubleshooting

### Instant DB Not Working
- Verify `NEXT_PUBLIC_INSTANT_APP_ID` is set in `.env.local`
- Check that schema is configured in Instant DB dashboard
- Ensure you're using the latest version of `@instantdb/react`

### Images Not Loading
- Check `next.config.ts` for Unsplash domain configuration
- Verify image URLs are correct
- Check browser console for CORS errors

### Build Errors
- Run `npm run lint` to check for errors
- Ensure all dependencies are installed: `npm install`
- Clear `.next` folder and rebuild: `rm -rf .next && npm run build`

## Support

For issues or questions:
- Check the [README.md](./README.md)
- Review [Next.js Documentation](https://nextjs.org/docs)
- Review [Instant DB Documentation](https://instant.dev/docs)
