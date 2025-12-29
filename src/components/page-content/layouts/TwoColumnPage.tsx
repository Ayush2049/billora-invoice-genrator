"use client";

type Props = {
  title: string;
  subtitle?: string;
  updatedAt?: string;
  nav: { id: string; label: string }[];
  children: React.ReactNode;
};

export default function TwoColumnPage({
  title,
  subtitle,
  updatedAt,
  nav,
  children,
}: Props) {
  return (
    <div className="legal-page">
      <div className="legal-layout">
        {/* LEFT CONTENT */}
        <main className="legal-content">
          <h1 className="legal-title">{title}</h1>

          {subtitle && <p className="legal-subtitle">{subtitle}</p>}

          {updatedAt && (
            <div className="legal-updated">Last updated: {updatedAt}</div>
          )}

          {children}
        </main>

        {/* RIGHT SIDEBAR */}
        <aside className="legal-sidebar">
          <p className="sidebar-title">ON THIS PAGE</p>
          <ul>
            {nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
