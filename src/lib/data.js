export let items = [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "Premium noise-cancelling wireless headphones with 20h battery life.",
    price: 99.99,
    image: "https://placehold.co/600x400?text=Headphones",
  },
  {
    id: 2,
    name: "Smart Watch",
    description: "Track your fitness and notifications with this sleek smart watch.",
    price: 149.50,
    image: "https://placehold.co/600x400?text=Smart+Watch",
  },
  {
    id: 3,
    name: "Gaming Mouse",
    description: "High precision RGB gaming mouse for pro gamers.",
    price: 45.00,
    image: "https://placehold.co/600x400?text=Gaming+Mouse",
  },
];

export const addItem = (item) => {
  items.push({ ...item, id: items.length + 1 });
};