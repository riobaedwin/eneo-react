# Project Plan: Eneo Capital Limited Property Management Website

Build a professional, modern property management website for Eneo Capital Limited with a focus on their unique financial services for landlords.

## 1. Design & Branding
- **Color Palette**: Professional blue/navy and emerald green (representing capital/growth).
- **Typography**: Sans-serif (Inter or similar) for a modern, trustworthy feel.
- **Visuals**: High-quality images of urban properties and professional management.

## 2. Page Sections
- **Hero Section**: Catchy title ("Professional Property Management You Can Trust"), background image, and CTA for Landlords.
- **Statistics**: Display "94+ Properties Managed" and "8M+ KSH Portfolio Value" as trust indicators.
- **Services Grid**:
    - Rent Collection & Remittance.
    - Landlord Advance (by 15th every month).
    - Emergency Advances (Medical, School Fees, Bank Loans, Chama).
    - Property Maintenance.
- **Company History**: Founded in 2021, mission-driven approach to property management.
- **Meet the Team**: Profile cards for the 11 staff members including Director, HR, Managers, and Field Officers.
- **Contact & Location**:
    - Email: info@eneocapital.co.ke
    - Phone: +254 704 363600
    - Physical Address: Kangemi, next to Equity Bank.
- **Footer**: Legal, quick links, and social icons.

## 3. Technical Implementation
- **Framework**: React 19 with Vite.
- **Styling**: Tailwind CSS for responsive layout.
- **Components**: shadcn/ui (Cards, Buttons, Inputs).
- **Animations**: Framer Motion for smooth transitions.
- **Icons**: Lucide-react.
- **Notifications**: Sonner for form submissions.

## 4. Components Structure
- `src/components/layout/Header.tsx`
- `src/components/sections/Hero.tsx`
- `src/components/sections/Stats.tsx`
- `src/components/sections/Services.tsx`
- `src/components/sections/Team.tsx`
- `src/components/sections/Contact.tsx`
- `src/components/layout/Footer.tsx`
- `src/App.tsx` (Main entry point)
