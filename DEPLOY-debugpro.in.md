# Deploy debugpro.in to Netlify

## Step-by-Step Instructions

### 1. Deploy to Netlify

**Option A: Drag & Drop (Fastest)**
1. Go to https://app.netlify.com/drop
2. Drag your entire `debugpro-site` folder onto the page
3. Wait for deployment (takes ~30 seconds)
4. You'll get a URL like `random-name-123.netlify.app`

**Option B: Using Netlify CLI**
```bash
npm install -g netlify-cli
cd /Users/aryanbali/debugpro-site
netlify deploy --prod
```

### 2. Connect Your Domain (debugpro.in)

1. In Netlify dashboard, go to your site
2. Click **Site settings** → **Domain management**
3. Click **Add custom domain**
4. Enter: `debugpro.in`
5. Netlify will also add `www.debugpro.in` automatically

### 3. Configure DNS at Your Domain Registrar

Go to where you bought `debugpro.in` (GoDaddy, Namecheap, etc.) and add these DNS records:

**For the root domain (debugpro.in):**
- **Type:** A Record
- **Name:** @ (or leave blank)
- **Value:** `75.2.60.5` (Netlify's IP - this may change, check Netlify dashboard for current IP)

**OR use CNAME (easier, but some registrars don't support CNAME on root):**
- **Type:** CNAME Record  
- **Name:** @ (or leave blank)
- **Value:** `your-site-name.netlify.app` (the Netlify URL you got)

**For www subdomain (www.debugpro.in):**
- **Type:** CNAME Record
- **Name:** www
- **Value:** `your-site-name.netlify.app`

### 4. Wait for DNS Propagation

- DNS changes can take 5 minutes to 48 hours (usually 15-30 minutes)
- Netlify will automatically provision SSL certificate (HTTPS)
- You'll see a green checkmark when DNS is configured correctly

### 5. Verify Everything Works

- Visit `https://debugpro.in` (should redirect to HTTPS automatically)
- Visit `https://www.debugpro.in` (should also work)

---

## Alternative: Vercel Deployment

If you prefer Vercel:

1. Install: `npm i -g vercel`
2. Run: `vercel` in your project folder
3. Follow prompts
4. Add domain: Project Settings → Domains → Add `debugpro.in`
5. Configure DNS as instructed by Vercel

---

## Need Help?

- Netlify DNS docs: https://docs.netlify.com/domains-https/custom-domains/configure-external-dns/
- Check DNS propagation: https://www.whatsmydns.net/
