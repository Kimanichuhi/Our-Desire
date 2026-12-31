# OUR DESIRE LTD website

React site built with Vite and Tailwind CSS.

## Run it

Requires a current version of Node.js.

```
npm install
npm run dev      # local preview while editing
npm run build    # creates the finished site in dist/
npm run preview  # serves the finished build locally
```

## Update the content

| To change | Edit |
| --- | --- |
| Phones, email, address, logo, social links | `src/config/company.js` |
| Services | `src/config/services.js` |
| Core values, "why choose us" text, photos | `src/config/content.js` |
| Page addresses, tab titles, search descriptions | `src/config/routes.js` |
| Other page text | `src/pages/` |

For the logo, put the file in `public/` (for example `public/logo.png`) and set
`logo: '/logo.png'` in `src/config/company.js`.

Changes appear on the live site after it is rebuilt and redeployed.

## Deploy

Build command: `npm run build`. Output folder: `dist`.

Each page has its own address, so the host must serve `index.html` for unknown paths.
This is set up for Netlify and Cloudflare Pages (`public/_redirects`) and Vercel
(`vercel.json`). Other hosts need an equivalent rule.

Link previews (WhatsApp, Facebook) and the sitemap for Google need the site's full address. Netlify, Vercel and
Cloudflare Pages provide one automatically. If you use your own domain or another host, set
`SITE_URL` in `vite.config.js`.

## Forms

The quotation and enquiry forms prepare a message that the customer sends by email or
WhatsApp. Sending directly from the site would need an email or form service.
