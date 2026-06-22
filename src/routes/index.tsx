import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, Calendar, Menu, X, MapPin, Mail, Instagram, Facebook, Youtube } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import smileImg from "@/assets/smile.jpg";
import clinicImg from "@/assets/clinic.jpg";
import doctorImg from "@/assets/doctor.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pura Sonrisa — Odontología de Excelencia" },
      { name: "description", content: "Clínica dental boutique: implantes, estética dental, rehabilitación oral. Arte y ciencia para transformar tu sonrisa." },
    ],
  }),
  component: Home,
});

const services = [
  {
    eyebrow: "Servicios Generales",
    title: "Coronas · Puentes · Endodoncia · Cirugía Oral · Sedación",
    cta: "Cuida tus dientes",
  },
  {
    eyebrow: "Prevención & Diagnóstico",
    title: "Higiene · Cuidado Continuo · Radiografías · Protectores",
    cta: "La clave de la salud dental",
  },
  {
    eyebrow: "Estética Dental",
    title: "Carillas de Porcelana · Invisalign · Blanqueamiento Láser · Bonding",
    cta: "Sé una estrella",
  },
  {
    eyebrow: "Reemplazo Dental",
    title: "Implantes Dentales · Boca Completa en un Día · Sobredentaduras",
    cta: "Recupera tu sonrisa",
  },
];

