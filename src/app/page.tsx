import { Frame, Upload, Wand2 } from "lucide-react";
import PetTransformer from "@/components/PetTransformer";

const STEPS = [
  { icon: Upload, title: "Subí la foto", text: "De tu chucho o tu mishi, donde se vea bien." },
  { icon: Wand2, title: "Elegí el estilo", text: "La transformación con IA es gratis." },
  { icon: Frame, title: "Enmarcalo", text: "Si te gusta, te lo llevamos a tu casa." },
];

// Para mostrar un caso real, reemplazá estos dos archivos en public/ejemplos y quitá la nota de "ilustración".
const EXAMPLES = [
  { src: "/ejemplos/antes.svg", label: "Antes", alt: "Ilustración de una foto común de una mascota" },
  { src: "/ejemplos/despues.svg", label: "Después", alt: "Ilustración de la misma mascota como retrato enmarcado" },
];

const heading = "text-center font-serif text-2xl font-semibold";

export default function Home() {
  return (
    <>
      <section className="px-4 pb-10 pt-12 text-center">
        <div className="mx-auto max-w-2xl">
          <span className="inline-block rounded-full border border-oro/40 px-3 py-1 text-xs font-medium text-oro">
            Hecho en El Salvador
          </span>
          <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
            ¡Transformá a tu <em className="text-oro">bicho</em> en obra de arte!
          </h1>
          <p className="mt-4 text-base text-zinc-400 sm:text-lg">
            Convertí a tus chuchos y mishis en un retrato con IA. Es gratis, y si te gusta, te lo llevamos enmarcado.
          </p>
          <a href="#transformar" className="mt-6 inline-block rounded-full border border-white/15 bg-anil px-8 py-3.5 font-semibold shadow-lg hover:bg-anil-claro active:scale-95">
            Empezar ya
          </a>
        </div>
      </section>

      <section aria-labelledby="antes-despues" className="mx-auto max-w-2xl px-4 py-6">
        <h2 id="antes-despues" className={heading}>Antes y Después</h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-6">
          {EXAMPLES.map((e) => (
            <figure key={e.label} className="text-center">
              <div className="border border-white/15 bg-foreground p-2 sm:p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={e.src} alt={e.alt} width={300} height={400} className="aspect-[3/4] w-full object-cover" />
              </div>
              <figcaption className="mt-2 text-sm text-zinc-300">{e.label}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-2 text-center text-xs text-zinc-500">Ilustración de referencia. Tu resultado depende de tu foto y del estilo.</p>
      </section>

      <section aria-labelledby="como-funciona" className="mx-auto max-w-4xl px-4 py-6">
        <h2 id="como-funciona" className={heading}>Cómo funciona en 3 pasos</h2>
        <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-zinc-900 p-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-anil">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold">
                  <span className="text-oro">{i + 1}.</span> {title}
                </p>
                <p className="text-sm text-zinc-400">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="transformar" className="mx-auto max-w-3xl scroll-mt-20 px-4 py-10">
        <PetTransformer />
      </section>
    </>
  );
}
