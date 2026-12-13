import React from 'react';

export const Callout: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="docs-callout">
    <p className="docs-callout-title">{title}</p>
    <div>{children}</div>
  </div>
);
