import type { CSSProperties } from "react";

const sectionCSS: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  marginTop: 20
};

export const ItemCounter = () => {
  return (
    <section style={sectionCSS}>

      <span>Nombre del producto: </span>
      <button>+1</button>
      <span>0</span>
      <button>-1</button>
    </section>

  );
};
