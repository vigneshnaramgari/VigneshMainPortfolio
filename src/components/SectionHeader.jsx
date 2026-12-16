export default function SectionHeader({ number, title }) {
  return (
    <div className="border-b border-border pb-6 mb-16">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">
        {number}
      </p>
      <h2 className="mt-2 font-heading text-section-title uppercase leading-none">
        {title}
      </h2>
    </div>
  );
}
