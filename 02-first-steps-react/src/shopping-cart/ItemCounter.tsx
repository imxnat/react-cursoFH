import type { CSSProperties } from "react";

//section:  CSS styles on code.      

const sectionCSS: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  marginTop: 20
};

const spanCSS: CSSProperties = {
  padding: 10,
  width: 160,
};

const buttonCSS: CSSProperties = {
  padding: 10
};


//section: interfaces to type my props.  
interface Props {
  productName: string;
  quantity: number;
}

export const ItemCounter = ({ productName, quantity }: Props) => {
  return (
    <section style={sectionCSS}>

      <span style={spanCSS}>{productName}</span>
      <button style={buttonCSS}>+1</button>
      <span>{quantity}</span>
      <button style={buttonCSS}>-1</button>
    </section>

  );
};
