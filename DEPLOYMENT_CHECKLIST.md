# Deployment Checklist - Кыргыз Экспорт

## Pre-deployment ✅

- [ ] Run `npm install` to ensure all dependencies are installed
- [ ] Run `npm run lint` to check for code issues
- [ ] Run `npm run build` to create production build
- [ ] Test the build locally with `npm run preview`
- [ ] Check all routes work correctly
- [ ] Test responsive design on different screen sizes
- [ ] Verify all images and assets load properly
- [ ] Check forms and interactive elements

## Build Process 📦

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build for production:**
   ```bash
   npm run build
   ```

3. **Test build locally:**
   ```bash
   npm run preview
   ```

## Files to Upload 📁

Upload the entire `dist/` folder to your server:
- `dist/index.html` - Main HTML file
- `dist/assets/` - CSS, JS, and other assets
- `dist/public/` - Static files (images, icons, etc.)

## Server Configuration 🖥️

### Apache (.htaccess)
- ✅ `.htaccess` file is included in `public/` folder
- ✅ URL rewriting for SPA routing
- ✅ Gzip compression enabled
- ✅ Cache headers configured
- ✅ Security headers added

### Nginx
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

## SEO Optimization 🔍

- ✅ Meta tags configured in `index.html`
- ✅ Open Graph tags for social media
- ✅ Twitter Card meta tags
- ✅ `robots.txt` file created
- ✅ `sitemap.xml` file created
- ✅ Canonical URLs set
- ✅ Semantic HTML structure

## Performance ⚡

- ✅ Code splitting configured in `vite.config.ts`
- ✅ Asset optimization enabled
- ✅ Gzip compression configured
- ✅ Browser caching headers set
- ✅ Images optimized for web

## Security 🔒

- ✅ Security headers configured
- ✅ XSS protection enabled
- ✅ Content Type Options set
- ✅ Frame options set to DENY
- ✅ Referrer policy configured

## Testing Checklist 🧪

### Functionality Tests
- [ ] All navigation links work
- [ ] Forms submit correctly
- [ ] Search functionality works
- [ ] Responsive design works on mobile/tablet/desktop
- [ ] Images load properly
- [ ] Videos play correctly
- [ ] Download links work

### Performance Tests
- [ ] Page load time < 3 seconds
- [ ] Lighthouse score > 90
- [ ] Mobile speed test passed
- [ ] Core Web Vitals within thresholds

### SEO Tests
- [ ] Meta titles and descriptions present
- [ ] Open Graph tags work
- [ ] Structured data valid
- [ ] Sitemap accessible
- [ ] Robots.txt accessible

### Cross-browser Tests
- [ ] Chrome (latest version)
- [ ] Firefox (latest version)
- [ ] Safari (latest version)
- [ ] Edge (latest version)

## Post-deployment 🚀

- [ ] Test live site functionality
- [ ] Check Google Search Console
- [ ] Monitor analytics
- [ ] Check for 404 errors
- [ ] Verify SSL certificate (if using HTTPS)
- [ ] Test contact forms
- [ ] Monitor site performance

## Monitoring 📊

Set up monitoring for:
- Site uptime
- Page load times
- Error rates
- User analytics
- Search engine rankings

## Backup 💾

- [ ] Backup source code
- [ ] Backup build configuration
- [ ] Document deployment process
- [ ] Keep changelog of deployments

## Emergency Rollback 🔄

If issues occur:
1. Keep previous build backup
2. Have rollback script ready
3. Monitor error logs
4. Communicate with users if needed

## Contact Information 📞

For deployment issues:
- Technical support: tech@kyrgyz-export.kg
- Project manager: pm@kyrgyz-export.kg
- Emergency: +996 XXX XXX XXX

---

**Last Updated:** 2026-03-11
**Version:** 1.0.0
