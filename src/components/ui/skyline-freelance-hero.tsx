import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Car,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  FileCheck2,
  MapPin,
  Menu,
  Package,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { DEFAULT_TECH_PARTNERS } from "@/lib/tech-partners";
import type { PartnerLogo } from "@/lib/tech-partners";

function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export type HeroThemeMode = "auto" | "light" | "dark";

export interface NavItem {
  label: string;
  href?: string;
}

export type { PartnerLogo, PartnerLogoKind } from "@/lib/tech-partners";

export interface SkylineFreelanceHeroProps {
  brandName?: string;
  badgeText?: string;
  headlineLine1?: string;
  headlineLine2?: string;
  subheadline?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  primaryCtaTo?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  secondaryCtaTo?: string;
  navItems?: NavItem[];
  dashboardImageUrl?: string;
  dashboardImageAlt?: string;
  trustedByText?: string;
  partners?: PartnerLogo[];
  tiltAngle?: number;
  theme?: HeroThemeMode;
  showNavbar?: boolean;
  showcaseContent?: React.ReactNode;
  overflowVisibleShowcase?: boolean;
  onPrimaryCtaClick?: () => void;
  onSecondaryCtaClick?: () => void;
  className?: string;
}

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { label: "Find Schools", href: "/schools" },
  { label: "RTO Mock Test", href: "/rto-practice" },
  { label: "Become a Partner", href: "/become-a-partner" },
  { label: "School Login", href: "https://school.driveshala.com/login" },
];

const SMOOTH_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SCROLL_SCRUB_DISTANCE = 300;

function VolumetricMistBank({
  side,
  fillClass,
  highlightClass,
  shadeClass,
  uid,
}: {
  side: "left" | "right";
  fillClass: string;
  highlightClass: string;
  shadeClass: string;
  uid: string;
}) {
  const blurId = `mist-blur-${side}-${uid}`;
  const isRight = side === "right";

  return (
    <svg
      viewBox="0 0 560 320"
      fill="none"
      aria-hidden="true"
      className={cn("h-full w-full select-none", isRight && "-scale-x-100")}
    >
      <defs>
        <filter id={blurId} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="24" />
        </filter>
      </defs>
      <g filter={`url(#${blurId})`} className={shadeClass}>
        <ellipse cx="165" cy="236" rx="185" ry="42" />
        <ellipse cx="320" cy="244" rx="165" ry="34" />
      </g>
      <g filter={`url(#${blurId})`} className={fillClass}>
        <ellipse cx="85" cy="182" rx="125" ry="58" />
        <ellipse cx="190" cy="158" rx="140" ry="64" />
        <ellipse cx="305" cy="186" rx="130" ry="52" />
        <ellipse cx="410" cy="214" rx="115" ry="40" />
        <ellipse cx="230" cy="212" rx="235" ry="46" />
      </g>
      <g filter={`url(#${blurId})`} className={highlightClass}>
        <ellipse cx="178" cy="134" rx="92" ry="38" />
        <ellipse cx="282" cy="162" rx="84" ry="32" />
        <ellipse cx="90" cy="158" rx="78" ry="32" />
      </g>
    </svg>
  );
}

