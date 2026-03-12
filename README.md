# Happy Earth Foundation

A modern, scalable, and fully dynamic web platform built for the **Happy Earth Foundation**, an NGO focused on nature conservation, education, healthcare, social welfare, and grassroots campaigns.

This platform replaces the NGO's outdated static website with a responsive, animated, and interactive digital experience that allows them to showcase their impact, manage campaigns, accept donations, and engage volunteers.

---

## 🚀 Features

### **Frontend Excellence**
- **Modern Tech Stack**: Built with Next.js 16 (App Router), React 19, and TailwindCSS v4.
- **Dynamic Theming**: Native support for Light, Dark, and a custom "Nature" theme with seamless transitions.
- **Interactive UI**: Rich micro-interactions and scroll animations powered by Framer Motion.
- **Responsive Design**: Fully responsive across mobile, tablet, and desktop devices.
- **Performance Optimized**: Leverages Next.js server components, image optimization, and optimized font loading (Inter & Outfit).

### **Core Pages & User Flows**
1. **Homepage**: 8 animated sections including Hero Carousel (Swiper.js), About, Impact Stats, Recent Campaigns, Testimonials, and Newsletter.
2. **About Us**: Organization story, mission/vision, timeline, and team bios.
3. **Campaigns**: Grid of current/past campaigns with category filtering, animated transitions, and pagination.
4. **Campaign Detail**: Deep dive into specific initiatives with impact metrics and full-screen photo galleries.
5. **Gallery**: Masonry grid of high-quality images with categorical filtering and a custom lightbox modal.
6. **Ways to Engage**: Dedicated Volunteer registration and Contact forms.
7. **Donations**: Interactive donation portal with preset amounts, custom inputs, impact tracking, and dynamic receipts.

### **Admin Dashboard & Backend**
- **Full Backend Pipeline**: API routes to handle incoming data from all frontend forms.
- **Authentication System**: Secure login portal with role-based routing protecting the `/admin` area.
- **Dashboard Hub**: High-level overview of foundation health (Active campaigns, Volunteers, Funds raised).
- **Data Management Views**: Dedicated CRM-style pages for viewing:
  - Campaigns (CRUD layout)
  - Volunteer Applications (Approve/Reject)
  - Donation Records
  - Contact Messages (Split-pane inbox)
  - Newsletter Subscribers

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Directory)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [TailwindCSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Carousel**: [Swiper.js](https://swiperjs.com/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **Language**: TypeScript

---

## 📁 Project Structure

```text
src/
├── app/                  # Next.js App Router pages and API routes
│   ├── admin/            # Protected admin dashboard pages
│   ├── api/              # Backend API routes (RESTful endpoints)
│   ├── about/            # About page
│   ├── campaigns/        # Campaigns archive and detail pages
│   ├── contact/          # Contact page
│   ├── donate/           # Donation portal
│   ├── gallery/          # Photo gallery
│   ├── login/            # Authentication page
│   ├── volunteer/        # Volunteer registration
│   ├── globals.css       # Global styles and Tailwind imports
│   └── layout.tsx        # Root layout with ThemeProvider
├── components/           # Reusable UI components
│   ├── home/             # Homepage-specific sections (Hero, Impact, etc.)
│   ├── Navbar.tsx        # Global site navigation
│   └── Footer.tsx        # Global footer
├── context/              # React Context providers
│   └── ThemeContext.tsx  # Light/Dark/Nature theme management
└── data/                 # Data layer
    └── placeholder.ts    # In-memory data structures (replace with DB)
```

---

## 🔌 API Reference

The application exposes the following internal API routes to handle form submissions and data retrieval:

| Endpoint | Methods | Description |
|----------|---------|-------------|
| `/api/auth` | `POST` | Handles login/register and returns authentication tokens. |
| `/api/campaigns` | `GET` | Retrieves paginated campaigns, supports `?category=` filtering. |
| `/api/contact` | `GET`, `POST` | Manages contact form messages. |
| `/api/donations` | `GET`, `POST` | Records financial contributions and tracks totals. |
| `/api/volunteers` | `GET`, `POST` | Processes and lists volunteer applications. |
| `/api/newsletter` | `GET`, `POST` | Manages the email subscriber list. |

---

## ⚙️ Getting Started

### Prerequisites
- Node.js (v18.17 or newer)
- npm, yarn, pnpm, or bun

### Local Development Setup

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   cd HappyEarthFoundation
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **View the application**:
   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Admin Access
To view the admin dashboard locally:
1. Navigate to `/login`
2. Use the demo credentials:
   - Email: `admin@happyearthfoundation.org`
   - Password: `admin123`

---

## 🌱 Next Steps for Production

This project is currently a feature-complete prototype using in-memory data structures. To prepare for production deployment:

1. **Database Integration**: Replace the in-memory arrays in `/api/*` routes with a real database (e.g., Supabase, PostgreSQL, or MongoDB).
2. **Robust Authentication**: Implement NextAuth.js or Supabase Auth to replace the basic token system.
3. **Payment Gateway**: Integrate Stripe or Razorpay into the `/api/donations` endpoint for real payment processing.
4. **Cloud Storage**: Connect AWS S3 or Cloudinary for handling campaign images and gallery uploads.
