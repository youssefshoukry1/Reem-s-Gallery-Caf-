import DishOrbitCarousel from '../components/ui/dish-orbit-carousel'
import type { Dish } from '../components/ui/dish-orbit-carousel'
import groups from './menu-data.json'

const euro = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' })
const catalog = new Map(groups.flatMap(group => group.items.map(item => [item.name, item] as const)))

const featured: Array<Omit<Dish, 'id' | 'image' | 'price' | 'description'> & { name: string; image?: string; description?: string }> = [
  { name: 'Sizilianische Pistaziencreme-Croissant', image: '/images/menu/pistachio-croissant-clean-plate.webp', categories: ['pastry'], rating: 4.9, title: 'Sizilianisches', subtitle: 'Pistazien-Croissant', accent: '#8B9A7E', description: 'Goldbraun und knusprig, innen zart. Die süße Creme aus sizilianischen Pistazien schmeckt mild und nussig.', ingredients: 'Croissant, Pistaziencreme' },
  { name: 'Halloumi-Salat', image: '/images/menu/halloumi-clean-plate.webp', categories: [], rating: 4.9, title: 'Gegrillter', subtitle: 'Halloumi-Salat', accent: '#C5B388', description: 'Würziger Grillkäse mit knackigen Gurken, saftigen Tomaten und Blattsalat. Dazu gibt es Sonnenblumenkerne, süß-pikantes Honig-Senf-Dressing und Brot.', ingredients: 'Halloumi, Tomaten, Gurken, Blattsalat, Sonnenblumenkerne, Honig-Senf-Dressing und Brot' },
  { name: 'Butter-Croissant Natur', image: '/images/menu/butter-croissant-clean-plate.webp', categories: ['breakfast', 'pastry'], rating: 4.9, title: 'Ofenfrisches', subtitle: 'Butter-Croissant', accent: '#8B9A7E', description: 'Goldbraun und knusprig, mit luftigen Teigschichten. Das feine Butteraroma passt zu einem kräftigen Kaffee.', ingredients: 'Blätterteig mit Butter' },
  { name: 'Pesto-Panini', image: '/images/menu/pesto-panini-clean-plate.webp', categories: ['breakfast'], rating: 4.9, title: 'Geröstetes', subtitle: 'Pesto-Panini', accent: '#C88A55', description: 'Knusprig geröstetes Brot mit weichem Mozzarella. Würziges Pesto, pfeffriger Rucola und saftige Tomaten runden das Panini ab.', ingredients: 'Pesto, Rucola, Mozzarella, Tomaten' },
  { name: 'Obsttorte', categories: ['coffee-and-cake', 'pastry'], rating: 4.9, title: 'Fruchtige', subtitle: 'Obsttorte', accent: '#C5B388', description: 'Saftige Früchte und leichte Creme auf einem mürben Boden. Die Früchte bleiben dabei geschmacklich im Vordergrund.', ingredients: 'Obst, Creme, Mürbeteig' },
  { name: 'Karottenkuchen', image: '/images/menu/carrot-cake-clean-plate.webp', categories: ['coffee-and-cake', 'pastry'], rating: 4.9, title: 'Saftiger', subtitle: 'Karottenkuchen', accent: '#C88A55', description: 'Karotten machen den Teig saftig und mild süß. Nüsse sorgen für Biss, eine feine Zimtnote rundet den Kuchen ab.', ingredients: 'Karotten, Nüsse, Zimt' }
]

const dishes: Dish[] = featured.flatMap(({ name, ...details }) => {
  const item = catalog.get(name)
  return item ? [{
    ...details,
    id: item.id,
    image: details.image ?? item.image,
    price: euro.format(item.price / 100),
    description: details.description ?? item.description
  }] : []
})

dishes.push({
  id: 'cafe-latte-preview', title: 'Café', subtitle: 'Latte', image: '/images/stickers/latte.webp',
  price: 'Preis vor Ort', description: 'Espresso und warme Milch ergeben einen milden Latte. Feiner Milchschaum macht ihn cremig.', ingredients: 'Espresso, aufgeschäumte Milch',
  categories: ['coffee-and-cake', 'coffee', 'breakfast'], accent: '#8B9A7E'
})

export default function BistroOrbitSection() {
  return (
    <section id="bistro" dir="ltr" lang="de" className="dsh-section" aria-label="Speisekarte">
      <DishOrbitCarousel dishes={dishes} height="100vh" fontSrc={null} />
    </section>
  )
}
