import DishOrbitCarousel from '../components/ui/dish-orbit-carousel'
import type { Dish } from '../components/ui/dish-orbit-carousel'
import groups from './menu-data.json'

const euro = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' })
const catalog = new Map(groups.flatMap(group => group.items.map(item => [item.name, item] as const)))

const featured: Array<Omit<Dish, 'id' | 'image' | 'price' | 'description'> & { name: string; description?: string }> = [
  { name: 'Sizilianische Pistaziencreme-Croissant', categories: ['pastry'], rating: 4.9, title: 'Sizilianisches', subtitle: 'Pistazien-Croissant', accent: '#8B9A7E', description: 'Die goldbraunen Teigschichten sind außen knusprig und innen zart. Die süße Creme aus sizilianischen Pistazien bringt einen milden, nussigen Geschmack mit.', ingredients: 'Croissant, Pistaziencreme' },
  { name: 'Halloumi-Salat', categories: [], rating: 4.9, title: 'Gegrillter', subtitle: 'Halloumi-Salat', accent: '#C5B388', description: 'Würziger Grillkäse trifft auf knackige Gurken, saftige Tomaten und Blattsalat. Sonnenblumenkerne sorgen für Biss, das Honig-Senf-Dressing schmeckt süß und leicht pikant. Dazu gibt es Brot.', ingredients: 'Halloumi, Tomaten, Gurken, Blattsalat, Sonnenblumenkerne, Honig-Senf-Dressing und Brot' },
  { name: 'Butter-Croissant Natur', categories: ['breakfast', 'pastry'], rating: 4.9, title: 'Ofenfrisches', subtitle: 'Butter-Croissant', accent: '#8B9A7E', description: 'Beim ersten Biss splittert die goldbraune Kruste, darunter bleiben die feinen Teigschichten weich und luftig. Das Butteraroma passt zu einem kräftigen Kaffee.', ingredients: 'Blätterteig mit Butter' },
  { name: 'Pesto-Panini', categories: ['breakfast'], rating: 4.9, title: 'Geröstetes', subtitle: 'Pesto-Panini', accent: '#C88A55', description: 'Das Brot wird beim Rösten außen knusprig, während der Mozzarella innen weich wird. Würziges Pesto, leicht pfeffriger Rucola und saftige Tomaten geben dem Panini seinen Geschmack.', ingredients: 'Pesto, Rucola, Mozzarella, Tomaten' },
  { name: 'Obsttorte', categories: ['coffee-and-cake', 'pastry'], rating: 4.9, title: 'Fruchtige', subtitle: 'Obsttorte', accent: '#C5B388', description: 'Saftige Früchte liegen auf einer leichten Creme. Darunter sorgt der mürbe Boden für einen feinen Biss und lässt den fruchtigen Geschmack im Vordergrund.', ingredients: 'Obst, Creme, Mürbeteig' },
  { name: 'Karottenkuchen', categories: ['coffee-and-cake', 'pastry'], rating: 4.9, title: 'Saftiger', subtitle: 'Karottenkuchen', accent: '#C88A55', description: 'Karotten machen den Teig saftig und bringen eine milde Süße mit. Nüsse geben dem Kuchen etwas Biss, und eine feine Zimtnote rundet den Geschmack ab.', ingredients: 'Karotten, Nüsse, Zimt' }
]

const dishes: Dish[] = featured.flatMap(({ name, ...details }) => {
  const item = catalog.get(name)
  return item ? [{
    ...details,
    id: item.id,
    image: item.image,
    price: euro.format(item.price / 100),
    description: details.description ?? item.description
  }] : []
})

dishes.push({
  id: 'cafe-latte-preview', title: 'Café', subtitle: 'Latte', image: '/images/stickers/latte.webp',
  price: 'Preis vor Ort', description: 'Espresso und warme Milch ergeben einen milden Kaffee mit weichem Geschmack. Aufgeschäumte Milch gibt dem Latte seine cremige Textur.', ingredients: 'Espresso, aufgeschäumte Milch',
  categories: ['coffee-and-cake', 'coffee', 'breakfast'], accent: '#8B9A7E'
})

export default function BistroOrbitSection() {
  return (
    <section id="bistro" dir="ltr" lang="de" className="dsh-section" aria-label="Speisekarte">
      <DishOrbitCarousel dishes={dishes} height="100vh" fontSrc={null} />
    </section>
  )
}
