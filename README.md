# محلك (Mahallk) - بوابة تجار جرجا الرقمية

Landing page for the "Mahallk" local e-commerce platform focusing on shop owners in Girga, Sohag, Egypt.

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS + Radix UI (Shadcn)
- **Language:** Arabic (RTL support)
- **Typography:** Cairo (Google Fonts)
- **Icons:** Lucide React

## Configuration
The following constants are defined in `src/lib/constants.ts`:
- `PRIMARY_SIGNUP_URL`: URL to the main signup page (m7lk.com).
- `LEADS_API_URL`: Endpoint for the interest form.
- `CONTACT_EMAIL`: Official support email.

## Deployment to Firebase
The project is configured for Firebase Hosting.

### Steps:
1. Build the project:
   ```bash
   npm run build
   ```
2. Initialize Firebase (if not already):
   ```bash
   firebase init
   ```
3. Deploy:
   ```bash
   firebase deploy
   ```

Note: This project uses `apphosting.yaml` for Next.js 15 App Router compatibility on Firebase App Hosting.

## Lead Generation
The interest form captures potential seller leads and attempts to POST them to `LEADS_API_URL`. If the request fails, it provides clear fallbacks to WhatsApp and Email to ensure no leads are lost.