function Home() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top bar */}
      <div className="hidden border-b border-border/40 bg-background/80 py-2.5 text-xs tracking-[0.25em] uppercase text-muted-foreground md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-end gap-6 px-6">
          <a href="tel:+528112345678" className="flex items-center gap-2 hover:text-gold transition-colors">
            <Phone className="h-3 w-3" /> (81) 1234-5678
          </a>
          <span className="text-border">|</span>
          <a href="#contacto" className="flex items-center gap-2 hover:text-gold transition-colors">
            <Calendar className="h-3 w-3" /> Solicitar Cita
          </a>
        </div>
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="flex items-baseline gap-2">
            <span className="font-display text-2xl tracking-tight text-foreground">Pura</span>
            <span className="font-display text-2xl tracking-tight text-gold">Sonrisa</span>
          </a>
          <nav className="hidden items-center gap-10 text-xs uppercase tracking-[0.28em] text-muted-foreground lg:flex">
            <a href="#inicio" className="hover:text-gold transition-colors">Inicio</a>
            <a href="#servicios" className="hover:text-gold transition-colors">Servicios</a>
            <a href="#implantes" className="hover:text-gold transition-colors">Implantes</a>
            <a href="#doctor" className="hover:text-gold transition-colors">Doctor</a>
            <a href="#clinica" className="hover:text-gold transition-colors">Clínica</a>
            <a href="#contacto" className="hover:text-gold transition-colors">Contacto</a>
          </nav>
          <a
            href="#contacto"
            className="hidden border border-gold px-5 py-2.5 text-[10px] uppercase tracking-[0.3em] text-gold transition-colors hover:bg-gold hover:text-primary-foreground lg:inline-block"
          >
            Agendar cita
          </a>
          <button className="lg:hidden text-foreground" onClick={() => setOpen(!open)} aria-label="Menú">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="border-t border-border/40 px-6 py-6 lg:hidden">
            <nav className="flex flex-col gap-5 text-xs uppercase tracking-[0.28em] text-muted-foreground">
              <a href="#servicios" onClick={() => setOpen(false)}>Servicios</a>
              <a href="#implantes" onClick={() => setOpen(false)}>Implantes</a>
              <a href="#doctor" onClick={() => setOpen(false)}>Doctor</a>
              <a href="#clinica" onClick={() => setOpen(false)}>Clínica</a>
              <a href="#contacto" onClick={() => setOpen(false)} className="text-gold">Agendar cita</a>
            </nav>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="inicio" className="relative h-[88vh] min-h-[640px] w-full overflow-hidden">
        <img
          src={heroImg}
          alt="Dentista revisando un escaneo dental 3D"
          width={1920}
          height={1280}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-24">
          <p className="eyebrow mb-6">Centro de Excelencia Dental</p>
          <h1 className="display max-w-3xl text-5xl text-foreground md:text-7xl lg:text-[5.5rem]">
            Donde el <em className="text-gold not-italic">arte</em> y la ciencia<br />
            transforman tu sonrisa.
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground">
            Una clínica boutique que combina tecnología de vanguardia con la calidez de un spa,
            para una experiencia dental verdaderamente única.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#contacto" className="border border-gold bg-gold px-8 py-4 text-[11px] uppercase tracking-[0.3em] text-primary-foreground transition-colors hover:bg-transparent hover:text-gold">
              Consulta complementaria
            </a>
            <a href="#servicios" className="border border-border px-8 py-4 text-[11px] uppercase tracking-[0.3em] text-foreground transition-colors hover:border-gold hover:text-gold">
              Conoce nuestros servicios
            </a>
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section className="border-t border-border/40 py-28">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow">Bienvenido</p>
            <h2 className="display mt-6 text-4xl text-foreground md:text-5xl">
              Una experiencia dental sin igual.
            </h2>
          </div>
          <div className="space-y-6 text-base leading-relaxed text-muted-foreground md:col-span-7 md:col-start-6">
            <p>
              Pura Sonrisa es un centro de excelencia único en odontología. Unimos arte y ciencia para
              mejorar la vida de nuestros pacientes en un entorno diseñado para tu tranquilidad.
            </p>
            <p>
              Nuestras instalaciones, completamente nuevas y de última generación, trascienden los
              límites de la odontología tradicional gracias a la combinación de tecnología dental
              avanzada y un ambiente tipo spa que relaja desde el primer momento.
            </p>
            <p>
              Ofrecemos una gama completa de servicios odontológicos generales y estéticos: odontología
              cosmética, reconstrucción de boca completa, implantes dentales, sedación, restauraciones
              y mantenimiento de higiene regular.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="servicios" className="border-t border-border/40 bg-card/40">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-20 max-w-2xl">
            <p className="eyebrow">Nuestros Servicios</p>
            <h2 className="display mt-6 text-4xl text-foreground md:text-6xl">
              Cuidado integral, <em className="text-gold not-italic">a tu medida.</em>
            </h2>
          </div>
          <div className="grid gap-px bg-border/60 md:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.eyebrow}
                className="group relative bg-background p-10 transition-colors hover:bg-card md:p-14"
              >
                <p className="eyebrow">{s.eyebrow}</p>
                <h3 className="display mt-6 text-2xl text-foreground md:text-3xl">{s.title}</h3>
                <a href="#contacto" className="mt-10 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-gold">
                  <span>{s.cta}</span>
                  <span aria-hidden className="h-px w-10 bg-gold transition-all group-hover:w-16" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Implants feature */}
      <section id="implantes" className="border-t border-border/40">
        <div className="mx-auto grid max-w-7xl items-stretch gap-0 px-0 md:grid-cols-2">
          <div className="relative h-[500px] md:h-auto">
            <img src={smileImg} alt="Sonrisa perfecta" loading="lazy" width={1080} height={1600} className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="flex flex-col justify-center px-8 py-20 md:px-16">
            <p className="eyebrow">Implantes Dentales</p>
            <h2 className="display mt-6 text-4xl text-foreground md:text-5xl">
              Dientes nuevos.<br />
              <em className="text-gold not-italic">En un solo día.</em>
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
              Nuestro protocolo de implantes integrales restaura la función y la estética de tu sonrisa
              con resultados naturales y duraderos. Desde un implante único hasta una rehabilitación
              de boca completa, diseñamos cada tratamiento alrededor de ti.
            </p>
            <ul className="mt-10 space-y-4 text-sm text-muted-foreground">
              {["Planificación digital 3D", "Cirugía guiada por computadora", "Materiales de grado premium", "Garantía de por vida"].map((f) => (
                <li key={f} className="flex items-center gap-4 border-b border-border/40 pb-4">
                  <span className="h-1 w-1 rounded-full bg-gold" />
                  <span className="uppercase tracking-[0.2em] text-xs">{f}</span>
                </li>
              ))}
            </ul>
            <a href="#contacto" className="mt-12 inline-block w-fit border border-gold px-7 py-4 text-[11px] uppercase tracking-[0.3em] text-gold transition-colors hover:bg-gold hover:text-primary-foreground">
              Conoce el procedimiento
            </a>
          </div>
        </div>
      </section>

      {/* Doctor */}
      <section id="doctor" className="border-t border-border/40 bg-card/40">
        <div className="mx-auto grid max-w-7xl items-stretch gap-0 md:grid-cols-12">
          <div className="flex flex-col justify-center px-8 py-20 md:col-span-7 md:px-16">
            <p className="eyebrow">Dr. Alejandro Vibert</p>
            <h2 className="display mt-6 text-4xl text-foreground md:text-5xl">
              Una autoridad reconocida en odontología restauradora.
            </h2>
            <p className="mt-8 text-base leading-relaxed text-muted-foreground">
              El Dr. Vibert es considerado una autoridad líder en odontología restauradora e implantológica.
              Ha ayudado a atletas profesionales, actores y modelos a lograr sonrisas dignas de portada,
              con una filosofía centrada en el paciente que combina estética, juventud y un compromiso
              total con la salud bucal.
            </p>
            <div className="mt-12 grid grid-cols-3 gap-8 border-t border-border/40 pt-10">
              <div>
                <p className="display text-4xl text-gold">20+</p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Años de experiencia</p>
              </div>
              <div>
                <p className="display text-4xl text-gold">5K</p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Sonrisas transformadas</p>
              </div>
              <div>
                <p className="display text-4xl text-gold">100%</p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Compromiso</p>
              </div>
            </div>
          </div>
          <div className="relative h-[600px] md:col-span-5 md:h-auto">
            <img src={doctorImg} alt="Dr. Alejandro Vibert" loading="lazy" width={1200} height={1500} className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Clinic */}
      <section id="clinica" className="border-t border-border/40">
        <div className="relative h-[70vh] min-h-[500px] w-full overflow-hidden">
          <img src={clinicImg} alt="Interior de la clínica" loading="lazy" width={1600} height={1067} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-6 pb-20">
            <p className="eyebrow">La Clínica</p>
            <h2 className="display mt-6 max-w-3xl text-4xl text-foreground md:text-6xl">
              Un santuario diseñado para tu <em className="text-gold not-italic">comodidad.</em>
            </h2>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="border-t border-border/40 py-28">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="eyebrow">Testimonios</p>
          <blockquote className="display mt-10 text-3xl leading-tight text-foreground md:text-5xl">
            “Nunca había experimentado tal nivel de profesionalismo y calidez.
            <span className="text-gold"> Mi sonrisa cambió mi vida.</span>”
          </blockquote>
          <p className="mt-10 text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
            — María Fernanda · Paciente desde 2023
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contacto" className="border-t border-border/40 bg-card/40">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 md:grid-cols-2">
          <div>
            <p className="eyebrow">Agenda tu Visita</p>
            <h2 className="display mt-6 text-4xl text-foreground md:text-6xl">
              Comienza tu<br />
              <em className="text-gold not-italic">transformación.</em>
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
              Ofrecemos una consulta complementaria para conocerte y diseñar el plan perfecto para tu sonrisa.
            </p>
            <ul className="mt-12 space-y-6 text-sm">
              <li className="flex items-start gap-4">
                <Phone className="mt-1 h-4 w-4 text-gold" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Teléfono</p>
                  <a href="tel:+528112345678" className="mt-1 block text-foreground hover:text-gold">(81) 1234-5678</a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Mail className="mt-1 h-4 w-4 text-gold" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Email</p>
                  <a href="mailto:hola@purasonrisa.mx" className="mt-1 block text-foreground hover:text-gold">hola@purasonrisa.mx</a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <MapPin className="mt-1 h-4 w-4 text-gold" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Ubicación</p>
                  <p className="mt-1 text-foreground">Av. Vasconcelos 1100, San Pedro, NL</p>
                </div>
              </li>
            </ul>
          </div>

          <form
            className="space-y-6 border border-border/60 bg-background p-8 md:p-12"
            onSubmit={(e) => { e.preventDefault(); alert("Gracias, te contactaremos pronto."); }}
          >
            <div>
              <label className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Nombre</label>
              <input required type="text" className="mt-3 w-full border-b border-border bg-transparent py-3 text-foreground outline-none focus:border-gold transition-colors" />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Email</label>
              <input required type="email" className="mt-3 w-full border-b border-border bg-transparent py-3 text-foreground outline-none focus:border-gold transition-colors" />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Teléfono</label>
              <input required type="tel" className="mt-3 w-full border-b border-border bg-transparent py-3 text-foreground outline-none focus:border-gold transition-colors" />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Mensaje</label>
              <textarea rows={4} className="mt-3 w-full border-b border-border bg-transparent py-3 text-foreground outline-none focus:border-gold transition-colors resize-none" />
            </div>
            <button type="submit" className="mt-6 w-full border border-gold bg-gold py-4 text-[11px] uppercase tracking-[0.3em] text-primary-foreground transition-colors hover:bg-transparent hover:text-gold">
              Solicitar consulta
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-background py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-3">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-2xl text-foreground">Pura</span>
              <span className="font-display text-2xl text-gold">Sonrisa</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Centro de excelencia en odontología. Arte y ciencia al servicio de tu sonrisa.
            </p>
          </div>
          <div className="text-sm text-muted-foreground">
            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground">Horarios</p>
            <p className="mt-4">Lun – Vie · 9:00 – 19:00</p>
            <p>Sáb · 9:00 – 14:00</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground">Síguenos</p>
            <div className="mt-4 flex gap-5 text-muted-foreground">
              <a href="#" aria-label="Instagram" className="hover:text-gold transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" aria-label="Facebook" className="hover:text-gold transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" aria-label="YouTube" className="hover:text-gold transition-colors"><Youtube className="h-5 w-5" /></a>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-16 max-w-7xl border-t border-border/40 px-6 pt-8 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          © {new Date().getFullYear()} Pura Sonrisa. Todos los derechos reservados.
        </div>
      </footer>
    </div>
  );
}
