import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { About } from "@/components/landing/about";
import { sanityFetch } from "@/sanity/lib/client";
import { NAVIGATION_QUERY, HERO_QUERY, ABOUT_QUERY } from "@/sanity/queries/landing";
import { NavigationData, HeroData, AboutData } from "@/types/landing";

export const revalidate = 0; // Fresh content fetch during development/editing

export default async function Home() {
  let navData: NavigationData | undefined;
  let heroData: HeroData | undefined;
  let aboutData: AboutData | undefined;

  try {
    const [navResult, heroResult, aboutResult] = await Promise.all([
      sanityFetch<NavigationData>({ query: NAVIGATION_QUERY }),
      sanityFetch<HeroData>({ query: HERO_QUERY }),
      sanityFetch<AboutData>({ query: ABOUT_QUERY }),
    ]);

    navData = navResult || undefined;
    heroData = heroResult || undefined;
    aboutData = aboutResult || undefined;
  } catch (error) {
    console.error("Failed to fetch Sanity content for landing page:", error);
    // Fallbacks inside components handle undefined gracefully
  }

  return (
    <>
      <Navbar data={navData} />
      <main>
        <Hero data={heroData} />
        <About data={aboutData} />
      </main>
    </>
  );
}
