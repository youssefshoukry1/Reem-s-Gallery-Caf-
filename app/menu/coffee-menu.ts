type CoffeeEntry = [name: string, price: number | null, secondPrice?: number]

const hot: CoffeeEntry[] = [
  ['Espresso', 230, 320],
  ['Espresso Macchiato', 280, 350],
  ['Cortado', 320],
  ['Café Crema', 300, 400],
  ['Americano', 300],
  ['Cappuccino', 320, 420],
  ['Flat White', 420],
  ['Café Latte', 420],
  ['Latte Macchiato', 420],
  ['Moccacino', 450],
  ['Chai Latte', 420],
  ['Dirty Chai', 600],
  ['Matcha Latte', 500],
  ['Cacao', 350],
  ['Babyccino', 150],
]

const iced: CoffeeEntry[] = [
  ['Eiskaffee', null],
  ['Iced Americano Grande', 400],
  ['Iced Affogato Espresso', 400],
  ['Iced Café Latte', 450],
  ['Iced Chai Latte', 450],
  ['Iced Dirty', 630],
  ['Iced Matcha Latte', 530],
  ['Iced Cacao', 400],
]

export const coffeeGroups = [
  { name: 'Kaffee', entries: hot, imageOffset: 1 },
  { name: 'Iced Coffee', entries: iced, imageOffset: hot.length + 1 },
].map(({ name, entries, imageOffset }) => ({
  name,
  items: entries.map(([drink, price, secondPrice], index) => ({
    id: `${name}-${index}`,
    name: drink,
    price,
    secondPrice,
    deposit: 0,
    image: `/images/menu-coffee/${imageOffset + index}.webp`,
    ingredients: '',
    description: drink === 'Eiskaffee' ? 'Mit Vanilleeis und Sahne.'
      : drink === 'Iced Affogato Espresso' ? 'Mit Vanille- oder Pistazieneis.' : '',
  })),
}))
