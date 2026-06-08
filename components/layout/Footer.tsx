import Link from "next/link";
import { site } from "@/content/site";
import { Container } from "./Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-bg py-16">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="text-display text-2xl font-semibold tracking-tight"
            >
              {/* TODO: replace with final logo file */}
              {site.name}
            </Link>
            <p className="mt-4 max-w-sm text-muted">{site.tagline}</p>
            <p className="mt-6 text-sm text-muted-2">{site.footer.disclaimer}</p>
          </div>

          {site.footer.columns.map((column) => (
            <div key={column.title}>
              <h3 className="mb-4 text-sm font-medium text-text">
                {column.title}
              </h3>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-text"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="mb-4 text-sm font-medium text-text">Contact</h3>
            <ul className="space-y-3 text-sm text-muted">
              <li>
                <a
                  href={site.demoNumberHref}
                  className="transition-colors hover:text-text"
                >
                  {site.demoNumber}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-text"
                >
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-8 text-sm text-muted-2">
          © {year} Milvow. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
