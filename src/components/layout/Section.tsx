import React from 'react';

type Props = React.PropsWithChildren<{ id?: string; className?: string }>

export default function Section({ id, className = '', children }: Props) {
  return (
    <section id={id} className={`py-16 md:py-24 ${className}`}>
      {children}
    </section>
  );
}

