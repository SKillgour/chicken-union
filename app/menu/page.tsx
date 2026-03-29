import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Menu | Chicken Union Palmerston North',
  description: 'Union Bowls, Fried Chicken, Sides and more. Order online or visit 54 The Square, Palmerston North.',
};

const menuCategories = [
  {
    id: 'union-bowls',
    title: 'Union',
    titleAccent: 'Bowls',
    items: [
      {
        name: 'The Original Union Bowl',
        desc: 'Crispy chicken, steamed rice, house slaw, house sauce. The one that started everything.',
        price: '$18',
      },
      {
        name: 'Spicy Union Bowl',
        desc: 'Korean-glazed chicken, gochujang drizzle, pickled cucumber. For those who want more heat.',
        price: '$19',
      },
      {
        name: 'Teriyaki Bowl',
        desc: 'Grilled chicken thigh, teriyaki glaze, sesame, spring onion. A slightly lighter path.',
        price: '$18',
      },
    ],
  },
  {
    id: 'fried-chicken',
    title: 'Fried',
    titleAccent: 'Chicken',
    items: [
      {
        name: 'Classic Box 3pc',
        desc: 'Three pieces of our signature fried chicken. Choose your dip. Simple as that.',
        price: '$16',
      },
      {
        name: 'Classic Box 5pc',
        desc: 'Five pieces. For when three just will not cut it. Add fries to make it a meal.',
        price: '$22',
      },
      {
        name: 'Hot Honey Wings 6pc',
        desc: 'Sticky, spicy, house hot honey glaze. Sesame finish. Six wings, zero regrets.',
        price: '$14',
      },
      {
        name: 'Hot Honey Wings 10pc',
        desc: 'The full commitment. Ten wings, same glaze, same obsession.',
        price: '$21',
      },
      {
        name: 'Korean Crunch Bites',
        desc: 'Boneless pieces, Korean-style seasoned batter, gochujang dipping sauce. Built for sharing. Or not.',
        price: '$13',
      },
      {
        name: 'Nashville Hot Strips 3pc',
        desc: 'Chicken tenders, Nashville hot spice rub, pickles on the side. Proper Southern heat.',
        price: '$15',
      },
    ],
  },
  {
    id: 'sides',
    title: 'On the',
    titleAccent: 'Side',
    items: [
      {
        name: 'Seasoned Fries',
        desc: 'House-seasoned fries. The essential.',
        price: '$6',
      },
      {
        name: 'Loaded Fries',
        desc: 'Cheese sauce, pickled jalapenos, spring onion. The upgrade.',
        price: '$9',
      },
      {
        name: 'House Slaw',
        desc: 'Crisp, tangy, cuts through everything. Good alone, better alongside.',
        price: '$4',
      },
      {
        name: 'Corn Ribs',
        desc: 'Corn cut into ribs, seasoned and charred. The side that steals the show.',
        price: '$7',
      },
    ],
  },
  {
    id: 'drinks',
    title: 'The',
    titleAccent: 'Sip',
    items: [
      {
        name: 'House Lemonade',
        desc: 'Fresh-squeezed, slightly sweetened, properly cold.',
        price: '$5',
      },
      {
        name: 'Iced Matcha',
        desc: 'Ceremonial-grade matcha over ice. The perfect counterpoint to the heat.',
        price: '$6',
      },
      {
        name: 'Soft Drinks',
        desc: 'Coke, Sprite, Fanta. You know the drill.',
        price: '$4',
      },
      {
        name: 'Water',
        desc: 'Still. Cold. Free refills.',
        price: '$2',
      },
    ],
  },
];

export default function MenuPage() {
  return (
    <>
      <div className="cu-menu-hero">
        <div className="container">
          <p className="cu-section-label">54 The Square, Palmerston North</p>
          <h1 className="cu-heading-xl cu-menu-main-heading">
            The Menu.
          </h1>
          <p className="cu-menu-hero-sub">
            Order online for pickup and delivery, or come find us in person.
          </p>
          <a
            href="https://order.tabin.co.nz/bb42b545-99d9-430d-bf62-2f4ab244a619"
            target="_blank"
            rel="noopener noreferrer"
            className="cu-btn-primary"
          >
            Order Online
          </a>
        </div>
      </div>

      <div className="cu-menu-body">
        {menuCategories.map((cat) => (
          <div key={cat.id} id={cat.id}>
            <div className="cu-menu-category-header">
              <div className="container">
                <h2 className="cu-menu-category-title">
                  {cat.title} <span>{cat.titleAccent}</span>
                </h2>
              </div>
            </div>

            <section className="cu-menu-section">
              <div className="container">
                <div className="cu-menu-items cu-menu-stagger">
                  {cat.items.map((item) => (
                    <div key={item.name} className="cu-menu-item">
                      <div className="cu-menu-item-info">
                        <p className="cu-menu-item-name">{item.name}</p>
                        <p className="cu-menu-item-desc">{item.desc}</p>
                      </div>
                      <span className="cu-menu-item-price">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        ))}

        <div className="container">
          <div className="cu-menu-note">
            <p>
              <strong>Available for pickup and delivery.</strong> Order online via our partner or swing by us at 54 The Square, Palmerston North. Open Tuesday to Sunday, 11AM - 9PM.
            </p>
          </div>

          <div className="cu-menu-order-cta">
            <a
              href="https://order.tabin.co.nz/bb42b545-99d9-430d-bf62-2f4ab244a619"
              target="_blank"
              rel="noopener noreferrer"
              className="cu-btn-primary"
            >
              Order Online Now
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
