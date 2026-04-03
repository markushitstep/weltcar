# 🚗 WeltCar — Frontend

A production **luxury vehicle storefront** built with **Next.js 14 (App Router)** and TypeScript. The app delivers multilingual marketing and catalog UX, deep car-detail pages, gallery and blog content, and authenticated flows for customers and partners — all integrated with a REST backend.

**Role:** Lead Frontend Developer (architecture, UI implementation, API integration, i18n).

---

## 🚀 Tech stack

**Core**

- React 18 · Next.js 14 (App Router) · TypeScript  
- Tailwind CSS · Sass · ESLint · Prettier  

**Data, forms & state**

- Axios (shared client, auth interceptors)  
- Formik · Yup · Zustand  

**Product & UX**

- next-intl (routing + messages) · next-themes (light / dark)  
- Framer Motion · Swiper · Leaflet / react-leaflet · react-toastify  

---

## 📌 Features

**Catalog & discovery**

- Filterable, sortable catalog with pagination; URL-driven query state (`nuqs`)  
- Alternate “hidden” catalog route for restricted listings  
- “Find car” and “Looking for” flows with form validation  

**Vehicle & content**

- Rich car detail pages (galleries, specs, partner sidebar)  
- Gallery grid and gallery detail (media, metadata)  
- Blog listing and article pages  

**Account & partner**

- Sign-in / sign-up (customer & partner), favorites, profile and password  
- Partner car management (create / edit listings, partner catalog views)  
- Orders, subscriptions, and account settings where applicable  

**Global UX**

- Multi-locale UI via `next-intl`; middleware resolves locales with API fallback  
- Map of partner locations (Leaflet)  
- Cookie consent, analytics hooks (env-driven), responsive layout  

---

## 🏛️ Architecture (overview)

```text
src/
├── app/[locale]/           # App Router: localized routes
│   ├── page.tsx            # Home
│   ├── catalog/            # Public catalog
│   ├── catalog-a/          # Restricted catalog
│   ├── car-details/[id]/   # Vehicle detail
│   ├── gallery/            # Gallery list & details
│   ├── blog/               # Blog
│   ├── find-car/           # Lead forms
│   ├── (account-pages)/    # Account, favorites, partner cars, etc.
│   └── ...
├── api/                    # Axios modules (cars, auth, user, …)
├── components/             # Feature & layout UI
├── shared/                 # Shared UI primitives & inputs
├── hooks/
├── types/
├── messages/               # next-intl JSON per locale
└── middleware.ts           # Locale + next-intl middleware
```

---

## ⚡ Data fetching (Axios + API layer)

The app does **not** use React Query. Server and client code call a **single Axios instance** with typed helpers under `src/api/`.

### Shared client — `apiInstance`

- `baseURL` from `NEXT_PUBLIC_SERVER_URL`  
- Request interceptor: attaches `Authorization: Bearer <token>` from `localStorage` when present  
- Response interceptor: triggers JWT refresh flow before expiry (configurable window via env)  

```ts
// src/api/apiInstance.ts (concept)
const instance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_SERVER_URL,
  headers: { 'Content-Type': 'application/json' },
});

instance.interceptors.request.use((config) => {
  const auth = getAuth();
  if (auth) config.headers.Authorization = `Bearer ${auth.token}`;
  return config;
});
```

### Example — loading a vehicle by id

Locale is sent with `Accept-Language`; errors surface via toast and resolve to `false` for a predictable union type.

```ts
// src/api/cars.ts (excerpt)
export const getCarId = async (id: string, locale: string) => {
  const headers = { 'Accept-Language': locale };
  return new Promise<ICarDetails | false>((resolve) => {
    api
      .get(`/api/cars/view/${id}`, { headers })
      .then((res) => resolve(res.data.data))
      .catch((err) => {
        toast.error(err.response?.data?.message ?? 'Something went wrong!');
        resolve(false);
      });
  });
};
```

---

## 📄 Main routes

| Area | Routes (under `/[locale]/…`) |
|------|------------------------------|
| Marketing | `/` — home · `/about` · `/contact` |
| Inventory | `/catalog` · `/catalog-a` · `/car-details/[id]` · `/sold-car` |
| Content | `/gallery` · `/gallery-details/[slug]` · `/blog` · `/blog-details/[slug]` |
| Leads | `/find-car` · `/looking-for` |
| Support | `/support/legal` · `/support/logistic` · `/support/technical` |
| Account | `/account` · `/favorites` · `/password` · partner & subscription pages as implemented |

---

## 🖼️ Design (Figma)

Live screenshots are **not** used here: local runs depend on a healthy API (`NEXT_PUBLIC_SERVER_URL`), and without it pages are slow to render and data-driven sections stay empty. For portfolio purposes, **UI is shown via Figma exports** from the project design file.

**Home**

<p align="center">
  <img src="docs/screenshots/01-home-figma.png" width="85%" alt="WeltCar — home page (Figma)" />
</p>

**Car detail page**

<p align="center">
  <img src="docs/screenshots/02-car-page-figma.png" width="85%" alt="WeltCar — car detail page (Figma)" />
</p>

**Blog**

<p align="center">
  <img src="docs/screenshots/03-blog-figma.png" width="85%" alt="WeltCar — blog (Figma)" />
</p>

---

## 🛠️ Setup

**Requirements:** Node.js **≥ 18.17** (see `engines` in `package.json`).

```bash
cd weltcar
cp .env.example .env.local
# Edit .env.local — no spaces around "="
npm install
npm run dev
```

Open `http://localhost:3000` and use a locale prefix (e.g. `/en`, `/de`) as configured.

```bash
npm run build
npm start
```

---

## ⚠️ Notes for a public repository

- Do **not** commit `.env`, `.env.local`, or `.env.production`. Use `.env.example` only as a template.  
- Full functionality depends on a running API at `NEXT_PUBLIC_SERVER_URL`.  

---

## License

Proprietary — rights belong to the project owner unless stated otherwise.
