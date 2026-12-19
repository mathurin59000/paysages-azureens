import heroImg from "@/assets/hero-garden.webp";
import logo from "@/assets/logo_round_288x288.webp";
import Image from "next/image";

const HeroSection = () => (
  <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0">
      <Image
        src={heroImg}
        alt="Jardin méditerranéen paysagiste Côte d'Azur"
        className="w-full h-full object-cover"
        sizes="100vw"
        preload
      />
      <div className="absolute inset-0 bg-foreground/40" />
    </div>

    <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
      <Image
        src={logo}
        alt="Paysages Azuréens logo"
        className="w-28 md:w-36 mx-auto mb-8 drop-shadow-lg"
        loading="eager"
      />
      <h1
        className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold text-cream leading-tight mb-6"
      >
        Paysagiste sur la Côte d&apos;Azur : création & entretien de jardins méditerranéens
      </h1>
      <p
        className="font-body text-cream/80 text-lg md:text-xl mb-10 font-light max-w-xl mx-auto"
      >
        Conception, création et entretien de jardins, terrasses et abords de piscine à Nice, Cannes, Antibes, Grasse et dans les communes voisines.
      </p>
      <a
        href="#contact"
        className="inline-block px-8 py-4 bg-primary text-primary-foreground font-body text-sm tracking-widest uppercase rounded-sm hover:bg-accent transition-colors duration-300"
      >
        Demander un devis
      </a>
    </div>
  </section>
);

export default HeroSection;
