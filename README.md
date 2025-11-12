# Webloom Studio - Professional Digital Agency Website

A modern, fully-functional digital agency website built with React, TypeScript, Tailwind
CSS, and Framer Motion.

## 🚀 Features

-   ✅ **Fully Responsive Design** - Works perfectly on all devices
-   ✅ **Complete Contact Form** - Integrated with EmailJS to send emails to
    getshrabon@gmail.com
-   ✅ **Service Detail Pages** - Detailed pages for each service (UI/UX, Web Dev,
    Marketing, Branding)
-   ✅ **Project Case Studies** - Complete portfolio with detailed case study pages
-   ✅ **Professional Animations** - Smooth Framer Motion animations throughout
-   ✅ **SEO Optimized** - Built with Next.js best practices
-   ✅ **Modern Tech Stack** - React 19, TypeScript, Tailwind CSS
-   ✅ **All Links Functional** - Every button and link is properly connected

## 📋 Prerequisites

-   Node.js 18+ installed
-   npm or yarn package manager
-   EmailJS account (free - instructions below)

## 🛠️ Installation

1. **Install Dependencies**

    ```bash
    npm install
    ```

2. **Start Development Server**

    ```bash
    npm run dev
    ```

3. **Build for Production**

    ```bash
    npm run build
    ```

4. **Preview Production Build**
    ```bash
    npm run preview
    ```

## 📧 Email Configuration (EmailJS Setup)

The contact form is set up to send emails to **getshrabon@gmail.com** using EmailJS.
Follow these steps to activate it:

### Step 1: Create EmailJS Account

1. Go to [EmailJS](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

### Step 2: Add Email Service

1. Go to **Email Services** in EmailJS dashboard
2. Click **"Add New Service"**
3. Choose **Gmail** as the email provider
4. Connect your Gmail account (**getshrabon@gmail.com**)
5. Copy the **Service ID** (e.g., `service_abc123`)

### Step 3: Create Email Template

1. Go to **Email Templates** in EmailJS dashboard
2. Click **"Create New Template"**
3. Use this template:

**Template Name:** Contact Form Submission

**Subject:** New Contact Form Submission from {{from_name}}

**Body:**

```
You have received a new message from your website contact form.

Contact Information:
---------------------
Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}
Company: {{company}}

Project Details:
----------------
Service Interested: {{service}}
Budget Range: {{budget}}

Message:
--------
{{message}}

---------------------
This email was sent from the Webloom Studio contact form.
Reply to: {{reply_to}}
```

4. Copy the **Template ID** (e.g., `template_xyz789`)

### Step 4: Get Public Key

1. Go to **Account** → **General** in EmailJS dashboard
2. Find your **Public Key** under API Keys
3. Copy the public key (e.g., `abcdefGHIJKLMN`)

### Step 5: Update Configuration

Open the file `src/config/emailjs.ts` and update these values:

```typescript
export const EMAILJS_CONFIG = {
	SERVICE_ID: "your_service_id_here", // Replace with your Service ID
	TEMPLATE_ID: "your_template_id_here", // Replace with your Template ID
	PUBLIC_KEY: "your_public_key_here", // Replace with your Public Key
};
```

### Step 6: Test the Form

1. Go to your website's contact page
2. Fill out the form
3. Click "Send Message"
4. Check **getshrabon@gmail.com** for the email

## 📁 Project Structure

```
project/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Header.tsx       # Navigation header
│   │   ├── Footer.tsx       # Footer with links
│   │   ├── Hero.tsx         # Homepage hero section
│   │   ├── Services.tsx     # Services showcase
│   │   ├── Portfolio.tsx    # Portfolio grid
│   │   ├── Contact.tsx      # Contact form with EmailJS
│   │   └── ...
│   ├── pages/              # Page components
│   │   ├── Home.tsx        # Homepage
│   │   ├── About.tsx       # About page
│   │   ├── Services.tsx    # Services listing
│   │   ├── ServiceDetail.tsx    # Individual service pages
│   │   ├── Portfolio.tsx   # Portfolio listing
│   │   ├── ProjectDetail.tsx    # Individual project pages
│   │   ├── Contact.tsx     # Contact page
│   │   └── NotFound.tsx    # 404 page
│   ├── config/
│   │   └── emailjs.ts      # EmailJS configuration
│   └── ...
├── App.tsx                 # Main app with routing
├── package.json
└── README.md
```

## 🎯 Key Features Breakdown

### 1. Service Detail Pages

-   **4 complete service pages**: UI/UX Design, Web Development, Digital Marketing,
    Branding
-   Each includes: Features, Process, Pricing, Case Study, FAQ, Testimonial
-   Dynamic routing: `/services/ui-ux-design`, `/services/web-development`, etc.

### 2. Project Case Studies

-   **6 complete project pages** with real-world scenarios
-   Each includes: Challenge, Solution, Results, Gallery, Technologies, Testimonials
-   Dynamic routing: `/portfolio/ecommerce-platform`, `/portfolio/saas-dashboard`, etc.

### 3. Contact Form

-   Full form with 7 fields: Name, Email, Phone, Company, Service, Budget, Message
-   Real-time validation
-   Email sent to **getshrabon@gmail.com**
-   Success/error notifications
-   Disabled state during submission

### 4. Navigation & Links

-   All navigation links functional
-   CTA buttons connected to contact page
-   Service cards link to detail pages
-   Portfolio items link to case studies
-   Smooth scroll and transitions

## 🎨 Design & UX

-   **Modern gradient design** with indigo and pink color scheme
-   **Professional animations** using Framer Motion
-   **Responsive layout** for all screen sizes
-   **Hover effects** and interactive elements
-   **Loading states** and feedback

## 🌐 Pages Overview

1. **Home** (`/`) - Hero, About, Services, Portfolio, Testimonials, Contact
2. **About** (`/about`) - Company story, team, values
3. **Services** (`/services`) - Service listing with filters
4. **Service Detail** (`/services/:id`) - Complete service information
5. **Portfolio** (`/portfolio`) - Project grid with filters
6. **Project Detail** (`/portfolio/:id`) - Full case study
7. **Contact** (`/contact`) - Contact form and information
8. **404** (`*`) - Custom not found page

## 🔧 Technologies Used

-   **React 19** - UI library
-   **TypeScript** - Type safety
-   **Vite** - Build tool
-   **Tailwind CSS** - Styling
-   **Framer Motion** - Animations
-   **React Router** - Navigation
-   **EmailJS** - Email integration
-   **React Toastify** - Notifications
-   **Lucide React** - Icons

## 📝 Notes

-   The website is 100% complete with all pages functional
-   All buttons and links are connected
-   Contact form sends real emails (after EmailJS setup)
-   Professional layout and animations throughout
-   Mobile-responsive design
-   SEO-friendly structure

## 🚀 Deployment

To deploy to production:

1. Update EmailJS configuration
2. Build the project: `npm run build`
3. Deploy the `dist` folder to your hosting (Vercel, Netlify, etc.)

## 📧 Contact

For any questions or support, email: **getshrabon@gmail.com**

## 📄 License

© 2025 Webloom Studio. All rights reserved.

---

**Built with ❤️ by Meku.dev**
