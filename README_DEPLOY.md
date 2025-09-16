
# Deploying the Frontend to Vercel (Quick)

1. Create a GitHub repository and push the `frontend` folder.
2. In Vercel, create a new project and import your GitHub repo.
3. Set environment variables in Vercel:
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
   - SUPABASE_SERVICE_ROLE_KEY
   - TELEBIRR_SECRET
4. Click Deploy.
5. After deploy, visit your site and use the Admin page to create sectors and pools.

Notes:
- For SMS/OTP, enable Supabase Auth with Phone provider or use external SMS.
- Replace the placeholder payment logic with Telebirr webhook handler in `/api/telebirr-webhook.js`.