export function PartnerWordmark({ partner }: { partner: PartnerLogo }) {
  switch (partner.style) {
    case "razorpay":
      return (
        <span className="inline-flex items-center gap-2 text-[15px] font-semibold tracking-[-0.02em] sm:text-[16px]">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M22.436 0l-11.91 7.773-1.174 4.276 6.625-4.297L11.65 24h4.391l6.395-24zM14.26 10.098L3.389 17.166 1.564 24h9.008l3.688-13.902Z" />
          </svg>
          <span>{partner.name}</span>
        </span>
      );
    case "supabase":
      return (
        <span className="inline-flex items-center gap-2 text-[15px] font-semibold tracking-[-0.02em] sm:text-[16px]">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M11.9 1.036c-.015-.986-1.26-1.41-1.874-.637L.764 12.05C-.33 13.427.65 15.455 2.409 15.455h9.579l.113 7.51c.014.985 1.259 1.408 1.873.636l9.262-11.653c1.093-1.375.113-3.403-1.645-3.403h-9.642z" />
          </svg>
          <span>{partner.name}</span>
        </span>
      );
    case "vercel":
      return (
        <span className="inline-flex items-center gap-2 text-[15px] font-bold tracking-[-0.02em] sm:text-[16px]">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="m12 1.608 12 20.784H0Z" />
          </svg>
          <span>{partner.name}</span>
        </span>
      );
    case "render":
      return (
        <span className="inline-flex items-center gap-2 text-[15px] font-semibold tracking-[-0.02em] sm:text-[16px]">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M18.263.007c-3.121-.147-5.744 2.109-6.192 5.082-.018.138-.045.272-.067.405-.696 3.703-3.936 6.507-7.827 6.507-1.388 0-2.691-.356-3.825-.979a.2024.2024 0 0 0-.302.178V24H12v-8.999c0-1.656 1.338-3 2.987-3h2.988c3.382 0 6.103-2.817 5.97-6.244-.12-3.084-2.61-5.603-5.682-5.75" />
          </svg>
          <span>{partner.name}</span>
        </span>
      );
    case "nextjs":
      return (
        <span className="inline-flex items-center gap-2 text-[15px] font-semibold tracking-[-0.02em] sm:text-[16px]">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z" />
          </svg>
          <span>{partner.name}</span>
        </span>
      );
    case "react":
      return (
        <span className="inline-flex items-center gap-2 text-[15px] font-semibold tracking-[-0.02em] sm:text-[16px]">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" />
          </svg>
          <span>{partner.name}</span>
        </span>
      );
    case "postgresql":
      return (
        <span className="inline-flex items-center gap-2 text-[15px] font-semibold tracking-[-0.02em] sm:text-[16px]">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M23.5594 14.7228a.5269.5269 0 0 0-.0563-.1191c-.139-.2632-.4768-.3418-1.0074-.2321-1.6533.3411-2.2935.1312-2.5256-.0191 1.342-2.0482 2.445-4.522 3.0411-6.8297.2714-1.0507.7982-3.5237.1222-4.7316a1.5641 1.5641 0 0 0-.1509-.235C21.6931.9086 19.8007.0248 17.5099.0005c-1.4947-.0158-2.7705.3461-3.1161.4794a9.449 9.449 0 0 0-.5159-.0816 8.044 8.044 0 0 0-1.3114-.1278c-1.1822-.0184-2.2038.2642-3.0498.8406-.8573-.3211-4.7888-1.645-7.2219.0788C.9359 2.1526.3086 3.8733.4302 6.3043c.0409.818.5069 3.334 1.2423 5.7436.4598 1.5065.9387 2.7019 1.4334 3.582.553.9942 1.1259 1.5933 1.7143 1.7895.4474.1491 1.1327.1441 1.8581-.7279.8012-.9635 1.5903-1.8258 1.9446-2.2069.4351.2355.9064.3625 1.39.3772a.0569.0569 0 0 0 .0004.0041 11.0312 11.0312 0 0 0-.2472.3054c-.3389.4302-.4094.5197-1.5002.7443-.3102.064-1.1344.2339-1.1464.8115-.0025.1224.0329.2309.0919.3268.2269.4231.9216.6097 1.015.6331 1.3345.3335 2.5044.092 3.3714-.6787-.017 2.231.0775 4.4174.3454 5.0874.2212.5529.7618 1.9045 2.4692 1.9043.2505 0 .5263-.0291.8296-.0941 1.7819-.3821 2.5557-1.1696 2.855-2.9059.1503-.8707.4016-2.8753.5388-4.1012.0169-.0703.0357-.1207.057-.1362.0007-.0005.0697-.0471.4272.0307a.3673.3673 0 0 0 .0443.0068l.2539.0223.0149.001c.8468.0384 1.9114-.1426 2.5312-.4308.6438-.2988 1.8057-1.0323 1.5951-1.6698zM2.371 11.8765c-.7435-2.4358-1.1779-4.8851-1.2123-5.5719-.1086-2.1714.4171-3.6829 1.5623-4.4927 1.8367-1.2986 4.8398-.5408 6.108-.13-.0032.0032-.0066.0061-.0098.0094-2.0238 2.044-1.9758 5.536-1.9708 5.7495-.0002.0823.0066.1989.0162.3593.0348.5873.0996 1.6804-.0735 2.9184-.1609 1.1504.1937 2.2764.9728 3.0892.0806.0841.1648.1631.2518.2374-.3468.3714-1.1004 1.1926-1.9025 2.1576-.5677.6825-.9597.5517-1.0886.5087-.3919-.1307-.813-.5871-1.2381-1.3223-.4796-.839-.9635-2.0317-1.4155-3.5126zm6.0072 5.0871c-.1711-.0428-.3271-.1132-.4322-.1772.0889-.0394.2374-.0902.4833-.1409 1.2833-.2641 1.4815-.4506 1.9143-1.0002.0992-.126.2116-.2687.3673-.4426a.3549.3549 0 0 0 .0737-.1298c.1708-.1513.2724-.1099.4369-.0417.156.0646.3078.26.3695.4752.0291.1016.0619.2945-.0452.4444-.9043 1.2658-2.2216 1.2494-3.1676 1.0128zm2.094-3.988-.0525.141c-.133.3566-.2567.6881-.3334 1.003-.6674-.0021-1.3168-.2872-1.8105-.8024-.6279-.6551-.9131-1.5664-.7825-2.5004.1828-1.3079.1153-2.4468.079-3.0586-.005-.0857-.0095-.1607-.0122-.2199.2957-.2621 1.6659-.9962 2.6429-.7724.4459.1022.7176.4057.8305.928.5846 2.7038.0774 3.8307-.3302 4.7363-.084.1866-.1633.3629-.2311.5454zm7.3637 4.5725c-.0169.1768-.0358.376-.0618.5959l-.146.4383a.3547.3547 0 0 0-.0182.1077c-.0059.4747-.054.6489-.115.8693-.0634.2292-.1353.4891-.1794 1.0575-.11 1.4143-.8782 2.2267-2.4172 2.5565-1.5155.3251-1.7843-.4968-2.0212-1.2217a6.5824 6.5824 0 0 0-.0769-.2266c-.2154-.5858-.1911-1.4119-.1574-2.5551.0165-.5612-.0249-1.9013-.3302-2.6462.0044-.2932.0106-.5909.019-.8918a.3529.3529 0 0 0-.0153-.1126 1.4927 1.4927 0 0 0-.0439-.208c-.1226-.4283-.4213-.7866-.7797-.9351-.1424-.059-.4038-.1672-.7178-.0869.067-.276.1831-.5875.309-.9249l.0529-.142c.0595-.16.134-.3257.213-.5012.4265-.9476 1.0106-2.2453.3766-5.1772-.2374-1.0981-1.0304-1.6343-2.2324-1.5098-.7207.0746-1.3799.3654-1.7088.5321a5.6716 5.6716 0 0 0-.1958.1041c.0918-1.1064.4386-3.1741 1.7357-4.4823a4.0306 4.0306 0 0 1 .3033-.276.3532.3532 0 0 0 .1447-.0644c.7524-.5706 1.6945-.8506 2.802-.8325.4091.0067.8017.0339 1.1742.081 1.939.3544 3.2439 1.4468 4.0359 2.3827.8143.9623 1.2552 1.9315 1.4312 2.4543-1.3232-.1346-2.2234.1268-2.6797.779-.9926 1.4189.543 4.1729 1.2811 5.4964.1353.2426.2522.4522.2889.5413.2403.5825.5515.9713.7787 1.2552.0696.087.1372.1714.1885.245-.4008.1155-1.1208.3825-1.0552 1.717-.0123.1563-.0423.4469-.0834.8148-.0461.2077-.0702.4603-.0994.7662zm.8905-1.6211c-.0405-.8316.2691-.9185.5967-1.0105a2.8566 2.8566 0 0 0 .135-.0406 1.202 1.202 0 0 0 .1342.103c.5703.3765 1.5823.4213 3.0068.1344-.2016.1769-.5189.3994-.9533.6011-.4098.1903-1.0957.333-1.7473.3636-.7197.0336-1.0859-.0807-1.1721-.151zm.5695-9.2712c-.0059.3508-.0542.6692-.1054 1.0017-.055.3576-.112.7274-.1264 1.1762-.0142.4368.0404.8909.0932 1.3301.1066.887.216 1.8003-.2075 2.7014a3.5272 3.5272 0 0 1-.1876-.3856c-.0527-.1276-.1669-.3326-.3251-.6162-.6156-1.1041-2.0574-3.6896-1.3193-4.7446.3795-.5427 1.3408-.5661 2.1781-.463zm.2284 7.0137a12.3762 12.3762 0 0 0-.0853-.1074l-.0355-.0444c.7262-1.1995.5842-2.3862.4578-3.4385-.0519-.4318-.1009-.8396-.0885-1.2226.0129-.4061.0666-.7543.1185-1.0911.0639-.415.1288-.8443.1109-1.3505.0134-.0531.0188-.1158.0118-.1902-.0457-.4855-.5999-1.938-1.7294-3.253-.6076-.7073-1.4896-1.4972-2.6889-2.0395.5251-.1066 1.2328-.2035 2.0244-.1859 2.0515.0456 3.6746.8135 4.8242 2.2824a.908.908 0 0 1 .0667.1002c.7231 1.3556-.2762 6.2751-2.9867 10.5405zm-8.8166-6.1162c-.025.1794-.3089.4225-.6211.4225a.5821.5821 0 0 1-.0809-.0056c-.1873-.026-.3765-.144-.5059-.3156-.0458-.0605-.1203-.178-.1055-.2844.0055-.0401.0261-.0985.0925-.1488.1182-.0894.3518-.1226.6096-.0867.3163.0441.6426.1938.6113.4186zm7.9305-.4114c.0111.0792-.049.201-.1531.3102-.0683.0717-.212.1961-.4079.2232a.5456.5456 0 0 1-.075.0052c-.2935 0-.5414-.2344-.5607-.3717-.024-.1765.2641-.3106.5611-.352.297-.0414.6111.0088.6356.1851z" />
          </svg>
          <span>{partner.name}</span>
        </span>
      );
    case "openstreetmap":
      return (
        <span className="inline-flex items-center gap-2 text-[15px] font-semibold tracking-[-0.02em] sm:text-[16px]">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M2.672 23.969c-.352-.089-.534-.234-1.471-1.168C.085 21.688.014 21.579.018 20.999c0-.645-.196-.414 3.368-3.986 3.6-3.608 3.415-3.451 4.064-3.449.302 0 .378.016.62.14l.277.14 1.744-1.744-.218-.343c-.425-.662-.825-1.629-1.006-2.429a7.657 7.657 0 0 1 1.479-6.44c2.49-3.12 6.959-3.812 10.26-1.588 1.812 1.218 2.99 3.099 3.328 5.314.07.467.07 1.579 0 2.074a7.554 7.554 0 0 1-2.205 4.402 6.712 6.712 0 0 1-1.943 1.401c-.959.483-1.775.71-2.881.803-1.573.131-3.32-.305-4.656-1.163l-.343-.218-1.744 1.744.14.28c.125.241.14.316.14.617.003.651.156.467-3.426 4.049-2.761 2.756-3.186 3.164-3.398 3.261-.271.125-.69.171-.945.106zM17.485 13.95a6.425 6.425 0 0 0 4.603-3.51c1.391-2.899.455-6.306-2.227-8.108-.638-.43-1.529-.794-2.367-.962-.581-.117-1.809-.104-2.414.025a6.593 6.593 0 0 0-2.452 1.064c-.444.315-1.177 1.048-1.487 1.487a6.384 6.384 0 0 0 .38 7.907 6.406 6.406 0 0 0 3.901 2.136c.509.078 1.542.058 2.065-.037zm-3.738 7.376a80.97 80.97 0 0 1-2.196-.651c-.025-.028 1.207-4.396 1.257-4.449.023-.026 4.242 1.152 4.414 1.236.062.026-.003.288-.525 2.102a398.513 398.513 0 0 0-.635 2.236c-.025.087-.069.156-.097.156-.028-.003-1.028-.287-2.219-.631zm2.912.524c0-.053 1.227-4.333 1.246-4.347.047-.034 4.324-1.23 4.341-1.211.019.019-1.199 4.337-1.23 4.36-.02.019-4.126 1.191-4.259 1.218-.054.011-.098 0-.098-.019zm-7.105-1.911c.846-.852 1.599-1.627 1.674-1.728.171-.218.405-.732.472-1.015.026-.118.053-.352.058-.522l.011-.307.182-.051c.103-.028.193-.044.202-.034.023.025-1.207 4.321-1.246 4.36-.02.016-.677.213-1.464.436l-1.425.405 1.537-1.542zm8.289-3.06a1.371 1.371 0 0 1-.059-.187l-.044-.156.156-.028c1.339-.227 2.776-.856 3.908-1.713.16-.125.252-.171.265-.134.054.165.272.95.265.959-.034.034-4.48 1.282-4.492 1.261zm-15.083-1.3c-.05-.039-1.179-3.866-1.264-4.29-.016-.084.146-.044 2.174.536 2.121.604 2.192.629 2.222.74.028.098.011.129-.125.223-.084.059-.769.724-1.523 1.479a63.877 63.877 0 0 1-1.39 1.367c-.016 0-.056-.025-.093-.054zm.821-4.378c-1.188-.343-2.164-.623-2.167-.626-.016-.012 1.261-4.433 1.285-4.46.022-.022 4.422 1.211 4.469 1.252.009.009-.269 1.017-.618 2.239-.576 2.02-.643 2.224-.723 2.22-.05-.003-1.059-.285-2.247-.626zm2.959.538c.012-.031.212-.723.444-1.534l.42-1.476.056.321c.093.556.265 1.188.464 1.741.106.296.187.539.181.545-.008.006-.332.101-.719.212-.389.109-.741.21-.786.224-.058.016-.075.006-.059-.034zM4.905 6.112c-1.187-.339-2.167-.635-2.18-.654-.04-.062-1.246-4.321-1.23-4.338.026-.025 4.31 1.204 4.351 1.246.047.051 1.28 4.379 1.246 4.376L4.91 6.113zm2.148-1.713l-.519-1.806-.078-.28 1.693-.483c.934-.265 1.724-.495 1.76-.508.034-.016-.083.14-.26.336A8.729 8.729 0 0 0 7.69 5.23a4.348 4.348 0 0 0-.132.561c0 .293-.115-.025-.505-1.39z" />
          </svg>
          <span>{partner.name}</span>
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-2 text-[15px] font-semibold tracking-[-0.02em]">
          <span>{partner.name}</span>
        </span>
      );
  }
}

