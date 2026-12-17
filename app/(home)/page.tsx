import { Hero } from '@/components/home/hero';
import { StatsBand } from '@/components/home/stats-band';
import { VendorMarquee } from '@/components/home/vendor-marquee';
import { ProductBento } from '@/components/home/product-bento';
import { ChipMatrix } from '@/components/home/chip-matrix';
import { LatestReleases } from '@/components/home/latest-releases';
import { About } from '@/components/home/about';
import { RoadmapTeaser } from '@/components/home/roadmap-teaser';

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <StatsBand />
      <VendorMarquee />
      <ProductBento />
      <ChipMatrix />
      <LatestReleases />
      <RoadmapTeaser />
      <About />
    </main>
  );
}
