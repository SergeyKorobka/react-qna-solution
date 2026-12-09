export type SnackId = "popcorn" | "nachos" | "soda";

export type Snack = {
  id: SnackId;
  name: string;
  price: number;
};

export type Cart = {
  popcorn: number;
  nachos: number;
  soda: number;
};
