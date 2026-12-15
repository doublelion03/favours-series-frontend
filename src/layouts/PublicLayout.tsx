import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'

const money = (value: number) => `₦${value.toLocaleString('en-NG')}`

export default function PublicLayout() {
  const { user, logout, isAdmin } = useAuth()
  const { items, totalItems, totalAmount, updateQuantity, removeItem } = useCart()
  const navigate = useNavigate()
  const [accountOpen, setAccountOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const name = user?.firstName || user?.email?.split('@')[0] || 'My account'

  const closeMenus = () => { setAccountOpen(false); setMobileOpen(false) }
  const signOut = () => { logout(); closeMenus(); navigate('/') }

  return (
    <div className="site-shell">
      <div className="announcement-bar">A considered edit of fashion, bags, shoes & accessories</div>
      <header className="site-header">
        <div className="site-header-inner">
          <button className="mobile-menu-button" aria-label="Open navigation" onClick={() => setMobileOpen(!mobileOpen)}>☰</button>
          <Link to="/" className="site-brand" onClick={closeMenus}>
            <img src="/logo.png" alt="Favour's Series logo" />
            <span>FAVOUR'S <i>SERIES</i></span>
          </Link>
          <nav className="desktop-navigation">
            <NavLink to="/" end className={({isActive}) => `site-nav-link ${isActive ? 'site-nav-link-active' : ''}`}>Home</NavLink>
            <NavLink to="/shop" className={({isActive}) => `site-nav-link ${isActive ? 'site-nav-link-active' : ''}`}>Shop</NavLink>
            <NavLink to="/shop/clothes" className="site-nav-link">Clothing</NavLink>
            <NavLink to="/shop/shoes" className="site-nav-link">Shoes</NavLink>
            <NavLink to="/shop/bags" className="site-nav-link">Bags</NavLink>
            <NavLink to="/about" className="site-nav-link">Our Story</NavLink>
          </nav>
          <div className="header-actions">
            <button className="header-cart-link" onClick={() => setCartOpen(true)} aria-label={`Open shopping bag, ${totalItems} items`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg>
              <span className="cart-label">Bag</span><span className="cart-count">{totalItems}</span>
            </button>
            {user ? (
              <div className="account-menu-wrapper">
                <button className="account-menu-trigger" onClick={() => setAccountOpen(!accountOpen)} aria-expanded={accountOpen}>
                  <span className="account-avatar">{name.slice(0,1).toUpperCase()}</span><span className="account-name">{name}</span><span className="account-chevron">⌄</span>
                </button>
                {accountOpen && <div className="account-dropdown">
                  <div className="account-dropdown-heading"><strong>{name}</strong><span>{isAdmin ? 'Store administrator' : 'Customer account'}</span></div>
                  {isAdmin && <Link to="/admin" onClick={closeMenus}>Store dashboard</Link>}
                  {!isAdmin && <Link to="/account/orders" onClick={closeMenus}>My orders</Link>}
                  <Link to="/contact" onClick={closeMenus}>Customer care</Link>
                  <button onClick={signOut}>Sign out</button>
                </div>}
              </div>
            ) : <div className="guest-actions"><Link to="/login" className="login-link">Sign in</Link><Link to="/register" className="register-link">Create account</Link></div>}
          </div>
        </div>
        {mobileOpen && <nav className="mobile-navigation">
          <Link to="/shop" onClick={closeMenus}>Shop all</Link><Link to="/shop/clothes" onClick={closeMenus}>Clothing</Link><Link to="/shop/shoes" onClick={closeMenus}>Shoes</Link><Link to="/shop/bags" onClick={closeMenus}>Bags</Link><Link to="/shop/accessories" onClick={closeMenus}>Accessories</Link><Link to="/about" onClick={closeMenus}>Our story</Link><Link to="/contact" onClick={closeMenus}>Contact</Link>
        </nav>}
      </header>

      <main className="site-main"><Outlet /></main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="footer-brand-block"><Link to="/" className="footer-logo"><img src="/logo.png" alt=""/> FAVOUR'S SERIES</Link><p>Style that speaks. Discover a considered selection of fashion, footwear, bags and finishing touches.</p></div>
          <div><h3>Explore</h3><Link to="/shop">Shop all</Link><Link to="/shop/clothes">Clothing</Link><Link to="/shop/shoes">Shoes</Link><Link to="/shop/bags">Bags & accessories</Link></div>
          <div><h3>Favour's Series</h3><Link to="/about">Our story</Link><Link to="/contact">Contact</Link><Link to="/account/orders">My orders</Link></div>
          <div><h3>Need a hand?</h3><p>Questions about an item or an order? Our customer care team is happy to help.</p><Link to="/contact" className="footer-contact-link">Get in touch ↗</Link></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Favour's Series. All rights reserved.</span><span>Thoughtfully selected. Beautifully worn.</span></div>
      </footer>

      {cartOpen && <div className="drawer-layer" onMouseDown={(e) => { if (e.target === e.currentTarget) setCartOpen(false) }}>
        <aside className="cart-drawer" aria-label="Shopping bag">
          <div className="drawer-heading"><div><span className="section-eyebrow">YOUR SELECTION</span><h2>Shopping bag <small>({totalItems})</small></h2></div><button onClick={() => setCartOpen(false)} aria-label="Close cart">×</button></div>
          {items.length === 0 ? <div className="drawer-empty"><div className="empty-bag-icon">♡</div><h3>Your bag is waiting</h3><p>When you find something you love, it will be here.</p><button className="button-primary" onClick={() => {setCartOpen(false); navigate('/shop')}}>Explore the collection</button></div> : <>
            <div className="drawer-items">{items.map((item) => <div className="drawer-item" key={`${item.productId}-${item.variantId || 'none'}`}>
              <div className="drawer-item-image">{item.image ? <img src={item.image} alt={item.name}/> : <span>FS</span>}</div>
              <div className="drawer-item-info"><strong>{item.name}</strong><span>{[item.size, item.color].filter(Boolean).join(' · ') || 'One size'}</span><b>{money(item.price)}</b><div className="drawer-quantity"><button onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variantId)} aria-label="Decrease quantity">−</button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variantId)} aria-label="Increase quantity">+</button><button className="remove-item" onClick={() => removeItem(item.productId, item.variantId)}>Remove</button></div></div>
            </div>)}</div>
            <div className="drawer-summary"><div><span>Subtotal</span><strong>{money(totalAmount)}</strong></div><p>Delivery is calculated or confirmed during order processing. Items are not reserved until an order is confirmed.</p><button className="button-primary drawer-checkout" onClick={() => {setCartOpen(false); navigate('/checkout')}}>Continue to checkout</button><button className="continue-shopping" onClick={() => setCartOpen(false)}>Continue shopping</button></div>
          </>}
        </aside>
      </div>}
    </div>
  )
}
