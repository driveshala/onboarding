import { SkylineFreelanceHero } from "@/components/ui/skyline-freelance-hero";

const settings = {
  brandName: "DriveShala",
  headlineLine1: "Run your driving",
  headlineLine2: "school like a pro",
  primaryCtaLabel: "Register your school",
  secondaryCtaLabel: "See portal preview",
  tiltAngle: 18,
};

export default function SkylineFreelanceHeroDemo(
  props: Partial<typeof settings>
) {
  const config = { ...settings, ...props };

  return (
    <div className="w-full">
      <SkylineFreelanceHero
        brandName={config.brandName}
        headlineLine1={config.headlineLine1}
        headlineLine2={config.headlineLine2}
        primaryCtaLabel={config.primaryCtaLabel}
        secondaryCtaLabel={config.secondaryCtaLabel}
        tiltAngle={config.tiltAngle}
        showNavbar={false}
      />
    </div>
  );
}

export { SkylineFreelanceHeroDemo };
