import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProducts } from '../../services/api'
import { Product } from '../../types'

const categories = [
  { name: 'Clothing', slug: 'clothes', number: '01', note: 'Everyday pieces with presence.' },
  { name: 'Shoes', slug: 'shoes', number: '02', note: 'The finishing touch to every look.' },
  { name: 'Bags', slug: 'bags', number: '03', note: 'Carry your style with confidence.' },
  { name: 'Accessories', slug: 'accessories', number: '04', note: 'Small details. Lasting impression.' },
]

export default function HomePage() {
  const [featured, setFeatured] = useState<Product[]>([])
  const [newArrivals, setNewArrivals] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)

  useEffect(() => {
    let active = true
    const load = async () => {
      try {
        const [featuredRes, latestRes] = await Promise.all([
          getProducts({ featured: true, limit: 8 }),
          getProducts({ limit: 8 }),
        ])
        if (!active) return
        setFeatured(featuredRes.data.products || [])
        setNewArrivals(latestRes.data.products || [])
      } catch (error) {
        console.error(error)
        if (active) setLoadError(true)
      } finally { if (active) setLoading(false) }
    }
    load()
    return () => { active = false }
  }, [])

  const imageUrl = (product: Product) => {
    const image = product.images?.find((item) => item.isPrimary) || product.images?.[0]
    if (!image) return null
    if (image.url.startsWith('http')) return image.url
    const base = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000'
    return `${base}${image.url}`
  }

  return <div>
    <section className="home-hero">
      <div className="home-hero-content">
        <span className="hero-eyebrow">THE FAVOUR'S SERIES EDIT</span>
        <h1>Find your style.<br/><em>Own your moment.</em></h1>
        <p>Discover fashion, footwear, bags and accessories selected to bring a little more confidence to every day.</p>
        <div className="hero-actions"><Link to="/shop" className="button-primary">Explore the collection <span>↗</span></Link><Link to="/about" className="button-secondary">Get to know us</Link></div>
      </div>
      <div className="home-hero-art" aria-hidden="true"><div className="hero-gold-ring"><img src="/logo.png" alt=""/></div><span className="hero-art-caption">FAVOUR'S SERIES · EST. STYLE</span></div>
      <div className="hero-bottom-note"><span>STYLE · QUALITY · CONFIDENCE</span><span>SCROLL TO DISCOVER ↓</span></div>
    </section>

    <section className="home-category-section">
      <div className="section-heading"><div><span className="section-eyebrow">A WORLD OF STYLE</span><h2>Explore by category</h2><p className="section-description">A little something for every part of your look.</p></div><Link to="/shop" className="text-link">Shop everything <span>↗</span></Link></div>
      <div className="category-grid">{categories.map((category) => <Link key={category.slug} to={`/shop/${category.slug}`} className="category-tile"><span className="category-number">{category.number} / 04</span><div><h3>{category.name}</h3><p>{category.note}</p></div><span className="category-arrow">↗</span></Link>)}</div>
    </section>

    <ProductSection eyebrow="SELECTED FOR YOU" title="Featured pieces" description="A closer look at the pieces worth discovering." products={featured} loading={loading} error={loadError} imageUrl={imageUrl} empty="No featured products just yet. Check back as our collection grows." />
    <ProductSection eyebrow="JUST ADDED" title="New arrivals" description="The latest additions to the Favour's Series collection." products={newArrivals} loading={loading} error={loadError} imageUrl={imageUrl} empty="Our new arrivals will appear here as soon as products are added." />

    <section className="home-store-message"><div><span className="section-eyebrow">THE FAVOUR'S SERIES PROMISE</span><h2>Style should feel as good as it looks.</h2><p>We are building a thoughtful destination for fashion and accessories. Browse the collection, find your favourites and let your personal style do the talking.</p></div><Link to="/about" className="button-primary">Discover our story ↗</Link></section>
  </div>
}

function ProductSection({ eyebrow, title, description, products, loading, error, imageUrl, empty }: { eyebrow: string; title: string; description: string; products: Product[]; loading: boolean; error: boolean; imageUrl: (product: Product) => string | null; empty: string }) {
  return <section className="home-products-section"><div className="section-heading"><div><span className="section-eyebrow">{eyebrow}</span><h2>{title}</h2><p className="section-description">{description}</p></div><Link to="/shop" className="text-link">View all products <span>↗</span></Link></div>
    {loading ? <div className="products-message">Preparing the collection…</div> : error && products.length === 0 ? <div className="products-message products-error">The catalogue could not be loaded right now. Please try again shortly.</div> : products.length === 0 ? <div className="products-empty"><h3>The collection is taking shape.</h3><p>{empty}</p><Link to="/shop" className="text-link">Browse the store <span>↗</span></Link></div> : <div className="home-product-grid">{products.map((product) => <Link key={product.id} to={`/product/${product.slug}`} className="home-product-card"><div className="home-product-image">{imageUrl(product) ? <img src={imageUrl(product)!} alt={product.name}/> : <div className="product-image-placeholder">Favour's Series</div>}<span className="product-quick-view">View item ↗</span></div><div className="home-product-details"><h3>{product.name}</h3><div className="product-price-line"><p>₦{Number(product.price).toLocaleString('en-NG')}</p>{product.compareAtPrice && Number(product.compareAtPrice) > Number(product.price) && <del>₦{Number(product.compareAtPrice).toLocaleString('en-NG')}</del>}</div></div></Link>)}</div>}
  </section>
}
