import { Link } from 'react-router-dom'

export default function AboutPage() {
  return (
    <div className="content-page">
      <section className="content-page-heading">
        <span className="section-eyebrow">GET TO KNOW US</span>
        <h1>About Favour's Series</h1>
        <p>
          A store for clothing, shoes, bags and accessories.
        </p>
      </section>

      <section className="about-content">
        <div className="about-highlight">
          <span>F</span>
          <p>Favour's Series</p>
        </div>

        <div className="about-copy">
          <h2>Style, choice and a straightforward shopping experience.</h2>
          <p>
            Favour's Series is a fashion and accessories store offering
            clothing, footwear, bags and accessories.
          </p>
          <p>
            Our aim is to make it easier for customers to explore available
            products, understand what they are purchasing and place orders
            through a simple online shopping experience.
          </p>
          <p>
            We want customers to have clear product information and a
            convenient way to reach us when they need assistance.
          </p>
          <Link to="/shop" className="button-primary">Explore our products</Link>
        </div>
      </section>

      <section className="about-contact-strip">
        <div>
          <h2>Need more information?</h2>
          <p>Contact us with questions about products, orders or delivery.</p>
        </div>
        <Link to="/contact" className="button-secondary">Contact us</Link>
      </section>
    </div>
  )
}
