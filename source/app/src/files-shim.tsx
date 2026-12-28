import React from 'react';

/* Minimal stand-in for @instinct/files used inside the packaged app.
   FileRouter: no routing needed in a single-page offline app.
   FileCard: the same container element and classes the CSS targets. */
export function FileRouter({ children }: { children?: React.ReactNode }) {
    return <>{children}</>;
}

export function FileCard({ dir, lang, children }: { dir?: string; lang?: string; children?: React.ReactNode }) {
    return <div className="file-card file-card" dir={dir} lang={lang}>{children}</div>;
}
