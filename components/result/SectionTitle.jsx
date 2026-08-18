"use client";

export default function SectionTitle({
  title,
  subtitle,
}) {
  return (
    <div>

      <h2 className="text-xl font-semibold">
        {title}
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        {subtitle}
      </p>

    </div>
  );
}