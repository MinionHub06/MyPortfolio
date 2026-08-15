import { notFound } from "next/navigation";
import GlideBackground from "../components/GlideBackground";
import SectionChat from "../components/SectionChat";
import {
  SECTION_SLUGS,
  chips,
  isSectionSlug,
  type SectionSlug,
} from "../data/sections";

type PageProps = {
  params: Promise<{ section: string }>;
};

export function generateStaticParams() {
  return SECTION_SLUGS.map((section) => ({ section }));
}

export default async function SectionPage({ params }: PageProps) {
  const { section } = await params;

  if (!isSectionSlug(section)) {
    notFound();
  }

  const chip = chips.find((c) => c.slug === section);
  if (!chip) {
    notFound();
  }

  return (
    <>
      <GlideBackground />
      <SectionChat
        slug={section as SectionSlug}
        label={chip.label}
      />
    </>
  );
}
