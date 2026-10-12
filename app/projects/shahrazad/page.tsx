"use client";

import React from "react";
import CaseStudyLayout from "@/components/projects/CaseStudyLayout";
import { Server, Database, Shield, Zap, Sparkles, Layers, Image as ImageIcon, ShoppingCart } from "lucide-react";

export default function ShahrazadPage() {
  const architectureLayers = [
    {
      title: "Neon Connection Pooling",
      desc: "Serverless PostgreSQL pooling via Neon (-pooler.neon.tech) and a strict Prisma Singleton to prevent connection exhaustion during traffic spikes.",
      icon: <Database size={24} />
    },
    {
      title: "Edge Caching & Dynamic AVIF",
      desc: "Vercel Blob Storage with Global CDN and automatic AVIF/WebP image transforms (604800s Edge TTL) with client-side compression.",
      icon: <Zap size={24} />
    },
    {
      title: "In-Memory IP Rate Limiting",
      desc: "Route-level rate limiting protecting API routes, strict Content Security Policy (CSP), HSTS, and clickjacking defense.",
      icon: <Shield size={24} />
    },
    {
      title: "WhatsApp Checkout Mesh & Admin Hub",
      desc: "Encrypted WhatsApp order dispatcher, real-time packaging station, procurement logistics, and automated SEO score evaluation.",
      icon: <ShoppingCart size={24} />
    }
  ];

  const techStack = [
    { name: "Next.js 16", role: "App Router & Turbopack" },
    { name: "React 19", role: "RSC & Concurrent UI" },
    { name: "TypeScript", role: "End-to-End Type Safety" },
    { name: "Neon PostgreSQL", role: "Serverless DB & Pooling" },
    { name: "Prisma ORM", role: "Schema & Singleton Access" },
    { name: "Tailwind CSS v4", role: "Luxury Dark/Gold Aesthetic" },
    { name: "Vercel Blob", role: "Global Edge Asset Storage" },
    { name: "Fuse.js", role: "Fuzzy Client-Side Search" }
  ];

  const stats = [
    { label: "Image Format", value: "AVIF / WebP" },
    { label: "Edge Cache TTL", value: "7 Days" },
    { label: "Connection Limit", value: "Zero Drops" },
    { label: "Checkout Protocol", value: "1-Click WhatsApp" }
  ];

  const images = {
    hero: "/portfolio/shahrazad/shahrazad-01.webp",
    gallery: [
      {
        src: "/portfolio/shahrazad/shahrazad-01.webp",
        caption: "Hero section with luxury branding and curated collections",
        icon: <Sparkles size={18} />
      },
      {
        src: "/portfolio/shahrazad/shahrazad-02.webp",
        caption: "Responsive collection navigation and luxury product grid",
        icon: <Layers size={18} />
      },
      {
        src: "/portfolio/shahrazad/shahrazad-03.webp",
        caption: "Interactive product page with instant WhatsApp & direct order",
        icon: <ShoppingCart size={18} />
      },
      {
        src: "/portfolio/shahrazad/shahrazad-04.webp",
        caption: "Two-step streamlined checkout and shipping address intake",
        icon: <Zap size={18} />
      },
      {
        src: "/portfolio/shahrazad/shahrazad-05.webp",
        caption: "Secure biometric / tokenized admin portal gateway",
        icon: <Shield size={18} />
      },
      {
        src: "/portfolio/shahrazad/shahrazad-06.webp",
        caption: "Real-time executive dashboard with live revenue and visits telemetry",
        icon: <Server size={18} />
      },
      {
        src: "/portfolio/shahrazad/shahrazad-07.webp",
        caption: "Dynamic collections, branches, and catalog taxonomy management",
        icon: <Layers size={18} />
      },
      {
        src: "/portfolio/shahrazad/shahrazad-08.webp",
        caption: "Packaging and order fulfillment station for multi-item preparation",
        icon: <Database size={24} />
      },
      {
        src: "/portfolio/shahrazad/shahrazad-09.webp",
        caption: "Customer loyalty points engine with custom reward conversion policies",
        icon: <Sparkles size={18} />
      }
    ]
  };

  return (
    <CaseStudyLayout
      title="SHAHRAZAD"
      subtitle="HIGH-CONCURRENCY LUXURY COMMERCE"
      tag="Edge Architecture & High Traffic • 2026"
      description="An edge-accelerated luxury commerce engine engineered for massive traffic spikes, combining Next.js 16, React 19, Neon Serverless connection pooling, and sub-second asset streaming."
      accentColor="#d97706"
      glowColor="rgba(217, 119, 6, 0.15)"
      problemText="Flash sales and influencer campaign surges often cripple conventional e-commerce backends through database connection exhaustion, heavy image payloads, and DDoS-style request bursts. Balancing cinematic high-res luxury aesthetics with instant load times and rock-solid reliability required a radical serverless-first architectural overhaul."
      solutionText="We engineered an edge-resilient architecture utilizing Neon PostgreSQL with built-in connection pooling (-pooler.neon.tech) and a Prisma singleton pattern. Visual assets are offloaded to Vercel Blob CDN with automatic AVIF/WebP conversion and a 7-day edge cache TTL. In-memory IP rate limiting shields the API surface, while a WhatsApp mesh ensures friction-free checkout."
      architectureLayers={architectureLayers}
      techStack={techStack}
      stats={stats}
      engineeringSummary="The platform delivers sub-second TTFB globally, withstands high concurrency flash sales without connection dropouts, and gives business operations complete oversight from supplier logistics to real-time packaging."
      githubUrl="https://github.com/bassamdev711/basmatanaqa"
      liveUrl="https://shahrazad-store-o1xgsaop0-bassam-abdulhakim-s-projects.vercel.app"
      images={images}
    />
  );
}
