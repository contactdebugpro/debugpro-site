# Deployment Guide for Debug Pro Website

## Option 1: Netlify (Easiest - Recommended)

### Steps:
1. Go to [netlify.com](https://netlify.com) and sign up (free)
2. Drag and drop your entire project folder onto Netlify's dashboard
3. Your site will be live in seconds with a URL like `your-site.netlify.app`
4. To use your custom domain:
   - Go to Site settings → Domain management
   - Click "Add custom domain"
   - Enter your domain name
   - Follow DNS configuration instructions (add CNAME/A records at your domain registrar)

### Or use Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod
```

---

## Option 2: Vercel (Also Very Easy)

### Steps:
1. Go to [vercel.com](https://vercel.com) and sign up (free)
2. Install Vercel CLI: `npm i -g vercel`
3. Run `vercel` in your project directory
4. Follow the prompts
5. To add custom domain: Project Settings → Domains → Add your domain

---

## Option 3: GitHub Pages (Free, requires Git)

### Steps:
1. Initialize git repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. Create a GitHub repository and push:
   ```bash
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

3. Go to repository Settings → Pages
4. Select branch (main) and folder (root)
5. Your site will be at `username.github.io/repo-name`
6. For custom domain: Add a `CNAME` file with your domain name

---

## Option 4: Traditional Web Hosting (cPanel/FTP)

If you have traditional hosting:
1. Upload all files via FTP/cPanel File Manager
2. Point your domain's A record to the hosting IP
3. Ensure `index.html` is in the root directory

---

## DNS Configuration for Custom Domain

Regardless of which service you choose, you'll need to configure DNS:

- **For Netlify/Vercel**: Add a CNAME record pointing to their provided URL
- **For traditional hosting**: Add an A record pointing to the server IP

Your domain registrar (where you bought the domain) will have DNS settings where you can add these records.

---

## Recommended: Netlify
- Free SSL certificate (HTTPS)
- Automatic deployments
- Easy custom domain setup
- Great performance
- Free tier is very generous
