"use client";

import React from "react";
import CaseStudyLayout from "@/components/projects/CaseStudyLayout";
import { Server, Database, Shield, Zap, Sparkles, Layers, ShoppingBag, Sun, CreditCard, Bell } from "lucide-react";

export default function FadlAzzamPage() {
  const architectureLayers = [
    {
      title: "28-Model Relational Schema",
      desc: "Prisma ORM & Neon PostgreSQL managing product variants, localized collections, double-entry payment verification, and legal policies.",
      icon: <Database size={24} />
    },
    {
      title: "Hybrid Payment & Proof Gate",
      desc: "Multi-channel payment processor supporting direct bank wire and digital wallets with instant receipt uploads via Vercel Blob.",
      icon: <CreditCard size={24} />
    },
    {
      title: "Strict Edge Defense & Performance",
      desc: "Custom Content Security Policy (CSP), HSTS, anti-clickjacking frame locks, automated AVIF/WebP image caching, and idempotency protection.",
      icon: <Shield size={24} />
    },
    {
      title: "Automated Marketing & Push Mesh",
      desc: "Web Push notification engine, dynamic WhatsApp order transmission templates, discount coupon matrix, and real-time visitor telemetry.",
      icon: <Bell size={24} />
    }
  ];

  const techStack = [
    { name: "Next.js 16.3", role: "App Router & Server Actions" },
    { name: "React 19.2", role: "Concurrent UI & Server Components" },
    { name: "TypeScript 5", role: "Strict End-to-End Type Safety" },
    { name: "Prisma 5.22", role: "Relational ORM (28 Models)" },
    { name: "Neon PostgreSQL", role: "Serverless Relational Engine" },
    { name: "Tailwind CSS 4", role: "Responsive Arabic RTL Design System" },
    { name: "Vercel Blob", role: "Media & Payment Receipt Storage" },
    { name: "Web Push & QR", role: "Notifications & Campaign Routing" }
  ];

  const stats = [
    { label: "Prisma Schema", value: "28 Models" },
    { label: "Codebase Files", value: "174 Modules" },
    { label: "Payment Verification", value: "Digital Proofs" },
    { label: "Direction & Locales", value: "Native RTL" }
  ];

  const images = {
    hero: "/portfolio/fadl/fadl-01.webp",
    gallery: [
      {
        src: "/portfolio/fadl/fadl-01.webp",
        caption: "Fadl Azzam Storefront Hero with dynamic featured products & promotional banners",
        icon: <Sparkles size={18} />
      },
      {
        src: "/portfolio/fadl/fadl-02.webp",
        caption: "Multi-collection catalog covering solar energy, home appliances, and Arabian majalis",
        icon: <Sun size={18} />
      },
      {
        src: "/portfolio/fadl/fadl-03.webp",
        caption: "Product details with variant pricing, stock availability, and 1-click WhatsApp order",
        icon: <ShoppingBag size={18} />
      },
      {
        src: "/portfolio/fadl/fadl-04.webp",
        caption: "Streamlined checkout supporting bank accounts, digital wallets, and receipt proofs",
        icon: <CreditCard size={18} />
      },
      {
        src: "/portfolio/fadl/fadl-05.webp",
        caption: "Secure admin control center with executive sales, visitor metrics, and orders dispatch",
        icon: <Server size={18} />
      },
      {
        src: "/portfolio/fadl/fadl-06.webp",
        caption: "Order fulfillment matrix with live tracking numbers, customer communications, and CSV export",
        icon: <Layers size={18} />
      },
      {
        src: "/portfolio/fadl/fadl-07.webp",
        caption: "Campaign management, discount coupon engine, and automated Web Push notification console",
        icon: <Bell size={18} />
      }
    ]
  };

  return (
    <CaseStudyLayout
      title="FADL AZZAM"
      subtitle="ARABIC RTL COMMERCE & SOLAR SOLUTIONS"
      tag="Full-Stack Production Platform • 2026"
      description="A full-featured Arabic RTL commerce platform designed for home appliances, solar energy systems, and luxury majalis. Engineered with Next.js 16, React 19, a 28-model Prisma PostgreSQL schema, and an operational command center."
      accentColor="#2563eb"
      glowColor="rgba(37, 99, 235, 0.15)"
      problemText="Retailers managing high-value technical inventory—such as solar energy units and custom furniture—face friction with generic e-commerce templates that lack native Arabic RTL layouts, variant customization, and local payment proof workflows. Standard platforms also fail to provide integrated marketing, push notifications, and administrative control in a single lightweight stack."
      solutionText="We architected a unified, production-grade commerce ecosystem using Next.js 16 Server Components and Prisma ORM on Neon PostgreSQL. The platform integrates localized checkout with bank transfer receipt verification, real-time order tracking, dynamic WhatsApp order compilation, Web Push re-engagement, and a 28-model relational database governing all commercial operations."
      architectureLayers={architectureLayers}
      techStack={techStack}
      stats={stats}
      engineeringSummary="A comprehensive commercial solution delivered across 174 TypeScript files, uniting customer-facing speed with back-office control, automated SEO metadata, and zero external framework lock-in."
      githubUrl="https://github.com/bassamdev711/fadl-azzam"
      liveUrl="https://fadl-azzam.vercel.app"
      images={images}
    />
  );
}
