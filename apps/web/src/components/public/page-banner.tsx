export function PageBanner({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (
    <section className="bg-hero relative overflow-hidden px-5 py-14 text-center text-white">
      <div className="blob left-1/4 top-0 h-56 w-56 bg-sky-400/30" />
      <h1 className="relative text-4xl font-extrabold">{title}</h1>
      <p className="relative mt-3 text-blue-100">{text}</p>
      {children && <div className="relative mt-8">{children}</div>}
    </section>
  );
}
