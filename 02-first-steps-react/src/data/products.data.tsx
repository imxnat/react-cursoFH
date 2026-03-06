export interface ItemInCart {
  productN: string,
  quantity: number;
}

export const itemsInCart: ItemInCart[] = [
  {
    productN: 'Nintendo Switch',
    quantity: 3
  },
  {
    productN: 'Legend of Zelda',
    quantity: 2
  },
  {
    productN: 'Mario Kart Wii',
    quantity: 5
  },
  {
    productN: 'Stardew Valley',
    quantity: 10
  }
];