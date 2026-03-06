import { ItemCounter } from "./shopping-cart/ItemCounter";
import { itemsInCart } from "./data/products.data";


export function FirstApp() {

	return (
		<>
			<h1>Shopping Cart</h1>
			<hr />
			{itemsInCart.map(({ productN, quantity }) => {
				return <ItemCounter key={productN} productName={productN} quantity={quantity} />;
			})}

		</>
	);
}
