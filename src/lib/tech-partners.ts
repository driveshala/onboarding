export type PartnerLogoKind =
  | "razorpay"
  | "supabase"
  | "vercel"
  | "render"
  | "nextjs"
  | "react"
  | "postgresql"
  | "openstreetmap";

export interface PartnerLogo {
  name: string;
  subtitle?: string;
  style: PartnerLogoKind;
}

export const DEFAULT_TECH_PARTNERS: PartnerLogo[] = [
  { name: "Razorpay", style: "razorpay" },
  { name: "Supabase", style: "supabase" },
  { name: "Vercel", style: "vercel" },
  { name: "Render", style: "render" },
  { name: "Next.js", style: "nextjs" },
  { name: "React", style: "react" },
  { name: "PostgreSQL", style: "postgresql" },
  { name: "OpenStreetMap", style: "openstreetmap" },
];
