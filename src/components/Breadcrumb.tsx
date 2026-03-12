import Link from "next/link";
import JsonLd from "./JsonLd";

interface BreadcrumbItem { name: string; href: string; }
interface BreadcrumbProps { items: BreadcrumbItem[]; }

export default function Breadcrumb({ items }: BreadcrumbProps) {
  const allItems = [{ name: "Home", href: "/" }, ...items];
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: allItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.href,
    })),
  };
  return (
    <>
      <JsonLd data={schemaData} />
      <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-4">
        {allItems.map((item, index) => (
          <span key={item.href}>
            {index > 0 && <span className="mx-1">&gt;</span>}
            {index === allItems.length - 1 ? (
              <span className="text-gray-700">{item.name}</span>
            ) : (
              <Link href={item.href} className="hover:text-green-600">{item.name}</Link>
            )}
          </span>
        ))}
      </nav>
    </>
  );
}
