import { useState } from "react";
import './ItemCounter.css';

//section:  CSS styles on code.      

// const sectionCSS: CSSProperties = {
//   display: 'flex',
//   alignItems: 'center',
//   gap: 10,
//   marginTop: 20
// };

// const spanCSS: CSSProperties = {
//   padding: 10,
//   width: 160,
//   backgroundColor: '#d3d3d3'
// };

// const addButton: CSSProperties = {
//   padding: 10,
//   backgroundColor: 'green',
//   color: 'white'
// };

// const minusButton: CSSProperties = {
//   padding: 10,
//   backgroundColor: 'red',
//   color: 'white'
// };

//section: interfaces to type my props.  
interface Props {
  productName: string;
  quantity: number;
}

export const ItemCounter = ({ productName, quantity = 1 }: Props) => {

  const [count, setCount] = useState(quantity);

  //* funcion para sumar un item 
  const handleAdd = () => setCount(count + 1);


  //* funcion para restar un item 
  const handleSubtract = () => {
    return count >= 1 ? setCount(count - 1) : count;
  };

  return (
    <section className="item-row">

      <span className="item-text">{productName}</span>
      <button className="minusButton" onClick={handleSubtract}>delete</button>
      <span>{count}</span>
      <button className="addButton" onClick={handleAdd}>add</button>

    </section>

  );
};
