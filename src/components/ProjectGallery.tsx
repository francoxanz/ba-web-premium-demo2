"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { Project } from "@/data/projects";

type ProjectGalleryProps = {
  projects: Project[];
};

type ActiveImage = {
  project: Project;
  imageIndex: number;
};

export function ProjectGallery({ projects }: ProjectGalleryProps) {
  const [active, setActive] = useState<ActiveImage | null>(null);

  useEffect(() => {
    const openProject = (event: Event) => {
      const projectId = (event as CustomEvent<{ projectId?: string }>).detail
        ?.projectId;

      if (!projectId) return;

      const project = projects.find(
        (item) =>
          item.id === projectId ||
          item.slug === projectId ||
          item.title.toLowerCase() === projectId.toLowerCase()
      );

      if (project) {
        setActive({ project, imageIndex: 0 });
      }
    };

    window.addEventListener("ba:open-project", openProject);
    return () => window.removeEventListener("ba:open-project", openProject);
  }, [projects]);

  const activeImage = useMemo(() => {
    if (!active) return null;
    return active.project.galleryImages[active.imageIndex];
  }, [active]);

  const goToImage = (direction: "previous" | "next") => {
    if (!active) return;

    const total = active.project.galleryImages.length;
    const nextIndex =
      direction === "next"
        ? (active.imageIndex + 1) % total
        : (active.imageIndex - 1 + total) % total;

    setActive({ project: active.project, imageIndex: nextIndex });
  };

  return (
    <>
      <div className="grid gap-5 md:grid-cols-2 md:gap-6">
        {projects.map((project, projectIndex) => (
          <article
            id={project.id}
            key={project.id}
            className="group scroll-mt-[110px] overflow-hidden border border-carbon/10 bg-warm shadow-soft"
          >
            <button
              type="button"
              className="relative block w-full cursor-zoom-in overflow-hidden text-left"
              onClick={() => setActive({ project, imageIndex: 0 })}
              aria-label={`Abrir galeria de ${project.title}`}
            >
              <div className="relative aspect-[4/3] min-h-[260px] overflow-hidden bg-carbon md:aspect-[16/10]">
                <Image
                  src={project.coverImage.src}
                  alt={project.coverImage.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                  style={{ objectPosition: project.coverImage.position }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon/72 via-carbon/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-62" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-warm md:bottom-6 md:left-6 md:right-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-stone">
                    0{projectIndex + 1}
                  </span>
                  <span className="h-9 w-9 border border-stone/45 md:h-10 md:w-10" />
                </div>
              </div>
            </button>

            <div className="p-5 md:p-7">
              <div className="mb-4 flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-copper md:text-[11px] md:tracking-[0.18em]">
                <span>{project.category}</span>
                <span className="h-px w-8 bg-copper/40" />
                <span>{project.location}</span>
              </div>

              <h3 className="max-w-[14ch] font-serif text-[clamp(2.25rem,8vw,3rem)] leading-[0.96] text-carbon md:text-5xl">
                {project.title}
              </h3>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-graphite/75">
                {project.description}
              </p>

              <div className="mt-5 grid gap-4 border-t border-carbon/10 pt-5 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-graphite/45">
                    Alcance
                  </p>
                  <p className="mt-1 text-graphite/78">{project.scope}</p>
                </div>
                {project.area ? (
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-graphite/45">
                      Superficie
                    </p>
                    <p className="mt-1 font-serif text-2xl text-carbon">
                      {project.area}
                    </p>
                  </div>
                ) : (
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-graphite/45">
                      Estado
                    </p>
                    <p className="mt-1 text-graphite/78">{project.status}</p>
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.quickFacts.slice(0, 2).map((fact) => (
                  <span
                    key={fact}
                    className="border border-carbon/10 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-graphite/65 md:text-[11px] md:tracking-[0.14em]"
                  >
                    {fact}
                  </span>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-4 gap-2">
                {project.galleryImages.slice(0, 4).map((image, imageIndex) => (
                  <button
                    key={image.src}
                    type="button"
                    className="relative aspect-[1.2] cursor-zoom-in overflow-hidden border border-transparent bg-carbon transition-colors hover:border-copper"
                    onClick={() => setActive({ project, imageIndex })}
                    aria-label={`Abrir imagen ${imageIndex + 1} de ${project.title}`}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 768px) 12vw, 24vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                      style={{ objectPosition: image.position }}
                    />
                  </button>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <AnimatePresence>
        {active && activeImage ? (
          <motion.div
            className="fixed inset-0 z-[80] grid place-items-center overflow-hidden bg-carbon/94 p-3 backdrop-blur-md md:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Galeria ${active.project.title}`}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="grid max-h-[92dvh] w-full max-w-[min(96vw,1280px)] overflow-hidden border border-stone/15 bg-carbon shadow-[0_30px_90px_rgba(0,0,0,0.42)] lg:grid-cols-[minmax(0,1fr)_380px]"
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 16 }}
              transition={{ duration: 0.28 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative flex h-[52dvh] min-h-[260px] items-center justify-center bg-carbon p-2 md:h-[58dvh] md:p-3 lg:h-[92dvh] lg:max-h-[92dvh]">
                <Image
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  sizes="(min-width: 1024px) calc(96vw - 380px), 96vw"
                  className="object-contain"
                  style={{ objectPosition: activeImage.position }}
                />

                {active.project.galleryImages.length > 1 ? (
                  <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">
                    <button
                      type="button"
                      className="grid h-10 w-10 place-items-center border border-stone/30 bg-carbon/70 text-xl leading-none text-warm backdrop-blur transition-colors hover:border-copper hover:text-copper"
                      onClick={() => goToImage("previous")}
                      aria-label="Imagen anterior"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      className="grid h-10 w-10 place-items-center border border-stone/30 bg-carbon/70 text-xl leading-none text-warm backdrop-blur transition-colors hover:border-copper hover:text-copper"
                      onClick={() => goToImage("next")}
                      aria-label="Imagen siguiente"
                    >
                      ›
                    </button>
                  </div>
                ) : null}
              </div>

              <aside className="flex max-h-[40dvh] min-h-0 flex-col overflow-y-auto border-t border-stone/15 bg-warm text-carbon lg:max-h-[92dvh] lg:border-l lg:border-t-0">
                <div className="sticky top-0 z-10 flex items-start justify-between gap-5 border-b border-carbon/10 bg-warm/95 p-5 backdrop-blur md:p-6">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-copper">
                      {active.project.category}
                    </p>
                    <h3 className="mt-2 font-serif text-[clamp(2rem,7vw,2.7rem)] leading-[0.98] md:text-4xl">
                      {active.project.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    className="shrink-0 border border-carbon/15 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-carbon hover:text-warm"
                    onClick={() => setActive(null)}
                  >
                    Cerrar
                  </button>
                </div>

                <div className="p-5 md:p-6">
                  <p className="text-sm leading-7 text-graphite/75">
                    {active.project.description}
                  </p>

                  <dl className="mt-6 grid gap-4 border-y border-carbon/10 py-5 text-sm">
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-graphite/45">
                        Ubicacion
                      </dt>
                      <dd className="mt-1 text-graphite/80">
                        {active.project.location}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-graphite/45">
                        Alcance
                      </dt>
                      <dd className="mt-1 text-graphite/80">
                        {active.project.scope}
                      </dd>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-graphite/45">
                          Estado
                        </dt>
                        <dd className="mt-1 text-graphite/80">
                          {active.project.status}
                        </dd>
                      </div>
                      {active.project.area ? (
                        <div>
                          <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-graphite/45">
                            Superficie
                          </dt>
                          <dd className="mt-1 font-serif text-2xl text-carbon">
                            {active.project.area}
                          </dd>
                        </div>
                      ) : null}
                    </div>
                  </dl>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {active.project.quickFacts.map((fact) => (
                      <span
                        key={fact}
                        className="border border-carbon/10 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-graphite/64"
                      >
                        {fact}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6">
                    <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-copper">
                      Galeria
                    </p>
                    <div className="flex gap-2 overflow-x-auto pb-2">
                      {active.project.galleryImages.map((image, imageIndex) => (
                        <button
                          key={image.src}
                          type="button"
                          className={`relative aspect-[1.2] min-w-20 overflow-hidden border p-1 transition-colors md:min-w-24 ${
                            imageIndex === active.imageIndex
                              ? "border-copper"
                              : "border-carbon/10 hover:border-copper/60"
                          }`}
                          onClick={() =>
                            setActive({ project: active.project, imageIndex })
                          }
                          aria-label={`Ver imagen ${imageIndex + 1}`}
                        >
                          <span className="relative block h-full w-full overflow-hidden bg-carbon">
                            <Image
                              src={image.src}
                              alt={image.alt}
                              fill
                              sizes="96px"
                              className="object-cover"
                              style={{ objectPosition: image.position }}
                            />
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </aside>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
