import Link from "next/link";

interface PlaceholderPageProps {
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
}

export default function PlaceholderPage({
  title,
  description,
  primaryHref = "/",
  primaryLabel = "Back home",
}: PlaceholderPageProps) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-xl w-full rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm">
        <div className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          In progress
        </div>
        <h1 className="mt-4 text-3xl font-bold text-gray-900">{title}</h1>
        <p className="mt-3 text-sm leading-6 text-gray-500">{description}</p>
        <Link
          href={primaryHref}
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          {primaryLabel}
        </Link>
      </div>
    </div>
  );
}
