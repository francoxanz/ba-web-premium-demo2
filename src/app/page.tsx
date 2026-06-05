import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroProjectTrigger } from "@/components/HeroProjectTrigger";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { ProjectGallery } from "@/components/ProjectGallery";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { contact } from "@/data/contact";
import { projects } from "@/data/projects";
import Image from "next/image";

const baImages = {
  hero: "/images/ba/proyectos/casa-gba/casa-gba-03.jpg",
  heroCard: "/images/ba/proyectos/casa-gba/casa-gba-02.jpg",
  studio: "/images/ba/oficinas/oficinas-ba-02.jpg",
  office: "/images/ba/oficinas/img-ba.png",
  differential: "/images/ba/proceso/pasos.png",
  development: "/images/ba/desarrollos/sp-golf-serie-811/sp-golf-811-01.jpg"
};

const metrics = [
  {
    value: "+500",
    label: "m² en vivienda premium destacada",
    href: "#proyectos",
    ariaLabel: "Ir a Proyectos destacados"
  },
  {
    value: "5",
    label: "etapas de acompañamiento integral",
    href: "#proceso",
    ariaLabel: "Ir a Proceso BA"
  },
  {
    value: "1",
    label: "dirección: diseño, obra y entrega",
    href: "#diferencial",
    ariaLabel: "Ir a Diferencial BA"
  },
  {
    value: "71",
    label: "Reconquista, Yerba Buena",
    href: contact.mapsUrl,
    ariaLabel: "Abrir ubicación de Reconquista 71, Yerba Buena en Google Maps",
    external: true
  }
];

const services = [
  {
    title: "Arquitectura residencial",
    text: "Casas a medida con lectura precisa del lote, la vida cotidiana, la luz y la forma de habitar."
  },
  {
    title: "Proyecto y dirección",
    text: "Documentación, presupuesto, materiales, coordinación técnica y seguimiento de obra."
  },
  {
    title: "Desarrollos inmobiliarios",
    text: "Productos residenciales pensados para construir valor patrimonial, demanda y permanencia."
  },
  {
    title: "Interiorismo y materialidad",
    text: "Decisiones de terminación, proporción, textura y atmósfera para completar la experiencia espacial."
  }
];

const materials = [
  {
    title: "Hormigón",
    text: "Estructura, presencia y una lectura honesta de la construcción."
  },
  {
    title: "Piedra",
    text: "Peso, textura y arraigo material para proyectos con permanencia."
  },
  {
    title: "Madera",
    text: "Calidez medida para equilibrar la fuerza de los planos y volúmenes."
  },
  {
    title: "Luz natural",
    text: "Aberturas, sombras y orientación pensadas como parte del proyecto."
  },
  {
    title: "Proporción",
    text: "Una arquitectura serena, con escala y relaciones espaciales claras."
  },
  {
    title: "Funcionalidad",
    text: "Plantas eficientes que acompañan la vida real sin perder carácter."
  }
];

const founders = [
  {
    name: "Dirección de diseño",
    role: "Concepto, lenguaje y experiencia espacial",
    text: "Define la identidad arquitectónica, la proporción y las decisiones que sostienen el valor visual del proyecto."
  },
  {
    name: "Dirección de obra",
    role: "Presupuesto, ejecución y control técnico",
    text: "Acompaña la construcción para que materiales, tiempos y detalles respondan al proyecto aprobado."
  }
];

const faqs = [
  {
    question: "¿Trabajan solo en Yerba Buena?",
    answer:
      "La oficina está en Yerba Buena, Tucumán, y el estudio desarrolla proyectos residenciales e inmobiliarios según alcance, ubicación y factibilidad."
  },
  {
    question: "¿Pueden encargarse del proyecto y la obra?",
    answer:
      "Sí. El diferencial BA es diseñar y construir: acompañar desde la idea inicial, el proyecto y el presupuesto hasta la ejecución y entrega."
  },
  {
    question: "¿Trabajan con inversores?",
    answer:
      "Sí. También abordan desarrollos inmobiliarios orientados a construir patrimonio, producto residencial y valor de largo plazo."
  },
  {
    question: "¿Las imágenes corresponden a proyectos reales?",
    answer:
      "Sí. La web incorpora una selección inicial de obras, oficinas y desarrollos de BA para presentar su lenguaje arquitectónico con material propio."
  }
];

