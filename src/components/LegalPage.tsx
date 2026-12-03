export default function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-2xl break-words px-4 py-10 text-sm leading-relaxed text-zinc-300 [&_a]:underline [&_h2]:mt-8 [&_h2]:font-serif [&_h2]:text-lg [&_h2]:text-foreground [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
      <h1 className="font-serif text-3xl font-semibold text-foreground">{title}</h1>
      <p className="text-zinc-500">Última actualización: 3 de diciembre de 2026</p>
      {children}
    </article>
  );
}
