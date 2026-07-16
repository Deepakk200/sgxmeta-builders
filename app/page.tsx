import { generateMetadataFor } from '@/config/routes';
import { Hero } from './_home/hero';
import { StatsSection } from './_home/stats';

export function generateMetadata() {
  return generateMetadataFor.home();
}


export default function Home() {
  return (
    <main id="main">
      {/* Dark-crimson band — headline + layered product visual + "Who Can Apply?" eligibility. */}
      <Hero />

      {/* Light stats row — closes the page at the screenshot's scope (global Footer follows). */}
      <StatsSection />
    </main>
  );
}
