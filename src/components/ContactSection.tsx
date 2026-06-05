import { contact } from "@/data/contact";
import { Reveal } from "@/components/Reveal";

export function ContactSection() {
  return (
    <section
      id="contacto"
      className="section-dark px-4 py-14 text-warm md:px-8 md:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
        <Reveal>
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-copper md:mb-5 md:text-xs md:tracking-[0.32em]">
            Contacto
          </p>
          <h2 className="text-balance break-words font-serif text-[clamp(2.35rem,10vw,3.35rem)] font-medium leading-[0.98] md:text-7xl md:leading-[0.94]">
            Conversemos sobre tu próximo proyecto
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-7 text-warm/70 md:mt-7 md:text-base md:leading-8">
            Casas a medida, desarrollos residenciales e inversiones inmobiliarias
            con diseño, presupuesto y dirección profesional desde la primera
            decisión.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row md:mt-10">
            <a
              href={contact.whatsappMessageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center border border-copper bg-copper px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-transparent md:px-7 md:tracking-[0.2em]"
            >
              Escribir por WhatsApp
            </a>
            <a
              href={contact.emailUrl}
              className="inline-flex justify-center border border-stone/25 px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-warm transition-colors hover:border-warm hover:bg-warm hover:text-carbon md:px-7 md:tracking-[0.2em]"
            >
              Enviar email
            </a>
          </div>

          <div className="mt-10 grid gap-3 border-l border-copper/35 pl-5 text-sm leading-7 text-warm/70 md:mt-14 md:gap-4 md:pl-6">
            <p>{contact.address}</p>
            <p>WhatsApp: {contact.phoneDisplay}</p>
            <a href={contact.emailUrl}>{contact.email}</a>
          </div>
        </Reveal>

        <Reveal
          delay={0.08}
          className="border border-stone/20 bg-warm p-5 text-carbon shadow-[0_28px_80px_rgba(0,0,0,0.22)] md:p-8"
        >
          <div className="mb-8 flex flex-col gap-4 border-b border-carbon/10 pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-copper">
                Solicitud inicial
              </p>
              <h3 className="mt-3 font-serif text-3xl leading-none md:text-4xl">
                Contanos qué querés construir.
              </h3>
            </div>
            <p className="max-w-xs text-xs leading-6 text-graphite/58">
              El formulario abre tu cliente de email. Para integración con CRM o
              envío directo, se puede conectar luego un backend.
            </p>
          </div>

          <form
            action={contact.emailUrl}
            className="grid min-w-0 gap-5"
            encType="text/plain"
            method="post"
          >
            <div className="grid gap-5 md:grid-cols-2">
              <label className="grid min-w-0 gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-graphite/70 md:tracking-[0.18em]">
                Nombre
                <input
                  className="border border-carbon/15 bg-transparent px-4 py-4 text-base font-normal normal-case tracking-normal text-carbon outline-none transition-colors placeholder:text-graphite/38 focus:border-copper"
                  name="name"
                  placeholder="Tu nombre"
                  type="text"
                />
              </label>
              <label className="grid min-w-0 gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-graphite/70 md:tracking-[0.18em]">
                Teléfono
                <input
                  className="border border-carbon/15 bg-transparent px-4 py-4 text-base font-normal normal-case tracking-normal text-carbon outline-none transition-colors placeholder:text-graphite/38 focus:border-copper"
                  name="phone"
                  placeholder="+54..."
                  type="tel"
                />
              </label>
            </div>
            <label className="grid min-w-0 gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-graphite/70 md:tracking-[0.18em]">
              Tipo de consulta
              <select
                className="border border-carbon/15 bg-transparent px-4 py-4 text-base font-normal normal-case tracking-normal text-carbon outline-none transition-colors focus:border-copper"
                name="type"
                defaultValue=""
              >
                <option value="" disabled>
                  Seleccionar
                </option>
                <option>Casa a medida</option>
                <option>Proyecto y dirección</option>
                <option>Desarrollo inmobiliario</option>
                <option>Inversión</option>
              </select>
            </label>
            <label className="grid min-w-0 gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-graphite/70 md:tracking-[0.18em]">
              Mensaje
              <textarea
                className="min-h-36 resize-y border border-carbon/15 bg-transparent px-4 py-4 text-base font-normal normal-case tracking-normal text-carbon outline-none transition-colors placeholder:text-graphite/38 focus:border-copper"
                name="message"
                placeholder="Contanos brevemente qué querés desarrollar."
              />
            </label>
            <button
              type="submit"
              className="mt-2 bg-carbon px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-warm transition-colors hover:bg-copper md:px-7 md:tracking-[0.2em]"
            >
              Enviar consulta
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
