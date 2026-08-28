import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { About } from "@/components/landing/about";
import { Services } from "@/components/landing/services";
import { Training } from "@/components/landing/training";
import { Contact } from "@/components/landing/contact";
import { Footer } from "@/components/landing/footer";
import { OrganizationJsonLd } from "@/components/seo/json-ld";
import { sanityFetch } from "@/sanity/lib/client";
import {
  NAVIGATION_QUERY,
  HERO_QUERY,
  ABOUT_QUERY,
  SERVICES_QUERY,
  TRAINING_QUERY,
  CONTACT_QUERY,
} from "@/sanity/queries/landing";
import {
  NavigationData,
  HeroData,
  AboutData,
  ServicesData,
  TrainingData,
  ContactData,
} from "@/types/landing";

export const revalidate = 60;

export default async function Home() {
  let navData: NavigationData | undefined;
  let heroData: HeroData | undefined;
  let aboutData: AboutData | undefined;
  let servicesData: ServicesData | undefined;
  let trainingData: TrainingData | undefined;
  let contactData: ContactData | undefined;

  try {
    const [
      navResult,
      heroResult,
      aboutResult,
      servicesResult,
      trainingResult,
      contactResult,
    ] = await Promise.all([
      sanityFetch<NavigationData>({ query: NAVIGATION_QUERY }),
      sanityFetch<HeroData>({ query: HERO_QUERY }),
      sanityFetch<AboutData>({ query: ABOUT_QUERY }),
      sanityFetch<ServicesData>({ query: SERVICES_QUERY }),
      sanityFetch<TrainingData>({ query: TRAINING_QUERY }),
      sanityFetch<ContactData>({ query: CONTACT_QUERY }),
    ]);

    navData = navResult || undefined;
    heroData = heroResult || undefined;
    aboutData = aboutResult || undefined;
    servicesData = servicesResult || undefined;
    trainingData = trainingResult || undefined;
    contactData = contactResult || undefined;
  } catch (error) {
    console.error("Failed to fetch Sanity content for landing page:", error);
    // Fallbacks inside components handle undefined gracefully
  }

  return (
    <>
      <OrganizationJsonLd />
      <Navbar data={navData} />
      <main>
        <Hero data={heroData} />
        <About data={aboutData} />
        <Services data={servicesData} />
        <Training data={trainingData} />
        <Contact data={contactData} />
      </main>
      <Footer />
    </>
  );
}


