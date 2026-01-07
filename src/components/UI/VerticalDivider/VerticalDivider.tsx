import React from 'react';

type VerticalDividerProps = {
  className?: string;
};

export default function VerticalDivider({ className = '' }: VerticalDividerProps) {
  return <div className={`w-px bg-slate-400/60 ${className}`} />;
}
