const bestSellers = [
  {
    id: 1,
    name: 'Lotus cheesecake',
    desc: 'Creamy cheesecake on a crunchy Lotus base. Serves 8.',
    image: '/images/lotus.jpg',
  },
  {
    id: 2,
    name: 'Rainbow cake',
    desc: 'Six colorful layers with vanilla cream and sprinkles. Serves 12.',
    image: '/images/rainbow-cake.jpg',
  },
]

function BestSellers() {
  return (
    <section className="best-sellers">
      <p className="section-label">Customer favorites</p>
      <h2>Best sellers</h2>
      <div className="best-grid">
        {bestSellers.map((item) => (
          <article key={item.id} className="best-card">
            <img src={item.image} alt={item.name} className="best-img" />
            <div className="best-text">
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default BestSellers