export function TechStackMarquee({
  caption = "Built & powered with",
  partners = DEFAULT_TECH_PARTNERS,
  className,
}: {
  caption?: string;
  partners?: PartnerLogo[];
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const repeatedPartners = useMemo(
    () => [...partners, ...partners, ...partners],
    [partners]
  );

  return (
    <div className={cn("w-full bg-[#FAFBFD] py-10 sm:py-12", className)}>
      <style>{`
        @keyframes ds-marquee-${uid} {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-33.3333%, 0, 0); }
        }
        .ds-marquee-track-${uid} {
          animation: ds-marquee-${uid} 36s linear infinite;
        }
        .ds-marquee-track-${uid}:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .ds-marquee-track-${uid} {
            animation: none;
          }
        }
      `}</style>

      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
          {caption}
        </p>

        <div className="relative mt-5 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#FAFBFD] via-[#FAFBFD]/85 to-transparent sm:w-24"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#FAFBFD] via-[#FAFBFD]/85 to-transparent sm:w-24"
          />

          <div
            className={cn(
              "flex w-max items-center gap-10 text-[#102044]/75 sm:gap-14",
              `ds-marquee-track-${uid}`
            )}
          >
            {repeatedPartners.map((partner, idx) => (
              <div
                key={`${partner.name}-${idx}`}
                className="flex shrink-0 items-center select-none transition-colors duration-200 hover:text-[#244DED]"
              >
                <PartnerWordmark partner={partner} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

type PreviewTabId = "packages" | "slots" | "vault";

const PREVIEW_TABS: Array<{
  id: PreviewTabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "packages", label: "Course Packages", icon: Package },
  { id: "slots", label: "Batch Slots & Payments", icon: Clock },
  { id: "vault", label: "RTO Document Vault", icon: FileCheck2 },
];

const SAMPLE_COURSES = [
  {
    id: "car-manual",
    title: "Car Manual Training",
    meta: "15 Sessions · 60 min · Dual-control",
    tags: ["Doorstep Pickup", "RTO Test Prep"],
    defaultActive: true,
  },
  {
    id: "car-auto",
    title: "Car Automatic Training",
    meta: "15 Sessions · 60 min · Traffic & Parking",
    tags: ["RTO Test Prep"],
    defaultActive: true,
  },
  {
    id: "two-wheeler",
    title: "Two-Wheeler & Gear",
    meta: "10 Sessions · 45 min · Balance & Track",
    tags: ["Learner Track Ready"],
    defaultActive: true,
  },
];

const SAMPLE_SLOTS = [
  { key: "07:00-09:00", label: "7:00 AM – 9:00 AM", defaultOn: true },
  { key: "09:00-11:00", label: "9:00 AM – 11:00 AM", defaultOn: true },
  { key: "16:00-18:00", label: "4:00 PM – 6:00 PM", defaultOn: true },
  { key: "18:00-20:00", label: "6:00 PM – 8:00 PM", defaultOn: false },
];

const DOC_CATEGORIES = [
  { code: "LL", title: "Learner's Licence" },
  { code: "DL", title: "Driving Licence" },
  { code: "INS", title: "Vehicle Insurance" },
  { code: "FC", title: "Fitness Certificate" },
  { code: "PUC", title: "Pollution Under Control" },
  { code: "PRM", title: "School / Fleet Permit" },
];

function DriveShalaPortalPreview({ brandName }: { brandName: string }) {
  const [activeTab, setActiveTab] = useState<PreviewTabId>("packages");
  const [courseActive, setCourseActive] = useState<Record<string, boolean>>({
    "car-manual": true,
    "car-auto": true,
    "two-wheeler": true,
  });
  const [slotState, setSlotState] = useState<Record<string, boolean>>({
    "07:00-09:00": true,
    "09:00-11:00": true,
    "16:00-18:00": true,
    "18:00-20:00": false,
  });
  const [onlineEnabled, setOnlineEnabled] = useState(true);
  const [schoolPayEnabled, setSchoolPayEnabled] = useState(true);

  return (
    <div className="flex h-full w-full flex-col bg-white text-left text-[#102044] select-none md:flex-row">
      {/* Left Workspace Rail */}
      <aside
        aria-label="Portal workspace preview navigation"
        className="flex shrink-0 flex-col gap-2.5 border-b border-[#DEE4EF] bg-[#F6F8FC] p-3 md:w-[215px] md:justify-between md:border-b-0 md:border-r md:p-3.5"
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2 rounded-lg border border-[#DEE4EF] bg-white px-2.5 py-2">
            <div className="flex min-w-0 items-center gap-2">
              <img
                src="/brand/Symbol-Primary.svg"
                alt={brandName}
                className="h-5 w-5 shrink-0 object-contain"
              />
              <div className="min-w-0">
                <p className="truncate text-[12px] font-bold leading-tight text-[#102044]">
                  {brandName}
                </p>
                <p className="truncate font-mono text-[10px] text-[#64748B]">
                  School Portal
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#ECFDF3] px-2 py-0.5 font-mono text-[9.5px] font-bold text-[#086745] md:hidden">
              <CheckCircle2 className="h-2.5 w-2.5" />
              Live
            </span>
          </div>

          <div className="hidden space-y-1 md:block">
            {PREVIEW_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-[12px] font-medium transition",
                    active
                      ? "border-[#C7D5FF] bg-[#EAF0FF] font-semibold text-[#244DED]"
                      : "border-transparent text-[#52617A] hover:bg-white hover:text-[#102044]"
                  )}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Tab Switcher */}
        <div className="grid grid-cols-3 gap-1.5 md:hidden">
          {PREVIEW_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex h-9 items-center justify-center rounded-lg px-2 text-[11.5px] font-semibold transition",
                  active
                    ? "bg-[#244DED] text-white"
                    : "border border-[#DEE4EF] bg-white text-[#52617A]"
                )}
              >
                {tab.label.split(" ")[0]}
              </button>
            );
          })}
        </div>

        <div className="hidden rounded-lg border border-[#DEE4EF] bg-white px-2.5 py-2 md:block">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#102044]">
            <MapPin className="h-3 w-3 shrink-0 text-[#244DED]" />
            <span>Exact Gate Pinning</span>
          </div>
          <p className="mt-0.5 text-[10px] leading-snug text-[#64748B]">
            Ranked by real distance when learners search your city or PIN.
          </p>
        </div>
      </aside>

      {/* Main Preview Content */}
      <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DEE4EF] pb-3">
          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
              School Portal Overview
            </span>
            <h3 className="text-[14px] font-bold text-[#102044] sm:text-[15px]">
              {PREVIEW_TABS.find((t) => t.id === activeTab)?.label}
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#086745]/20 bg-[#ECFDF3] px-2.5 py-1 font-mono text-[10.5px] font-semibold text-[#086745]">
            <ShieldCheck className="h-3 w-3" />
            RTO Verified Listing Ready
          </span>
        </div>

        {activeTab === "packages" && (
          <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
            <div className="space-y-2.5">
              {SAMPLE_COURSES.map((course) => {
                const isLive = courseActive[course.id] ?? course.defaultActive;
                return (
                  <button
                    key={course.id}
                    type="button"
                    onClick={() =>
                      setCourseActive((prev) => ({ ...prev, [course.id]: !isLive }))
                    }
                    className={cn(
                      "flex w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition",
                      isLive
                        ? "border-[#DEE4EF] bg-white hover:border-[#C7D5FF]"
                        : "border-[#DEE4EF] bg-[#F6F8FC] opacity-65"
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#C7D5FF] bg-[#EAF0FF] text-[#244DED]">
                        <Car className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[13.5px] font-bold text-[#102044]">
                          {course.title}
                        </p>
                        <p className="font-mono text-[11px] text-[#64748B]">
                          {course.meta}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <div className="hidden flex-wrap gap-1 sm:flex">
                        {course.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-[#DEE4EF] bg-[#F6F8FC] px-2 py-0.5 text-[10.5px] font-medium text-[#52617A]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span
                        className={cn(
                          "rounded-md px-2 py-0.5 font-mono text-[10.5px] font-bold uppercase",
                          isLive
                            ? "bg-[#ECFDF3] text-[#086745]"
                            : "border border-[#DEE4EF] bg-[#F2F4F7] text-[#52617A]"
                        )}
                      >
                        {isLive ? "Live" : "Paused"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border border-[#DEE4EF] bg-[#F6F8FC] px-3.5 py-2.5 text-[12px] text-[#52617A]">
              Set custom course packages, durations, and doorstep pickup options directly from School Portal Settings whenever your fleet updates.
            </div>
          </div>
        )}

        {activeTab === "slots" && (
          <div className="mt-4 flex flex-1 flex-col justify-between gap-4">
            <div>
              <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                Toggle Daily Training Slots
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {SAMPLE_SLOTS.map((s) => {
                  const enabled = slotState[s.key] ?? s.defaultOn;
                  return (
                    <button
                      key={s.key}
                      type="button"
                      onClick={() =>
                        setSlotState((prev) => ({
                          ...prev,
                          [s.key]: !enabled,
                        }))
                      }
                      className={cn(
                        "flex items-center justify-between rounded-xl border px-3 py-2.5 text-left transition",
                        enabled
                          ? "border-[#244DED] bg-[#EAF0FF]/40"
                          : "border-[#DEE4EF] bg-[#F6F8FC] opacity-65"
                      )}
                    >
                      <span className="font-mono text-[12px] font-semibold text-[#102044]">
                        {s.label}
                      </span>
                      <span
                        className={cn(
                          "flex h-5 w-5 items-center justify-center rounded border",
                          enabled
                            ? "border-[#244DED] bg-[#244DED] text-white"
                            : "border-[#C2CCDD] bg-white"
                        )}
                      >
                        {enabled && <Check className="h-3 w-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  if (onlineEnabled && !schoolPayEnabled) return;
                  setOnlineEnabled((v) => !v);
                }}
                className={cn(
                  "flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition",
                  onlineEnabled
                    ? "border-[#244DED] bg-[#EAF0FF]/50"
                    : "border-[#DEE4EF] bg-white opacity-60"
                )}
              >
                <div className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-[#244DED]" />
                  <span className="text-[12.5px] font-semibold text-[#102044]">
                    Pay Online (Razorpay)
                  </span>
                </div>
                <span className={cn("font-mono text-[11px] font-bold", onlineEnabled ? "text-[#244DED]" : "text-[#64748B]")}>
                  {onlineEnabled ? "ON" : "OFF"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (schoolPayEnabled && !onlineEnabled) return;
                  setSchoolPayEnabled((v) => !v);
                }}
                className={cn(
                  "flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition",
                  schoolPayEnabled
                    ? "border-[#244DED] bg-[#EAF0FF]/50"
                    : "border-[#DEE4EF] bg-white opacity-60"
                )}
              >
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4 text-[#244DED]" />
                  <span className="text-[12.5px] font-semibold text-[#102044]">
                    Reserve — Pay at School
                  </span>
                </div>
                <span className={cn("font-mono text-[11px] font-bold", schoolPayEnabled ? "text-[#244DED]" : "text-[#64748B]")}>
                  {schoolPayEnabled ? "ON" : "OFF"}
                </span>
              </button>
            </div>
          </div>
        )}

        {activeTab === "vault" && (
          <div className="mt-4 flex flex-1 flex-col justify-between gap-4">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {DOC_CATEGORIES.map((doc) => (
                <div
                  key={doc.code}
                  className="rounded-xl border border-[#DEE4EF] bg-[#F6F8FC] p-3"
                >
                  <span className="inline-block rounded bg-[#102044] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                    {doc.code}
                  </span>
                  <p className="mt-2 text-[12.5px] font-semibold text-[#102044]">
                    {doc.title}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-[#DEE4EF] bg-[#F6F8FC] px-3.5 py-2.5 text-[12px] text-[#52617A]">
              Track student licence deadlines and fleet certificates cleanly with automated WhatsApp reminders sent from your linked school number.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export const SkylineFreelanceHero = React.forwardRef<
  HTMLElement,
  SkylineFreelanceHeroProps
>(function SkylineFreelanceHero(
  {
    brandName = "DriveShala",
    headlineLine1 = "Run your driving",
    headlineLine2 = "school like a pro",
    subheadline = "List your pinned school location on DriveShala Search, manage course packages and training slots, and automate RTO document renewal alerts.",
    primaryCtaLabel = "Register your school",
    primaryCtaHref = "https://school.driveshala.com/register",
    primaryCtaTo,
    secondaryCtaLabel = "See portal preview",
    secondaryCtaHref,
    secondaryCtaTo,
    navItems = DEFAULT_NAV_ITEMS,
    dashboardImageUrl = "",
    dashboardImageAlt = "DriveShala interactive showcase preview",
    trustedByText = "Built & powered with",
    partners = DEFAULT_TECH_PARTNERS,
    tiltAngle = 16,
    showNavbar = false,
    showcaseContent,
    overflowVisibleShowcase = false,
    onPrimaryCtaClick,
    onSecondaryCtaClick,
    className,
  },
  ref
) {
  const reducedMotion = Boolean(useReducedMotion());
  const uid = useId().replace(/:/g, "");
  const navPillLayoutId = `nav-pill-${uid}`;
  const dashboardRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState<string>("");
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  const clampedTilt = Math.max(
    0,
    Math.min(35, Number.isFinite(tiltAngle) ? tiltAngle : 16)
  );
  const tiltCapMv = useMotionValue(1);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 767px)");
    const syncCap = () => {
      tiltCapMv.set(mq.matches ? 0 : 1);
    };
    syncCap();
    mq.addEventListener("change", syncCap);
    return () => mq.removeEventListener("change", syncCap);
  }, [tiltCapMv]);

  const rawScrollProgress = useMotionValue(0);
  const smoothScrollProgress = useSpring(rawScrollProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.45,
  });
  const rawFocusFlatten = useMotionValue(0);
  const smoothFocusFlatten = useSpring(rawFocusFlatten, {
    stiffness: 210,
    damping: 26,
    mass: 0.45,
  });

  const activeScrollFactor = useTransform(
    [smoothScrollProgress, smoothFocusFlatten],
    ([scroll, focus]: number[]) => {
      const s = Math.max(0, Math.min(1, scroll));
      const f = Math.max(0, Math.min(1, focus));
      return (1 - s) * (1 - f);
    }
  );

  const dashboardRotateX = useTransform(
    [activeScrollFactor, tiltCapMv],
    ([t, cap]: number[]) => (reducedMotion ? 0 : t * clampedTilt * cap)
  );
  const dashboardScale = useTransform(
    [activeScrollFactor, tiltCapMv],
    ([t, cap]: number[]) => (reducedMotion ? 1 : 1 - t * 0.05 * cap)
  );
  const dashboardTranslateY = useTransform(
    [activeScrollFactor, tiltCapMv],
    ([t, cap]: number[]) => (reducedMotion ? 0 : t * 18 * cap)
  );
  const bezelSheenOpacity = useTransform(
    activeScrollFactor,
    (t) => (reducedMotion ? 0.15 : 0.18 + t * 0.47)
  );
  const cloudFarY = useTransform(
    smoothScrollProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [0, -22]
  );
  const cloudNearY = useTransform(
    smoothScrollProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [0, -48]
  );

  useEffect(() => {
    const updateScrollState = () => {
      const windowY = typeof window !== "undefined" ? window.scrollY : 0;
      let ancestorY = 0;
      let parent = sectionRef.current?.parentElement ?? null;
      while (parent) {
        if (parent.scrollTop > 0) {
          ancestorY = Math.max(ancestorY, parent.scrollTop);
        }
        parent = parent.parentElement;
      }

      const activeScrollY = Math.max(windowY, ancestorY);
      setIsScrolled(activeScrollY > 40);

      const progress = Math.max(
        0,
        Math.min(1, activeScrollY / SCROLL_SCRUB_DISTANCE)
      );
      rawScrollProgress.set(progress);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    document.addEventListener("scroll", updateScrollState, {
      passive: true,
      capture: true,
    });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      document.removeEventListener("scroll", updateScrollState, {
        capture: true,
      });
    };
  }, [rawScrollProgress]);

  const setMergedRef = (node: HTMLElement | null) => {
    sectionRef.current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  const handleSecondaryCta = () => {
    onSecondaryCtaClick?.();
    if (!secondaryCtaHref && !secondaryCtaTo) {
      dashboardRef.current?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "center",
      });
    }
  };

  const headlineLine1Words = useMemo(
    () => headlineLine1.trim().split(/\s+/).filter(Boolean),
    [headlineLine1]
  );
  const headlineLine2Words = useMemo(
    () => headlineLine2.trim().split(/\s+/).filter(Boolean),
    [headlineLine2]
  );
  const subheadlineWords = useMemo(
    () => subheadline.trim().split(/\s+/).filter(Boolean),
    [subheadline]
  );

  const highlightedNav = hoveredNav ?? activeNav;

  const primaryCtaClass =
    "group relative inline-flex h-11 items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full bg-gradient-to-b from-[#476BFA] via-[#244DED] to-[#193AC4] px-5 text-[13.5px] font-semibold text-white shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.28),0_12px_28px_-10px_rgba(36,77,237,0.45)] transition-transform duration-200 hover:-translate-y-[1px] sm:h-12 sm:px-7 sm:text-[14px]";

  const secondaryCtaClass =
    "inline-flex h-11 items-center justify-center whitespace-nowrap rounded-full border border-[#DEE4EF] bg-white/90 px-5 text-[13.5px] font-semibold text-[#102044] backdrop-blur-xl transition hover:border-[#244DED]/40 hover:bg-white sm:h-12 sm:px-7 sm:text-[14px]";

  return (
    <section
      ref={setMergedRef}
      aria-label={`${brandName} Hero Showcase`}
      className={cn(
        "relative w-full overflow-x-clip bg-[#FAFBFD] text-[#102044] antialiased",
        className
      )}
    >
      {showNavbar && (
        <div className="sticky top-0 z-40 h-0 w-full overflow-visible">
          <div className="w-full px-4 pt-3 sm:px-6 sm:pt-4">
            <motion.header
              layout={!reducedMotion}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className={cn(
                "mx-auto flex items-center justify-between border backdrop-blur-md",
                isScrolled
                  ? "max-w-[780px] rounded-full border-[#DEE4EF] bg-white/90 px-3.5 py-2 shadow-sm sm:px-5"
                  : "max-w-[1160px] rounded-full border-transparent bg-transparent px-2 py-2.5 backdrop-blur-none"
              )}
            >
              <a
                href="/"
                className="inline-flex items-center gap-2 rounded-full px-1.5 py-1 text-[#102044]"
              >
                <img
                  src="/brand/Horizontal-Primary.svg"
                  alt={brandName}
                  className="h-7 w-auto object-contain"
                />
              </a>

              <nav
                aria-label="Primary navigation"
                onMouseLeave={() => setHoveredNav(null)}
                className="hidden items-center gap-0.5 md:flex"
              >
                {navItems.map((item) => {
                  const isHighlighted = highlightedNav === item.label;
                  return (
                    <a
                      key={item.label}
                      href={item.href || "#"}
                      onMouseEnter={() => setHoveredNav(item.label)}
                      onFocus={() => setHoveredNav(item.label)}
                      onBlur={() => setHoveredNav(null)}
                      onClick={() => setActiveNav(item.label)}
                      className={cn(
                        "relative rounded-full px-3.5 py-1.5 text-[14px] font-medium transition-colors",
                        isHighlighted ? "text-[#102044]" : "text-[#52617A] hover:text-[#102044]"
                      )}
                    >
                      {isHighlighted && (
                        <motion.span
                          layoutId={reducedMotion ? undefined : navPillLayoutId}
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-full bg-white/85 shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </a>
                  );
                })}
              </nav>

              <div className="flex items-center gap-2">
                <a
                  href={primaryCtaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden rounded-full bg-[#244DED] px-5 py-2 text-[13.5px] font-semibold text-white transition hover:bg-[#193AC4] md:inline-flex"
                >
                  {primaryCtaLabel}
                </a>
                <button
                  type="button"
                  aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={mobileMenuOpen}
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DEE4EF] bg-white text-[#102044] md:hidden"
                >
                  {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </button>
              </div>
            </motion.header>

            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                  className="mx-auto mt-2 max-w-[780px] rounded-2xl border border-[#DEE4EF] bg-white p-3 shadow-lg md:hidden"
                >
                  <div className="flex flex-col gap-1">
                    {navItems.map((item) => (
                      <a
                        key={item.label}
                        href={item.href || "#"}
                        onClick={() => {
                          setActiveNav(item.label);
                          setMobileMenuOpen(false);
                        }}
                        className="w-full rounded-xl px-3.5 py-2 text-left text-[14px] font-medium text-[#102044]"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Atmospheric Skylight Backdrop & Volumetric Mist Clouds */}
      <div
        className={cn(
          "relative w-full overflow-hidden border-b border-[#DEE4EF] bg-[linear-gradient(180deg,#E0E8FF_0%,#F0F4FF_38%,#F6F8FC_72%,#FAFBFD_100%)]",
          showNavbar ? "pt-[80px]" : "pt-8 sm:pt-12"
        )}
      >
        <motion.div
          aria-hidden="true"
          style={{ y: cloudFarY }}
          className="pointer-events-none absolute inset-x-0 top-4 z-[1] mx-auto max-w-[1680px]"
        >
          <motion.div
            initial={reducedMotion ? { opacity: 0.8 } : { opacity: 0, x: -32 }}
            animate={{ opacity: 0.8, x: 0 }}
            transition={{ duration: 0.9, delay: 0.04, ease: SMOOTH_EASE }}
            className="absolute -left-36 top-2 h-[240px] w-[460px] sm:-left-20 sm:h-[290px] sm:w-[540px]"
          >
            <VolumetricMistBank
              side="left"
              fillClass="fill-white/80"
              highlightClass="fill-white"
              shadeClass="fill-[#C7D5FF]/45"
              uid={`far-${uid}`}
            />
          </motion.div>
          <motion.div
            initial={reducedMotion ? { opacity: 0.8 } : { opacity: 0, x: 32 }}
            animate={{ opacity: 0.8, x: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: SMOOTH_EASE }}
            className="absolute -right-36 top-0 h-[250px] w-[480px] sm:-right-20 sm:h-[300px] sm:w-[560px]"
          >
            <VolumetricMistBank
              side="right"
              fillClass="fill-white/80"
              highlightClass="fill-white"
              shadeClass="fill-[#C7D5FF]/45"
              uid={`far-${uid}`}
            />
          </motion.div>
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={{ y: cloudNearY }}
          className="pointer-events-none absolute inset-x-0 top-24 z-[2] mx-auto max-w-[1680px]"
        >
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: -44 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.0, delay: 0.1, ease: SMOOTH_EASE }}
            className="absolute -left-44 top-8 h-[260px] w-[500px] sm:-left-28 sm:h-[320px] sm:w-[600px]"
          >
            <VolumetricMistBank
              side="left"
              fillClass="fill-white/95"
              highlightClass="fill-white"
              shadeClass="fill-[#DEE4EF]/55"
              uid={`near-${uid}`}
            />
          </motion.div>
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 44 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.0, delay: 0.14, ease: SMOOTH_EASE }}
            className="absolute -right-44 top-4 h-[270px] w-[520px] sm:-right-28 sm:h-[330px] sm:w-[620px]"
          >
            <VolumetricMistBank
              side="right"
              fillClass="fill-white/95"
              highlightClass="fill-white"
              shadeClass="fill-[#DEE4EF]/55"
              uid={`near-${uid}`}
            />
          </motion.div>
        </motion.div>

        {/* Optical anti-banding grain */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] h-full w-full opacity-[0.025]"
        >
          <filter id={`sky-grain-${uid}`}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter={`url(#sky-grain-${uid})`} />
        </svg>

        {/* Hero Copy + CTAs */}
        <div className="relative z-10 mx-auto max-w-6xl px-4 pb-0 pt-4 text-center sm:px-6 sm:pt-8">
          <h1 className="mx-auto max-w-[820px] text-balance font-display text-[28px] font-bold leading-[1.09] tracking-[-0.035em] text-[#102044] sm:text-[50px] lg:text-[60px]">
            <span className="block">
              {headlineLine1Words.map((word, idx) => (
                <React.Fragment key={`h1-l1-${idx}`}>
                  <motion.span
                    initial={
                      reducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 12, filter: "blur(10px)" }
                    }
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                      duration: 0.52,
                      delay: 0.08 + idx * 0.055,
                      ease: SMOOTH_EASE,
                    }}
                    className="inline-block will-change-[transform,opacity,filter]"
                  >
                    {word}
                  </motion.span>
                  {idx < headlineLine1Words.length - 1 ? " " : null}
                </React.Fragment>
              ))}
            </span>
            <span className="block">
              {headlineLine2Words.map((word, idx) => {
                const globalIdx = headlineLine1Words.length + idx;
                return (
                  <React.Fragment key={`h1-l2-${idx}`}>
                    <motion.span
                      initial={
                        reducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 12, filter: "blur(10px)" }
                      }
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{
                        duration: 0.52,
                        delay: 0.08 + globalIdx * 0.055,
                        ease: SMOOTH_EASE,
                      }}
                      className="inline-block will-change-[transform,opacity,filter]"
                    >
                      {word}
                    </motion.span>
                    {idx < headlineLine2Words.length - 1 ? " " : null}
                  </React.Fragment>
                );
              })}
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-[580px] text-pretty text-[14.5px] leading-[1.65] text-[#52617A] sm:text-[16.5px]">
            {subheadlineWords.map((word, idx) => (
              <React.Fragment key={`sub-${idx}`}>
                <motion.span
                  initial={
                    reducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 6, filter: "blur(6px)" }
                  }
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.4,
                    delay: 0.34 + idx * 0.02,
                    ease: SMOOTH_EASE,
                  }}
                  className="inline-block will-change-[transform,opacity,filter]"
                >
                  {word}
                </motion.span>
                {idx < subheadlineWords.length - 1 ? " " : null}
              </React.Fragment>
            ))}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <motion.div
              initial={
                reducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 10, scale: 0.97, filter: "blur(6px)" }
              }
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.48, delay: 0.44, ease: SMOOTH_EASE }}
            >
              {primaryCtaTo ? (
                <Link to={primaryCtaTo} onClick={onPrimaryCtaClick} className={primaryCtaClass}>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[340%]"
                  />
                  <span className="relative z-10">{primaryCtaLabel}</span>
                  <ArrowRight className="relative z-10 h-4 w-4" />
                </Link>
              ) : primaryCtaHref ? (
                <a
                  href={primaryCtaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onPrimaryCtaClick}
                  className={primaryCtaClass}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[340%]"
                  />
                  <span className="relative z-10">{primaryCtaLabel}</span>
                  <ArrowUpRight className="relative z-10 h-4 w-4" />
                </a>
              ) : (
                <button type="button" onClick={onPrimaryCtaClick} className={primaryCtaClass}>
                  <span className="relative z-10">{primaryCtaLabel}</span>
                </button>
              )}
            </motion.div>

            <motion.div
              initial={
                reducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 10, scale: 0.97, filter: "blur(6px)" }
              }
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.48, delay: 0.52, ease: SMOOTH_EASE }}
            >
              {secondaryCtaTo ? (
                <Link to={secondaryCtaTo} onClick={onSecondaryCtaClick} className={secondaryCtaClass}>
                  {secondaryCtaLabel}
                </Link>
              ) : secondaryCtaHref ? (
                <a
                  href={secondaryCtaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onSecondaryCtaClick}
                  className={secondaryCtaClass}
                >
                  {secondaryCtaLabel}
                </a>
              ) : (
                <button type="button" onClick={handleSecondaryCta} className={secondaryCtaClass}>
                  {secondaryCtaLabel}
                </button>
              )}
            </motion.div>
          </div>

          {/* Scroll-Scrubbed 3D Showcase Frame */}
          <div
            ref={dashboardRef}
            style={{ perspective: "1200px" }}
            onFocusCapture={(e) => {
              const target = e.target;
              if (
                target instanceof HTMLInputElement ||
                target instanceof HTMLSelectElement ||
                target instanceof HTMLTextAreaElement
              ) {
                rawFocusFlatten.set(1);
              }
            }}
            onBlurCapture={(e) => {
              const next = e.relatedTarget;
              const stillEditingField =
                next instanceof HTMLInputElement ||
                next instanceof HTMLSelectElement ||
                next instanceof HTMLTextAreaElement;
              if (!stillEditingField) {
                rawFocusFlatten.set(0);
              }
            }}
            className="mx-auto mt-7 -mb-[2px] max-w-[1080px] sm:mt-12"
          >
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: SMOOTH_EASE }}
              style={{
                rotateX: dashboardRotateX,
                scale: dashboardScale,
                y: dashboardTranslateY,
                transformOrigin: "50% 100%",
                willChange: "transform",
              }}
              className="relative rounded-t-[20px] rounded-b-none border border-b-0 border-[#DEE4EF] bg-white/85 p-2 pb-0 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_-12px_40px_-18px_rgba(16,32,68,0.16)] sm:rounded-t-[26px] sm:p-3 sm:pb-0"
            >
              <motion.div
                aria-hidden="true"
                style={{ opacity: bezelSheenOpacity }}
                className="pointer-events-none absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent"
              />

              <div
                className={cn(
                  "relative min-h-[380px] w-full rounded-t-[14px] rounded-b-none border border-b-0 border-[#DEE4EF] bg-white sm:rounded-t-[18px]",
                  overflowVisibleShowcase ? "overflow-visible" : "overflow-hidden"
                )}
              >
                {showcaseContent ? (
                  showcaseContent
                ) : dashboardImageUrl && !imgError ? (
                  <img
                    key={dashboardImageUrl}
                    src={dashboardImageUrl}
                    alt={dashboardImageAlt}
                    loading="eager"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <DriveShalaPortalPreview brandName={brandName} />
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Monochrome Infrastructure / Built-With Marquee */}
      <TechStackMarquee caption={trustedByText} partners={partners} />
    </section>
  );
});

SkylineFreelanceHero.displayName = "SkylineFreelanceHero";

export default SkylineFreelanceHero;
