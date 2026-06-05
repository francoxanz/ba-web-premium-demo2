import { Reveal } from "@/components/Reveal";

const steps = [
  {
    title: "Escuchar",
    text: "Relevamos necesidades, sitio, escala, expectativas y forma de vivir o invertir.",
    detail: "Brief, lote, prioridades y alcance."
  },
  {
    title: "Proyectar",
    text: "Transformamos la idea en arquitectura: concepto, distribución, materialidad y lenguaje.",
    detail: "Anteproyecto, planos y decisiones espaciales."
  },
  {
    title: "Presupuestar",
    text: "Ordenamos costos, prioridades, etapas y decisiones técnicas antes de avanzar a obra.",
    detail: "Costos, materiales, tiempos y estrategia."
  },
  {
    title: "Construir",
    text: "Coordinamos materiales, equipos y ejecución con criterio estético y control de calidad.",
    detail: "Dirección, seguimiento y resolución en obra."
  },
  {
    title: "Entregar",
    text: "Cerramos la experiencia con seguimiento, detalles finales y una obra lista para habitar.",
    detail: "Terminaciones, entrega y acompañamiento."
  }
];

export function ProcessTimeline() {
  return (
    <div className="relative">
      <div className="absolute left-0 right-0 top-16 hidden h-px bg-carbon/12 md:block" />
      <div className="grid gap-3 md:grid-cols-5 md:gap-4">
        {steps.map((step, index) => (
          <Reveal
            as="article"
            key={step.title}
            delay={index * 0.06}
            className="group relative border border-carbon/10 bg-warm p-5 transition-colors duration-300 hover:border-copper/45 hover:bg-[#f9f4ec] md:min-h-[280px] md:p-6"
          >
            <span className="absolute -top-3 left-6 grid h-7 w-7 place-items-center bg-carbon text-[10px] font-semibold text-warm">
              {index + 1}
            </span>
            <span className="font-serif text-5xl leading-none text-copper/70 transition-colors group-hover:text-copper md:text-6xl">
              0{index + 1}
            </span>
            <h3 className="mt-8 font-serif text-2xl leading-none text-carbon md:mt-12 md:text-3xl">
              {step.title}
            </h3>
            <p className="mt-4 text-sm leading-7 text-graphite/72 md:mt-5">{step.text}</p>
            <p className="mt-6 border-t border-carbon/10 pt-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-graphite/48 md:mt-8 md:pt-5 md:text-[11px] md:tracking-[0.2em]">
              {step.detail}
            </p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
