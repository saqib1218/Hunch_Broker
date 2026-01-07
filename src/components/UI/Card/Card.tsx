import React from 'react';

type CardProps = React.HTMLAttributes<HTMLDivElement>;

export default function Card({ className = '', ...props }: CardProps) {
  return (
    <div
      className={`rounded-lg border border-slate-800 bg-slate-900/60 p-4 text-white ${className}`}
      {...props}
    />
  );
}
