# Anime Catalog Explorer

## Narasi Proyek

**Anime Catalog** adalah sebuah aplikasi web modern yang dibangun menggunakan framework Next.js untuk memberikan pengalaman eksplorasi data anime secara dinamis dan efisien. Proyek ini dirancang untuk memenuhi kompetensi praktis dalam integrasi data eksternal dan pengelolaan alur kerja aplikasi web berbasis platform.

Aplikasi ini mengintegrasikan API publik (seperti Jikan API) untuk menyajikan informasi real-time kepada pengguna. Keunggulan utama dari proyek ini adalah implementasi tiga teknik rendering utama sesuai standar pengembangan web modern:

### Teknik Rendering yang Diimplementasikan

- **Static Site Generation (SSG)**: Digunakan pada halaman koleksi anime populer untuk memastikan performa pemuatan yang cepat dan optimasi SEO.

- **Server-Side Rendering (SSR)**: Diterapkan pada halaman detail atau kategori yang memerlukan data paling mutakhir langsung dari server.

- **Client-Side Rendering (CSR)**: Diimplementasikan pada fitur pencarian interaktif dan filter untuk memberikan pengalaman pengguna yang responsif tanpa reload halaman.

### State Management

Selain aspek rendering, aplikasi ini menerapkan State Management yang efektif (melalui useState atau Global State) untuk mengelola interaksi pengguna, seperti fitur daftar favorit atau watchlist.

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