export default function Home() {
  return (
    <main id="inicio" className="min-w-0 overflow-x-hidden bg-warm text-carbon">
      <Header />

      <section className="relative min-h-screen bg-carbon pt-16 text-warm md:pt-20">
        <div className="absolute inset-0">
          <Image
            src={baImages.hero}
            alt="Casa GBA, vivienda premium de BA Arquitectos"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-58"
            style={{ objectPosition: "center" }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#12110f_0%,rgba(18,17,15,0.94)_36%,rgba(18,17,15,0.48)_72%,rgba(18,17,15,0.82)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-carbon to-transparent" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl items-center px-4 pb-7 pt-10 md:min-h-[calc(100vh-5rem)] md:px-8 md:pb-12 md:pt-24">
          <div className="w-full">
            <div className="grid items-center gap-7 lg:grid-cols-[minmax(0,1.08fr)_minmax(380px,0.72fr)] xl:gap-14">
            <Reveal className="max-w-[900px]">
              <div className="mb-6 flex flex-wrap items-center gap-3 md:mb-9 md:gap-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-copper md:text-xs md:tracking-[0.35em]">
                  Yerba Buena, Tucumán
                </p>
                <span className="h-px w-10 bg-copper/45 md:w-16" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-warm/62 md:text-xs md:tracking-[0.24em]">
                  Diseño + Proyecto + Obra
                </p>
              </div>
              <h1 className="text-balance max-w-[860px] font-serif text-[clamp(2.75rem,13vw,4.15rem)] font-medium leading-[0.94] tracking-tight md:text-[clamp(4.4rem,6.5vw,6.65rem)] md:leading-[0.92]">
                Arquitectura y desarrollos con identidad
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-warm/76 md:mt-7 md:text-xl md:leading-8">
                Diseñamos, proyectamos y construimos espacios pensados para
                perdurar: casas, obras y desarrollos con materialidad fuerte,
                proporción y dirección profesional.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row md:mt-9">
                <a
                  href="#proyectos"
                  className="w-full border border-stone/50 bg-warm px-7 py-4 text-center text-xs font-semibold uppercase tracking-[0.2em] text-carbon transition-colors hover:bg-stone sm:w-auto"
                >
                  Ver proyectos
                </a>
                <a
                  href={contact.whatsappMessageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full border border-copper/70 bg-copper/10 px-7 py-4 text-center text-xs font-semibold uppercase tracking-[0.2em] text-warm transition-colors hover:bg-copper hover:text-white sm:w-auto"
                >
                  Solicitar asesoramiento
                </a>
              </div>
            </Reveal>

              <Reveal className="relative">
                <HeroProjectTrigger
                  projectId="casa-gba"
                  className="group relative mx-auto block w-full max-w-[360px] cursor-pointer text-left no-underline outline-none focus-visible:ring-2 focus-visible:ring-copper/55 lg:ml-auto lg:max-w-[430px]"
                >
                  <div className="absolute -left-3 top-6 h-[76%] w-full border border-copper/24 md:-left-6 md:top-10 md:h-[78%]" />
                  <div className="relative min-h-[250px] overflow-hidden border border-stone/20 bg-carbon shadow-[0_28px_70px_rgba(0,0,0,0.28)] transition-all duration-500 group-hover:border-copper/55 group-hover:shadow-[0_34px_86px_rgba(0,0,0,0.38)] md:min-h-[360px] lg:min-h-[560px] lg:shadow-[0_36px_90px_rgba(0,0,0,0.34)]">
                    <Image
                      src={baImages.heroCard}
                      alt="Galería y piscina de Casa GBA"
                      fill
                      priority
                      sizes="(min-width: 1024px) 430px, 92vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                      style={{ objectPosition: "center" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-carbon/64 via-carbon/6 to-transparent transition-opacity duration-500 group-hover:opacity-86" />
                  </div>
                  <div className="absolute -bottom-4 left-4 right-4 border border-stone/18 bg-carbon/86 p-4 text-warm shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-all duration-500 group-hover:-translate-y-1 group-hover:border-copper/45 group-hover:bg-carbon/92 md:-left-8 md:bottom-10 md:right-auto md:max-w-[310px] md:p-5">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-copper md:text-[10px] md:tracking-[0.28em]">
                      Proyecto destacado
                    </p>
                    <h2 className="mt-2 font-serif text-3xl leading-none md:mt-3 md:text-4xl">
                      Casa GBA
                    </h2>
                    <p className="mt-3 text-[10px] uppercase leading-5 tracking-[0.14em] text-warm/64 md:mt-4 md:text-xs md:tracking-[0.16em]">
                      Vivienda premium · San Pablo Country · 502 m²
                    </p>
                  </div>
                </HeroProjectTrigger>
              </Reveal>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 border-t border-stone/18 pt-5 md:grid-cols-4 md:gap-4 md:pt-6 lg:mt-8">
              {metrics.map((metric, index) => (
                <Reveal key={metric.label} delay={index * 0.05}>
                  <a
                    href={metric.href}
                    aria-label={metric.ariaLabel}
                    target={metric.external ? "_blank" : undefined}
                    rel={metric.external ? "noopener noreferrer" : undefined}
                    className="group block min-h-28 cursor-pointer border border-stone/14 bg-warm/[0.045] p-4 no-underline backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-copper/55 hover:bg-warm/[0.075] focus:outline-none focus-visible:border-copper focus-visible:ring-2 focus-visible:ring-copper/35 md:min-h-0 md:border md:border-stone/0 md:bg-transparent md:px-4 md:py-3 md:backdrop-blur-0 md:hover:border-copper/45 md:hover:bg-warm/[0.035]"
                  >
                  <p className="font-serif text-4xl leading-none text-warm md:text-[2.7rem]">
                    {metric.value}
                  </p>
                  <p className="mt-3 text-[10px] uppercase leading-5 tracking-[0.14em] text-warm/58 transition-colors group-hover:text-warm/75 md:max-w-none md:text-[11px] md:tracking-[0.13em] md:text-warm/55 lg:max-w-52">
                    {metric.label}
                  </p>
                  </a>
                </Reveal>
              ))}
            </div>

            <div className="mt-8 hidden h-px w-24 bg-copper/35 md:block" />
          </div>
        </div>
      </section>

      <section id="estudio" className="px-4 py-14 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
          <div>
            <SectionHeader
              eyebrow="El estudio"
              title="Diseño, obra y desarrollo bajo una misma dirección."
              text="BA Arquitectos & Desarrolladores trabaja desde Yerba Buena con una premisa exigente: crear arquitectura moderna, funcional y duradera, acompañando cada decisión desde la idea inicial hasta la obra terminada."
            />
            <Reveal className="border-l border-copper/45 pl-5 text-lg leading-8 text-graphite/78 md:pl-6 md:text-2xl md:leading-9">
              No se trata solo de proyectar una casa. Se trata de ordenar una
              inversión, construir con criterio y sostener una identidad en cada
              decisión visible e invisible.
            </Reveal>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <Reveal className="bg-carbon p-6 text-warm md:min-h-[360px] md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-copper">
                Visión
              </p>
              <p className="mt-12 font-serif text-[clamp(2.25rem,10vw,3rem)] leading-[1.02] md:mt-16 md:text-5xl">
                Espacios con proporción, materia y una forma clara de habitar.
              </p>
              <p className="mt-8 text-sm leading-7 text-warm/65">
                Casas, propiedades y desarrollos donde la estética no se separa
                de la funcionalidad ni del criterio constructivo.
              </p>
            </Reveal>
            <Reveal delay={0.08} className="md:mt-16">
              <div className="relative min-h-[300px] overflow-hidden border border-carbon/10 bg-carbon md:min-h-[360px]">
                <Image
                  src={baImages.studio}
                  alt="Equipo BA Arquitectos en la oficina"
                  fill
                  sizes="(min-width: 1024px) 36vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: "center" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon/40 via-transparent to-transparent" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="servicios" className="section-dark px-4 py-14 text-warm md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Qué hacemos"
            title="Una práctica integral para proyectos residenciales y desarrollos."
            text="El estudio combina mirada arquitectónica, criterio constructivo y lectura inmobiliaria para que cada proyecto sea deseable, ejecutable y valioso."
            tone="dark"
          />
          <div className="grid gap-px overflow-hidden bg-stone/15 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <Reveal
                key={service.title}
                delay={index * 0.05}
                className="group min-h-[220px] bg-carbon p-6 transition-colors hover:bg-graphite md:min-h-[260px] md:p-7"
              >
                <span className="font-serif text-4xl leading-none text-copper/72 md:text-5xl">
                  0{index + 1}
                </span>
                <h3 className="mt-12 font-serif text-3xl leading-none text-warm md:mt-16">
                  {service.title}
                </h3>
                <p className="mt-6 text-sm leading-7 text-warm/62">
                  {service.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="proyectos" className="section-sand px-4 py-14 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Proyectos destacados"
            title="Obras y desarrollos con escala, precisión y carácter."
            text="Una selección inicial de viviendas y obras para presentar el lenguaje del estudio: materialidad fuerte, proporción, luz y ejecución cuidada."
          />
          <ProjectGallery projects={projects} />
        </div>
      </section>

      <section id="diferencial" className="overflow-x-hidden px-4 py-14 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl min-w-0 gap-5 overflow-hidden lg:grid-cols-[1fr_1fr]">
          <Reveal className="min-w-0 max-w-full overflow-hidden">
            <div className="relative aspect-[4/3] w-full max-w-full overflow-hidden border border-carbon/10 bg-warm md:min-h-[420px]">
              <Image
                src={baImages.differential}
                alt="Proceso BA: idea, obra y entrega"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                style={{ objectPosition: "center" }}
              />
              <div className="pointer-events-none absolute inset-0 border border-warm/20" />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="w-full min-w-0 max-w-full overflow-hidden bg-carbon p-6 text-warm md:flex md:flex-col md:justify-between md:p-9 lg:p-10">
            <div>
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-copper md:mb-5 md:text-xs md:tracking-[0.3em]">
                Diferencial BA
              </p>
              <h2 className="max-w-[17ch] font-serif text-[clamp(2.05rem,7.4vw,2.75rem)] font-medium leading-[1.04] tracking-tight md:max-w-[12.8ch] md:text-[clamp(3.2rem,4.8vw,4.7rem)] md:leading-[0.96]">
                Una dirección integral, de la idea a la entrega.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-warm/68 md:mt-7 md:text-[15px] md:leading-7 lg:mt-8 lg:text-base lg:leading-8">
                La arquitectura conserva su intención cuando proyecto,
                presupuesto, materialidad y obra avanzan bajo una misma mirada.
                BA ordena esas decisiones para reducir fricción y elevar el
                resultado final.
              </p>
            </div>
            <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-3 md:gap-4 lg:mt-11">
              {["Idea", "Obra", "Entrega"].map((item) => (
                <div key={item} className="border-t border-stone/20 pt-5">
                  <h3 className="font-serif text-2xl md:text-[1.65rem]">{item}</h3>
                  <p className="mt-3 text-[11px] uppercase leading-5 tracking-[0.12em] text-warm/52 md:text-[11px] md:tracking-[0.14em] md:text-warm/48">
                    Coordinación técnica y estética.
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="proceso" className="section-sand px-4 py-14 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Proceso BA"
            title="Cinco etapas para ordenar una obra compleja."
            text="Cada proyecto avanza con una lógica de acompañamiento profesional: escuchar, proyectar, presupuestar, construir y entregar."
          />
          <ProcessTimeline />
        </div>
      </section>

      <section className="px-4 py-14 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="bg-carbon p-6 text-warm md:p-12">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-copper md:mb-5 md:text-xs md:tracking-[0.32em]">
              Desarrollos e inversión
            </p>
            <h2 className="text-balance max-w-3xl font-serif text-[clamp(2.35rem,10vw,3.35rem)] font-medium leading-[0.98] md:text-7xl md:leading-[0.95]">
              Arquitectura pensada también como patrimonio.
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-warm/68 md:mt-8 md:text-base md:leading-8">
              Para inversores y clientes que buscan desarrollar valor
              inmobiliario, BA aporta criterio de ubicación, proyecto,
              materialidad y ejecución. El objetivo es construir activos con
              identidad, demanda real y permanencia en el tiempo.
            </p>
            <div className="mt-9 grid gap-4 md:mt-12 md:grid-cols-3">
              {["Producto", "Valor", "Permanencia"].map((item) => (
                <div key={item} className="border border-stone/15 p-5">
                  <p className="font-serif text-3xl text-warm">{item}</p>
                  <p className="mt-4 text-xs uppercase leading-5 tracking-[0.16em] text-warm/48">
                    Decisiones alineadas al mercado y al usuario final.
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative h-full min-h-[300px] overflow-hidden border border-carbon/10 bg-carbon md:min-h-[420px]">
              <Image
                src={baImages.development}
                alt="Desarrollo Serie Golf de BA Arquitectos"
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
                style={{ objectPosition: "center" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-carbon/54 via-transparent to-transparent" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-carbon/10 bg-warm px-4 py-14 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Materialidad y lenguaje"
            title="Materia fuerte, luz medida y funcionalidad precisa."
            align="center"
          />
          <div className="grid gap-px overflow-hidden bg-carbon/10 md:grid-cols-3">
            {materials.map((material, index) => (
              <Reveal
                key={material.title}
                delay={index * 0.04}
                className="group bg-warm p-6 transition-colors hover:bg-[#ebe4d8] md:min-h-[220px] md:p-8"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.26em] text-copper">
                  0{index + 1}
                </span>
                <h3 className="mt-10 font-serif text-3xl leading-none text-carbon md:mt-14 md:text-4xl">
                  {material.title}
                </h3>
                <p className="mt-5 text-sm leading-7 text-graphite/68">
                  {material.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-dark px-4 py-14 text-warm md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.82fr_1.18fr]">
          <SectionHeader
            eyebrow="Equipo"
            title="Una dirección compacta para decisiones importantes."
            text="BA se presenta como un estudio cercano, técnico y ejecutivo: menos capas innecesarias, más claridad en las decisiones que afectan diseño, costo y obra."
            tone="dark"
          />
          <div className="grid gap-5 md:grid-cols-2">
            {founders.map((person, index) => (
              <Reveal
                key={person.name}
                delay={index * 0.08}
                className="border border-stone/18 bg-warm p-6 text-carbon md:min-h-[300px] md:p-8"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-copper">
                  {person.role}
                </p>
                <h3 className="mt-10 font-serif text-[clamp(2.2rem,9vw,3rem)] leading-none md:mt-14 md:text-5xl">
                  {person.name}
                </h3>
                <p className="mt-8 text-sm leading-7 text-graphite/72">
                  {person.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-x-hidden px-4 py-14 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl min-w-0 gap-5 overflow-hidden lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="min-w-0 max-w-full border border-carbon/10 bg-warm p-6 md:p-12">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-copper md:mb-5 md:text-xs md:tracking-[0.32em]">
              Oficina / ubicación
            </p>
            <h2 className="font-serif text-[clamp(2.5rem,11vw,3.4rem)] font-medium leading-none md:text-7xl">
              Reconquista 71
            </h2>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-graphite/52">
              Yerba Buena, Tucumán
            </p>
            <p className="mt-6 max-w-xl text-sm leading-7 text-graphite/72 md:mt-8 md:text-base md:leading-8">
              Un espacio de encuentro para conversar proyectos, revisar
              alternativas, ordenar presupuestos y convertir una intención en
              una obra posible.
            </p>
            <a
              href={contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2.5 bg-carbon px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-warm transition-colors hover:bg-copper md:mt-10 md:px-7 md:tracking-[0.2em]"
            >
              <svg
                aria-hidden="true"
                className="h-4 w-4 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <path d="M12 21s6.5-5.7 6.5-11.2A6.5 6.5 0 0 0 5.5 9.8C5.5 15.3 12 21 12 21Z" />
                <circle cx="12" cy="9.8" r="2.3" />
              </svg>
              Coordinar visita
            </a>
          </Reveal>
          <Reveal delay={0.08} className="min-w-0 max-w-full overflow-hidden">
            <div className="relative aspect-[5/4] w-full max-w-full overflow-hidden border border-carbon/10 bg-carbon md:min-h-[420px] lg:h-full">
              <Image
                src={baImages.office}
                alt="Fachada de BA Arquitectos en Reconquista 71"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                style={{ objectPosition: "center" }}
              />
              <div className="pointer-events-none absolute inset-0 border border-stone/10" />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="faq" className="section-sand px-4 py-14 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <SectionHeader
            eyebrow="Preguntas frecuentes"
            title="Claridad antes de empezar."
            text="Un primer orden para entender cómo trabaja el estudio y qué tipo de consultas puede recibir."
          />
          <div className="grid gap-3">
            {faqs.map((faq, index) => (
              <Reveal
                key={faq.question}
                delay={index * 0.05}
                className="border border-carbon/10 bg-warm p-6 md:p-8"
              >
                <h3 className="font-serif text-3xl leading-none text-carbon">
                  {faq.question}
                </h3>
                <p className="mt-5 text-sm leading-7 text-graphite/72">
                  {faq.answer}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />

      <Footer />
    </main>
  );
}
