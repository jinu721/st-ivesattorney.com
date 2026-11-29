import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumb, Container } from "@/components/site/ui";

/**
 * Opening band for inner pages: breadcrumb, title and intro on the left,
 * a photo on the right — the same split as the home hero.
 */
export function PageIntro({
  crumb,
  title,
  intro,
  image = "/images/hero-office.jpg",
  imageAlt = "Modern office building against a blue sky",
  imagePosition = "object-[50%_30%]",
}: {
  crumb: string;
  title: ReactNode;
  intro?: ReactNode;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
}) {
  return (
    <section className="border-b border-line bg-white">
      <Container className="grid lg:grid-cols-[1fr_1.15fr]">
        <div className="flex flex-col justify-center py-10 lg:py-14 lg:pr-12">
          <Breadcrumb current={crumb} />
          <h1 className="mt-6 text-[2.3rem] leading-[1.15] sm:text-[2.75rem]">{title}</h1>
          {intro && <p className="mt-4 max-w-[52ch] text-[1.05rem] leading-relaxed">{intro}</p>}
        </div>
        <div className="relative -mx-4 h-[220px] sm:-mx-6 sm:h-[300px] lg:mx-0 lg:h-auto lg:min-h-[320px]">
          <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 1024px) 55vw, 100vw" className={`object-cover ${imagePosition}`} />
        </div>
      </Container>
    </section>
  );
}
