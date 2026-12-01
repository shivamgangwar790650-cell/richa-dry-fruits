import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, Route, Routes, useParams, useLocation, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, ArrowUpRight, Check, ChevronDown, Heart, Leaf, Menu,
  Minus, Plus, Search, ShoppingBag, Sparkles, Star, Truck, X, ShieldCheck,
  Instagram, Mail, Phone, MapPin, LayoutDashboard, Package, ClipboardList,
  Users, Settings, PlusCircle, Pencil, Trash2, Search as SearchIcon, LogOut
} from 'lucide-react'
import { products, categories } from './data'

const money = (n) => `\u20B9${n.toLocaleString('en-IN')}`
const WEB3FORMS_KEY = 'c0d1bf06-65bd-4e36-9242-c616d1f0d6f1'

async function sendToWeb3Forms(payload) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      from_name: 'Richa Dry Fruits Website',
      ...payload
    })
  })
  const data = await res.json()
  if (!res.ok || !data.success) {
    throw new Error(data.message || 'Could not send email right now. Please try again.')
  }
  return data
}

function Header({ cartCount, wishlist, search, setSearch }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return <>
    <div className="announcement">A LITTLE EXTRA CARE, DELIVERED FREE ON ORDERS ABOVE \u20B9999 <span>*</span> PAN-INDIA DELIVERY</div>
    <header className="site-header">
      <div className="nav-wrap">
        <button className="icon-btn mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open menu">{menuOpen ? <X/> : <Menu/>}</button>
        <Link to="/" className="brand">
          <span className="brand-mark"><Leaf size={19}/></span>
          <span><b>RICHA</b><small>DRY FRUITS</small></span>
        </Link>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'}>
          <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/shop" onClick={() => setMenuOpen(false)}>Shop</NavLink>
          <a href="/#story" onClick={() => setMenuOpen(false)}>Our story</a>
          <NavLink to="/wholesale" onClick={() => setMenuOpen(false)}>Wholesale</NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>
        </nav>
        <div className="nav-actions">
          <label className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." /></label>
          <Link className="icon-btn" to="/account" aria-label="Account"><Users size={18}/></Link><Link className="icon-btn wishlist-link" to="/shop" aria-label="Wishlist"><Heart size={19}/><i>{wishlist.length}</i></Link>
          <Link className="icon-btn cart-link" to="/cart" aria-label="Shopping bag"><ShoppingBag size={20}/><i>{cartCount}</i></Link>
        </div>
      </div>
    </header>
  </>
}

function Footer() {
  return <footer className="footer">
    <div className="footer-top">
      <div className="footer-brand"><Link to="/" className="brand light"><span className="brand-mark"><Leaf size={19}/></span><span><b>RICHA</b><small>DRY FRUITS</small></span></Link><p>Thoughtfully selected goodness for everyday rituals, celebrations and everything in between.</p><div className="social"><a href="#instagram" aria-label="Instagram"><Instagram/></a><a href="mailto:hitesh20rj@gmail.com" aria-label="Email"><Mail/></a></div></div>
      <div><h4>EXPLORE</h4><Link to="/shop">Shop all</Link><Link to="/#story">Our story</Link><Link to="/wholesale">Wholesale</Link><Link to="/contact">Contact</Link></div>
      <div><h4>HELP & SUPPORT</h4><a href="#shipping">Shipping information</a><a href="#returns">Returns & refunds</a><a href="#faq">FAQs</a><a href="#privacy">Privacy policy</a></div>
      <div><h4>GET IN TOUCH</h4><p><Mail size={15}/> <a href="mailto:hitesh20rj@gmail.com" style={{color:'inherit',textDecoration:'none'}}>hitesh20rj@gmail.com</a></p><p><Phone size={15}/> <a href="tel:+918178799197" style={{color:'inherit',textDecoration:'none'}}>+91 8178799197</a></p><p><MapPin size={15}/> India</p></div>
    </div>
    <div className="footer-bottom"><span>(c) {new Date().getFullYear()} Richa Dry Fruits. All rights reserved.</span><span>Nature's Finest Selection</span><span>Made with care in India</span></div>
  </footer>
}

function ProductCard({ product, addToCart, wishlist, toggleWishlist }) {
  const saved = wishlist.includes(product.id)
  return <motion.article className="product-card" whileHover={{ y: -5 }} transition={{ duration: .2 }}>
    <div className="product-image"><Link to={`/product/${product.id}`}><img src={product.image} alt={product.name}/></Link><span className="product-tag">{product.tag}</span><button className={`heart-btn ${saved ? 'saved' : ''}`} onClick={() => toggleWishlist(product.id)} aria-label="Add to wishlist"><Heart size={18} fill={saved ? 'currentColor' : 'none'}/></button><button className="quick-add" onClick={() => addToCart(product)}>ADD TO BAG <Plus size={15}/></button></div>
    <div className="product-info"><div className="rating"><Star size={13} fill="currentColor"/> {product.rating} <span>\u00B7</span> <small>Premium selection</small></div><Link to={`/product/${product.id}`} className="product-name">{product.name}</Link><div className="product-meta"><span>{product.weight}</span><span><b>{money(product.price)}</b> <del>{money(product.oldPrice)}</del></span></div></div>
  </motion.article>
}

function Home({ addToCart, wishlist, toggleWishlist, products }) {
  const [subEmail, setSubEmail] = useState('')
  const [subStatus, setSubStatus] = useState({ state: 'idle', message: '' })

  const handleSubscribe = async (e) => {
    e.preventDefault()
    setSubStatus({ state: 'loading', message: '' })
    try {
      await sendToWeb3Forms({
        subject: 'New Newsletter Subscriber - Richa Dry Fruits',
        email: subEmail,
        message: `New customer subscribed to Richa Dry Fruits updates: ${subEmail}`
      })
      setSubStatus({ state: 'success', message: 'Thank you for subscribing! Updates will be sent to your inbox.' })
      setSubEmail('')
    } catch (err) {
      setSubStatus({ state: 'error', message: err.message })
    }
  }

  return <main>
    <section className="hero">
      <div className="hero-image" />
      <div className="hero-shade"/>
      <div className="hero-content">
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
          <div className="eyebrow light-eyebrow"><Sparkles size={14}/> NATURE'S FINEST SELECTION</div>
          <h1>A little luxury.<br/><em>A lot of goodness.</em></h1>
          <p>Discover premium dry fruits, handpicked for the moments that matter and the rituals that make every day special.</p>
          <div className="hero-buttons"><Link to="/shop" className="btn btn-gold">EXPLORE COLLECTION <ArrowUpRight size={17}/></Link><Link to="/wholesale" className="text-link light-link">For business buyers <ArrowRight size={16}/></Link></div>
        </motion.div>
      </div>
      <div className="hero-note"><span>01 / 04</span><span>THE ART OF GOOD TASTE</span></div>
    </section>

    <section className="trust-strip">
      <div><Leaf/><span><b>Thoughtfully selected</b><small>Quality-led choices</small></span></div>
      <div><ShieldCheck/><span><b>Quality you can trust</b><small>Care in every detail</small></span></div>
      <div><Truck/><span><b>Delivered with care</b><small>Across India</small></span></div>
      <div><Sparkles/><span><b>Made for gifting</b><small>Beautifully considered</small></span></div>
    </section>

    <section className="section category-section">
      <div className="section-heading"><div><div className="eyebrow">THE COLLECTION</div><h2>Find your <em>favourite.</em></h2></div><Link to="/shop" className="text-link">VIEW ALL COLLECTIONS <ArrowRight size={16}/></Link></div>
      <div className="category-grid">{categories.map((c, i) => <Link to={`/shop?category=${encodeURIComponent(c.name)}`} className="category-card" key={c.name}><div className="category-photo"><img src={c.image} alt={c.name}/><span>0{i+1}</span></div><div className="category-copy"><div><h3>{c.name}</h3><p>{c.caption}</p></div><ArrowUpRight size={20}/></div></Link>)}</div>
    </section>

    <section className="featured-section">
      <div className="section">
        <div className="section-heading"><div><div className="eyebrow">A FEW GOOD THINGS</div><h2>Customer <em>favourites.</em></h2></div><Link to="/shop" className="text-link">SHOP ALL PRODUCTS <ArrowRight size={16}/></Link></div>
        <div className="product-grid">{products.slice(0, 3).map(p => <ProductCard key={p.id} product={p} {...{addToCart, wishlist, toggleWishlist}}/>)}</div>
      </div>
    </section>

    <section className="story-section" id="story"><div className="story-photo"><img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=85" alt="Fresh ingredients and nourishing food"/></div><div className="story-copy"><div className="eyebrow">A THOUGHTFUL WAY OF EATING</div><h2>Goodness, in its <em>finest form.</em></h2><p>At Richa, we believe the little things make a big difference. From the crunch of a perfectly selected nut to a gift chosen with care, we bring together quality, simplicity and a love for the good things in life.</p><Link to="/about" className="btn btn-outline">GET TO KNOW US <ArrowRight size={16}/></Link><div className="story-signature">The Richa promise <span>*</span></div></div></section>

    <section className="wholesale-banner"><div><div className="eyebrow light-eyebrow">FOR RETAILERS, OFFICES & HOSPITALITY</div><h2>Good things are<br/><em>better in business.</em></h2><p>Looking for dependable bulk supply? Let's build a thoughtful partnership.</p><Link to="/wholesale" className="btn btn-gold">EXPLORE WHOLESALE <ArrowRight size={16}/></Link></div><div className="wholesale-decoration"><Leaf size={130} strokeWidth={.7}/><span>R</span></div></section>

    <section className="newsletter">
      <div className="eyebrow">A NOTE FROM RICHA</div>
      <h2>Goodness worth <em>sharing.</em></h2>
      <p>Be the first to hear about new arrivals, thoughtful gifting and little moments of inspiration.</p>
      <form onSubmit={handleSubscribe}>
        <input
          type="email"
          placeholder="Your email address"
          value={subEmail}
          onChange={e => setSubEmail(e.target.value)}
          disabled={subStatus.state === 'loading'}
          required
        />
        <button type="submit" disabled={subStatus.state === 'loading'}>
          {subStatus.state === 'loading' ? 'SUBSCRIBING...' : 'JOIN THE LIST'} <ArrowRight size={16}/>
        </button>
      </form>
      {subStatus.message && (
        <p style={{ marginTop: 10, fontWeight: 600, color: subStatus.state === 'error' ? '#b91c1c' : '#15803d' }}>
          {subStatus.message}
        </p>
      )}
      <small>By subscribing, you agree to receive occasional updates from Richa Dry Fruits.</small>
    </section>
  </main>
}

function Shop({ addToCart, wishlist, toggleWishlist, search, products }) {
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('featured')
  const allCategories = ['All', ...categories.map(c => c.name)]
  const filtered = useMemo(() => {
    let list = products.filter(p => (category === 'All' || p.category === category) && p.name.toLowerCase().includes(search.toLowerCase()))
    if (sort === 'low') list = [...list].sort((a,b) => a.price-b.price)
    if (sort === 'high') list = [...list].sort((a,b) => b.price-a.price)
    return list
  }, [category, sort, search, products])
  return <main className="inner-page"><div className="page-hero"><div className="eyebrow light-eyebrow">THE RICHA COLLECTION</div><h1>Shop the <em>good stuff.</em></h1><p>Everyday favourites, thoughtful gifts and premium picks.</p></div><section className="section shop-content"><div className="shop-toolbar"><div className="filter-pills">{allCategories.map(c => <button className={category === c ? 'active' : ''} onClick={() => setCategory(c)} key={c}>{c}</button>)}</div><label className="sort-select">Sort by <select value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select><ChevronDown size={14}/></label></div><p className="results-count">{filtered.length} thoughtfully selected products</p>{filtered.length ? <div className="product-grid">{filtered.map(p => <ProductCard key={p.id} product={p} {...{addToCart, wishlist, toggleWishlist}}/>)}</div> : <div className="empty-state">No products found. Try another search or category.</div>}</section></main>
}

function ProductDetail({ addToCart, products }) {
  const { id } = useParams()
  const product = products.find(p => String(p.id) === String(id))
  const [qty, setQty] = useState(1)
  if (!product) return <div className="empty-state">Product not found. <Link to="/shop">Return to shop</Link></div>
  return <main className="section detail-layout"><div className="detail-image"><img src={product.image} alt={product.name}/></div><div className="detail-copy"><div className="eyebrow">RICHA SELECT \u00B7 {product.category.toUpperCase()}</div><h1>{product.name}</h1><div className="rating"><Star size={14} fill="currentColor"/> {product.rating} <span>\u00B7</span> Premium selection</div><div className="detail-price">{money(product.price)} <del>{money(product.oldPrice)}</del></div><p>{product.description}</p><div className="weight-choice">PACK SIZE <b>{product.weight}</b></div><div className="quantity"><button onClick={() => setQty(Math.max(1, qty-1))}><Minus size={15}/></button><b>{qty}</b><button onClick={() => setQty(qty+1)}><Plus size={15}/></button></div><button className="btn btn-dark full-btn" onClick={() => addToCart(product, qty)}>ADD TO BAG \u00B7 {money(product.price*qty)} <ShoppingBag size={17}/></button><div className="detail-perks"><span><Truck/> Delivery across India</span><span><ShieldCheck/> Carefully packed</span></div><p className="fine-print">Product images and product details are illustrative. Confirm sourcing, ingredients, allergen and food-labelling information before publishing.</p></div></main>
}

function Cart({ cart, updateQty, removeItem, clearCart, user }) {
  const subtotal = cart.reduce((s, item) => s + item.price * item.qty, 0)
  const shippingCharge = subtotal >= 999 ? 0 : 79
  const totalAmount = subtotal + shippingCharge

  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('RAZORPAY')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [confirmedOrder, setConfirmedOrder] = useState(null)
  const [address, setAddress] = useState({
    fullName: user?.name || '',
    phone: '',
    email: user?.email || '',
    addressLine: '',
    city: '',
    state: '',
    pincode: '',
    landmark: ''
  })

  const handleCheckoutClick = () => {
    if (!user) {
      alert('Please sign in first to place your order.')
      window.location.href = '/login'
      return
    }
    setAddress(prev => ({
      ...prev,
      fullName: prev.fullName || user.name || '',
      email: prev.email || user.email || ''
    }))
    setCheckoutOpen(true)
  }

  const placeOrder = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')

    try {
      const token = localStorage.getItem('richa-auth-token')
      const res = await fetch('/api/orders/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          items: cart.map(i => ({ id: i.id, name: i.name, qty: i.qty })),
          shippingAddress: address,
          paymentMethod
        })
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Could not initiate order.')

      if (paymentMethod === 'COD') {
        setConfirmedOrder(data.order)
        setCheckoutOpen(false)
        clearCart()
        return
      }

      if (!window.Razorpay) {
        throw new Error('Razorpay SDK load nahi hua. Page refresh karke dobara try karein.')
      }

      const options = {
        key: data.key,
        amount: data.razorpayOrder.amount,
        currency: data.razorpayOrder.currency,
        name: 'Richa Dry Fruits',
        description: `Order #${data.order.orderNumber}`,
        order_id: data.razorpayOrder.id,
        prefill: {
          name: address.fullName,
          email: address.email,
          contact: address.phone
        },
        theme: { color: '#2b2118' },
        handler: async function (response) {
          try {
            const verifyRes = await fetch('/api/orders/verify', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
              },
              body: JSON.stringify({
                orderId: data.order._id,
                ...response
              })
            })
            const verifyData = await verifyRes.json()
            if (!verifyRes.ok || !verifyData.success) {
              throw new Error(verifyData.message || 'Payment verification failed.')
            }
            setConfirmedOrder(verifyData.order)
            setCheckoutOpen(false)
            clearCart()
          } catch (err) {
            setError(err.message)
          }
        },
        modal: {
          ondismiss: function () {
            setBusy(false)
          }
        }
      }

      const rzp = new window.Razorpay(options)
      rzp.on('payment.failed', function (resp) {
        setError(resp.error?.description || 'Payment failed. Please try again.')
        setBusy(false)
      })
      rzp.open()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  if (confirmedOrder) {
    return (
      <main className="section cart-page">
        <div className="success-panel" style={{ maxWidth: 560, margin: '40px auto', textAlign: 'center' }}>
          <Check size={40} />
          <div className="eyebrow" style={{ marginTop: 12 }}>ORDER CONFIRMED</div>
          <h2>Thank you, {confirmedOrder.shippingAddress?.fullName}!</h2>
          <p>Order Number: <b>{confirmedOrder.orderNumber}</b></p>
          <p>Amount: <b>{money(confirmedOrder.totalAmount)}</b> ({confirmedOrder.paymentMethod} \u00B7 {confirmedOrder.paymentStatus})</p>
          <div style={{ marginTop: 24, display: 'flex', gap: 12, justifyContent: 'center' }}>
            <Link to="/account" className="btn btn-dark">VIEW MY ORDERS</Link>
            <Link to="/shop" className="btn btn-outline">CONTINUE SHOPPING</Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="section cart-page">
      <div className="eyebrow">YOUR SELECTION</div>
      <h1>Your shopping <em>bag.</em></h1>
      {!cart.length ? (
        <div className="empty-state">
          <ShoppingBag size={30} />
          <h3>Your bag is waiting for something good.</h3>
          <Link to="/shop" className="btn btn-dark">EXPLORE THE SHOP <ArrowRight size={16} /></Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map(item => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-item-info">
                  <Link to={`/product/${item.id}`}>{item.name}</Link>
                  <small>{item.weight}</small>
                  <b>{money(item.price)}</b>
                  <div className="quantity compact">
                    <button onClick={() => updateQty(item.id, item.qty - 1)}><Minus size={13} /></button>
                    {item.qty}
                    <button onClick={() => updateQty(item.id, item.qty + 1)}><Plus size={13} /></button>
                  </div>
                </div>
                <button className="remove-btn" onClick={() => removeItem(item.id)}>Remove</button>
              </div>
            ))}
          </div>

          <aside className="order-summary">
            <h3>Order summary</h3>
            <div><span>Subtotal</span><b>{money(subtotal)}</b></div>
            <div><span>Shipping</span><span>{shippingCharge === 0 ? 'Complimentary' : money(shippingCharge)}</span></div>
            <div className="summary-total"><span>Total</span><b>{money(totalAmount)}</b></div>
            <button className="btn btn-dark full-btn" onClick={handleCheckoutClick}>
              PROCEED TO CHECKOUT <ArrowRight size={16} />
            </button>
            <small>Free delivery on orders above \u20B9999. Secure checkout powered by Razorpay.</small>
          </aside>
        </div>
      )}

      {checkoutOpen && (
        <div className="admin-modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setCheckoutOpen(false) }}>
          <form className="admin-modal" onSubmit={placeOrder}>
            <div className="admin-modal-head">
              <div>
                <div className="eyebrow">DELIVERY & PAYMENT</div>
                <h2>Complete your order \u00B7 {money(totalAmount)}</h2>
              </div>
              <button type="button" onClick={() => setCheckoutOpen(false)}><X /></button>
            </div>

            {error && <div className="auth-error" style={{ marginBottom: 12 }}>{error}</div>}

            <div className="admin-form-grid">
              <label>Full name<input required value={address.fullName} onChange={e => setAddress({ ...address, fullName: e.target.value })} placeholder="Recipient name" /></label>
              <label>Phone number<input required value={address.phone} onChange={e => setAddress({ ...address, phone: e.target.value })} placeholder="10-digit mobile number" /></label>
              <label className="admin-full-field">Address line<input required value={address.addressLine} onChange={e => setAddress({ ...address, addressLine: e.target.value })} placeholder="House no, street, area" /></label>
              <label>City<input required value={address.city} onChange={e => setAddress({ ...address, city: e.target.value })} placeholder="City" /></label>
              <label>State<input required value={address.state} onChange={e => setAddress({ ...address, state: e.target.value })} placeholder="State" /></label>
              <label>Pincode<input required value={address.pincode} onChange={e => setAddress({ ...address, pincode: e.target.value })} placeholder="6-digit pincode" /></label>
              <label>Landmark (optional)<input value={address.landmark} onChange={e => setAddress({ ...address, landmark: e.target.value })} placeholder="Near..." /></label>
              <label className="admin-full-field">
                Payment method
                <select value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)}>
                  <option value="RAZORPAY">Pay Online (UPI / Cards / NetBanking via Razorpay)</option>
                  <option value="COD">Cash on Delivery (COD)</option>
                </select>
              </label>
            </div>

            <div className="admin-modal-actions">
              <button type="button" className="btn btn-outline" onClick={() => setCheckoutOpen(false)}>CANCEL</button>
              <button className="btn btn-dark" type="submit" disabled={busy}>
                {busy ? 'PROCESSING...' : paymentMethod === 'RAZORPAY' ? `PAY ${money(totalAmount)}` : 'PLACE COD ORDER'} <ArrowRight size={15} />
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  )
}

function Wholesale() {
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', business: '', email: '', phone: '', type: '', quantity: '', message: '' })

  const handleWholesale = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await sendToWeb3Forms({
        subject: `Wholesale Enquiry from ${form.business} (${form.name})`,
        name: form.name,
        email: form.email,
        phone: form.phone,
        business_name: form.business,
        business_type: form.type,
        monthly_requirement: form.quantity,
        message: form.message
      })
      setSent(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return <main className="inner-page"><div className="page-hero"><div className="eyebrow light-eyebrow">BUSINESS PARTNERSHIPS</div><h1>Let's grow <em>together.</em></h1><p>Premium dry fruits for retailers, offices, hospitality and gifting partners.</p></div><section className="section form-section"><div className="form-intro"><div className="eyebrow">WHOLESALE ENQUIRY</div><h2>A better way to<br/><em>source quality.</em></h2><p>Tell us a little about your business and what you're looking for. Our team can follow up with product details, bulk pricing and next steps.</p><ul><li><Check/> Bulk and recurring supply enquiries</li><li><Check/> Corporate and festive gifting</li><li><Check/> Retail and hospitality partnerships</li></ul></div>{sent ? <div className="success-panel"><Check size={32}/><h2>Thank you for reaching out.</h2><p>Your wholesale enquiry has been sent to our team. We will get back to you shortly.</p></div> : <form className="contact-form" onSubmit={handleWholesale}>{error && <div className="auth-error">{error}</div>}<div className="form-row"><label>Full name<input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Your name"/></label><label>Business name<input required value={form.business} onChange={e => setForm({...form, business: e.target.value})} placeholder="Business / company"/></label></div><div className="form-row"><label>Work email<input type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="name@company.com"/></label><label>Phone number<input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="+91"/></label></div><div className="form-row"><label>Business type<select required value={form.type} onChange={e => setForm({...form, type: e.target.value})}><option value="" disabled>Select business type</option><option>Retailer / Reseller</option><option>Corporate gifting</option><option>Hotel / Restaurant / CafÃ©</option><option>Distributor</option><option>Other</option></select></label><label>Approx. monthly requirement<select value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})}><option value="">Select quantity</option><option>Under 25 kg</option><option>25-100 kg</option><option>100-500 kg</option><option>500+ kg</option></select></label></div><label>Tell us about your requirement<textarea rows="4" value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Products, quantities, location or anything else..."/></label><button className="btn btn-dark full-btn" disabled={busy}>{busy ? 'SENDING...' : 'SUBMIT ENQUIRY'} <ArrowRight size={16}/></button></form>}</section></main>
}

function Contact() {
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleContact = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await sendToWeb3Forms({
        subject: `New Contact Message from ${form.name} - Richa Dry Fruits`,
        name: form.name,
        email: form.email,
        message: form.message
      })
      setSent(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return <main className="section contact-page"><div className="eyebrow">WE'D LOVE TO HEAR FROM YOU</div><h1>Let's have a <em>conversation.</em></h1><p className="contact-lead">Questions about a product, an order or a possible partnership? Send us a note.</p><div className="contact-layout"><div className="contact-details"><div><Mail/><span><b>Email</b><small><a href="mailto:hitesh20rj@gmail.com" style={{color:'inherit',textDecoration:'none'}}>hitesh20rj@gmail.com</a></small></span></div><div><Phone/><span><b>Phone</b><small><a href="tel:+918178799197" style={{color:'inherit',textDecoration:'none'}}>+91 8178799197</a></small></span></div><div><MapPin/><span><b>Location</b><small>India</small></span></div></div>{sent ? <div className="success-panel"><Check/><h3>Message received!</h3><p>Thank you for writing to us. We will reply to you shortly.</p></div> : <form className="contact-form" onSubmit={handleContact}>{error && <div className="auth-error">{error}</div>}<label>Your name<input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Full name"/></label><label>Email address<input type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="you@example.com"/></label><label>Message<textarea rows="5" required value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="How can we help?"/></label><button className="btn btn-dark" disabled={busy}>{busy ? 'SENDING...' : 'SEND MESSAGE'} <ArrowRight size={16}/></button></form>}</div></main>
}

function About() {
  return <main className="section about-page"><div className="eyebrow">THE STORY BEHIND THE SELECTION</div><h1>Rooted in goodness.<br/><em>Made for sharing.</em></h1><img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1500&q=85" alt="A table of fresh ingredients"/><div className="about-text"><h2>A thoughtful approach to everyday goodness.</h2><p>Richa Dry Fruits is envisioned as a destination for carefully selected dry fruits, nuts and considered gifting. Our promise is simple: make it easier to choose quality for everyday moments and meaningful occasions.</p><p>This is the brand story starter. Add your verified sourcing standards, quality process, business history and food-safety credentials here before launch.</p></div></main>
}

function AdminPanel({ products, setProducts, onLogout }) {
  const [tab, setTab] = useState('overview')
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [notice, setNotice] = useState('')
  const [orders, setOrders] = useState(() => {
    try { return JSON.parse(localStorage.getItem('richa-admin-orders') || '[]') } catch { return [] }
  })
  const [form, setForm] = useState({ name:'', sku:'', category:'Almonds', weight:'500 g', price:'', oldPrice:'', stock:'20', tag:'New arrival', image:'', description:'' })

  const lowStock = products.filter(p => Number(p.stock ?? 20) <= 5)
  const revenue = orders.reduce((sum, o) => sum + Number(o.total || 0), 0)
  const filtered = products.filter(p => `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase()))

  const startAdd = () => {
    setEditing(null)
    setForm({ name:'', sku:'', category:'Almonds', weight:'500 g', price:'', oldPrice:'', stock:'20', tag:'New arrival', image:'', description:'' })
    setShowForm(true)
  }
  const startEdit = p => {
    setEditing(p.id)
    setForm({ ...p, sku:String(p.sku || ''), price:String(p.price), oldPrice:String(p.oldPrice || ''), stock:String(p.stock ?? 20) })
    setShowForm(true)
  }
  const saveProduct = async e => {
    e.preventDefault()
    try {
      const token = localStorage.getItem('richa-auth-token')
      const payload = {
        name: form.name,
        sku: form.sku,
        description: form.description,
        category: form.category,
        weight: form.weight,
        price: Number(form.price),
        mrp: Number(form.oldPrice || form.price),
        stock: Number(form.stock),
        images: form.image ? [form.image] : [],
        status: 'active'
      }

      const response = await fetch(editing ? `/api/products/${editing}` : '/api/products', {
        method: editing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Unable to save product.')

      const saved = data.product
      const item = {
        ...saved,
        id: saved._id || saved.id,
        oldPrice: saved.mrp ?? saved.oldPrice ?? saved.price,
        image: saved.images?.[0] || saved.image || 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=900&q=85',
        rating: saved.rating || (editing ? products.find(p => String(p.id) === String(editing))?.rating : 4.8),
        tag: saved.tag || 'New arrival'
      }

      setProducts(current => editing
        ? current.map(p => String(p.id) === String(editing) ? item : p)
        : [...current, item]
      )
      setShowForm(false)
      setNotice(editing ? 'Product updated successfully.' : 'Product added to your catalogue.')
    } catch (error) {
      setNotice(error.message || 'Something went wrong while saving the product.')
    }
    setTimeout(() => setNotice(''), 3000)
  }
  const deleteProduct = async id => {
    if (!window.confirm('Delete this product from the catalogue?')) return

    try {
      const token = localStorage.getItem('richa-auth-token')
      const response = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Unable to delete product.')

      setProducts(current => current.filter(p => String(p.id) !== String(id)))
      setNotice('Product deleted successfully.')
    } catch (error) {
      setNotice(error.message || 'Something went wrong while deleting the product.')
    }

    setTimeout(() => setNotice(''), 3000)
  }
  const updateOrderStatus = (id, status) => {
    const next = orders.map(o => o.id === id ? {...o, status} : o)
    setOrders(next)
    localStorage.setItem('richa-admin-orders', JSON.stringify(next))
  }

  return <main className="admin-shell">
    <aside className="admin-sidebar">
      <Link to="/" className="admin-brand"><span className="brand-mark"><Leaf size={18}/></span><span><b>RICHA</b><small>ADMIN STUDIO</small></span></Link>
      <div className="admin-side-label">WORKSPACE</div>
      {[
        ['overview','Overview',LayoutDashboard], ['products','Products',Package],
        ['orders','Orders',ClipboardList], ['customers','Customers',Users], ['settings','Settings',Settings]
      ].map(([key,label,Icon]) => <button key={key} className={`admin-nav-item ${tab===key?'active':''}`} onClick={()=>setTab(key)}><Icon size={17}/>{label}{key==='products' && <span>{products.length}</span>}</button>)}
      <div className="admin-sidebar-bottom"><span className="admin-avatar">R</span><div><b>Richa Admin</b><small>Store manager</small></div><Link to="/" title="Back to storefront"><LogOut size={17}/></Link></div>
    </aside>
    <section className="admin-main">
      <header className="admin-topbar"><div><span className="admin-breadcrumb">RICHA DRY FRUITS /</span><b>{tab.charAt(0).toUpperCase()+tab.slice(1)}</b></div><div className="admin-top-actions"><Link to="/" className="admin-store-link">View storefront <ArrowUpRight size={15}/></Link><button className="admin-logout" onClick={onLogout}>Sign out <LogOut size={14}/></button></div></header>
      <div className="admin-content">
        <div className="admin-welcome"><div><div className="eyebrow">STORE MANAGEMENT</div><h1>{tab==='overview'?'Good day, Richa.':tab==='products'?'Product catalogue.':tab==='orders'?'Order management.':tab==='customers'?'Customer space.':'Store settings.'}</h1><p>Manage your store operations from one simple workspace.</p></div>{tab==='products' && <button className="btn btn-dark" onClick={startAdd}><PlusCircle size={16}/> ADD PRODUCT</button>}</div>
        {notice && <div className="admin-notice"><Check size={16}/>{notice}</div>}
        {tab==='overview' && <>
          <div className="admin-stat-grid">
            <div className="admin-stat"><span>Total products</span><Package/><strong>{products.length}</strong><small>Active catalogue items</small></div>
            <div className="admin-stat"><span>Total orders</span><ClipboardList/><strong>{orders.length}</strong><small>Orders recorded in this browser</small></div>
            <div className="admin-stat"><span>Recorded revenue</span><IndianRupeeIcon/><strong>{money(revenue)}</strong><small>Based on demo order records</small></div>
            <div className="admin-stat"><span>Low stock alerts</span><span className="stat-alert"><Package/></span><strong>{lowStock.length}</strong><small>Products with 5 units or fewer</small></div>
          </div>
          <div className="admin-panels"><section className="admin-panel"><div className="admin-panel-heading"><div><h3>Inventory watch</h3><p>Products that may need replenishment</p></div><button onClick={()=>setTab('products')}>Manage products <ArrowRight size={14}/></button></div>{lowStock.length ? lowStock.map(p=><div className="stock-row" key={p.id}><img src={p.image} alt=""/><span><b>{p.name}</b><small>{p.category}</small></span><strong>{p.stock ?? 20} left</strong></div>) : <div className="admin-empty"><Check/>All products are above the low-stock threshold.</div>}</section>
          <section className="admin-panel"><div className="admin-panel-heading"><div><h3>Quick actions</h3><p>Common store management tasks</p></div></div><button className="admin-quick-action" onClick={startAdd}><PlusCircle/>Add a new product <ArrowRight/></button><button className="admin-quick-action" onClick={()=>setTab('orders')}><ClipboardList/>Review orders <ArrowRight/></button><button className="admin-quick-action" onClick={()=>setTab('settings')}><Settings/>Store settings <ArrowRight/></button></section></div>
        </>}
        {tab==='products' && <section className="admin-panel admin-products-panel"><div className="admin-panel-heading"><div><h3>All products <span className="admin-count">{products.length}</span></h3><p>Add, update or remove items from your catalogue.</p></div><label className="admin-search"><SearchIcon size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products..."/></label></div><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>PRODUCT</th><th>CATEGORY</th><th>PRICE</th><th>STOCK</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody>{filtered.map(p=><tr key={p.id}><td><div className="admin-product-cell"><img src={p.image} alt=""/><span><b>{p.name}</b><small>{p.weight}</small></span></div></td><td>{p.category}</td><td><b>{money(p.price)}</b></td><td>{p.stock ?? 20}</td><td><span className={`stock-pill ${(p.stock ?? 20)<=5?'low':'in'}`}>{(p.stock ?? 20)<=5?'Low stock':'In stock'}</span></td><td><div className="admin-row-actions"><button onClick={()=>startEdit(p)} title="Edit"><Pencil size={16}/></button><button onClick={()=>deleteProduct(p.id)} title="Delete"><Trash2 size={16}/></button></div></td></tr>)}</tbody></table>{!filtered.length && <div className="admin-empty">No matching products found.</div>}</div></section>}
        {tab==='orders' && <section className="admin-panel"><div className="admin-panel-heading"><div><h3>Recent orders</h3><p>Order records will appear here after backend checkout integration.</p></div></div>{orders.length ? <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>ORDER</th><th>CUSTOMER</th><th>TOTAL</th><th>STATUS</th><th>UPDATE</th></tr></thead><tbody>{orders.map(o=><tr key={o.id}><td>#{o.id}</td><td>{o.customer || 'Customer'}</td><td>{money(o.total || 0)}</td><td>{o.status || 'Pending'}</td><td><select value={o.status || 'Pending'} onChange={e=>updateOrderStatus(o.id,e.target.value)}><option>Pending</option><option>Processing</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option></select></td></tr>)}</tbody></table></div>:<div className="admin-empty large"><ClipboardList/><h3>No orders yet</h3><p>Customer orders will be listed here once a backend and payment flow are connected.</p></div>}</section>}
        {tab==='customers' && <section className="admin-panel admin-empty large"><Users/><h3>Customer directory</h3><p>Customer profiles and purchase history will be available after account and order APIs are connected.</p></section>}
        {tab==='settings' && <section className="admin-panel admin-settings"><div><h3>Store profile</h3><p>Brand details shown across your storefront.</p></div><label>Store name<input value="Richa Dry Fruits" readOnly/></label><label>Brand tagline<input value="Nature's Finest Selection" readOnly/></label><label>Currency<input value="INR - Indian Rupee (\u20B9)" readOnly/></label><div className="admin-demo-note"><Settings size={17}/><span><b>Prototype mode</b><small>These settings are display-only. Connect the admin panel to a secure backend before using it for live business operations.</small></span></div></section>}
        <p className="admin-footnote">Prototype admin panel \u00B7 Changes to products are saved in this browser only. Add authentication, API and database before production.</p>
      </div>
    </section>
    {showForm && <div className="admin-modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowForm(false)}}><form className="admin-modal" onSubmit={saveProduct}><div className="admin-modal-head"><div><div className="eyebrow">CATALOGUE MANAGEMENT</div><h2>{editing?'Edit product':'Add product'}</h2></div><button type="button" onClick={()=>setShowForm(false)}><X/></button></div><div className="admin-form-grid"><label>Product name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="e.g. Premium Dates"/></label><label>SKU<input required value={form.sku} onChange={e=>setForm({...form,sku:e.target.value})} placeholder="e.g. RICH-ALM-001"/></label><label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{['Almonds','Cashews','Pistachios','Raisins','Walnuts','Gift Hampers','Dates','Seeds','Other'].map(c=><option key={c}>{c}</option>)}</select></label><label>Pack size<input required value={form.weight} onChange={e=>setForm({...form,weight:e.target.value})} placeholder="500 g"/></label><label>Selling price (\u20B9)<input required type="number" min="1" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/></label><label>Compare-at price (\u20B9)<input type="number" min="0" value={form.oldPrice} onChange={e=>setForm({...form,oldPrice:e.target.value})}/></label><label>Stock quantity<input type="number" min="0" value={form.stock} onChange={e=>setForm({...form,stock:e.target.value})}/></label><label className="admin-full-field">Image URL<input value={form.image} onChange={e=>setForm({...form,image:e.target.value})} placeholder="https://..."/></label><label className="admin-full-field">Short description<textarea rows="3" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Describe this product..."/></label></div><div className="admin-modal-actions"><button type="button" className="btn btn-outline" onClick={()=>setShowForm(false)}>CANCEL</button><button className="btn btn-dark" type="submit">{editing?'SAVE CHANGES':'ADD PRODUCT'} <ArrowRight size={15}/></button></div></form></div>}
  </main>
}

function IndianRupeeIcon() { return <span className="rupee-icon">\u20B9</span> }

function AuthPage({onAuth}){
 const isOwnerLogin=window.location.pathname==='/admin'||new URLSearchParams(window.location.search).get('admin')==='1';const [mode,setMode]=useState('login'),[role,setRole]=useState(isOwnerLogin?'admin':'user'),[form,setForm]=useState({name:'',email:'',password:''}),[busy,setBusy]=useState(false),[error,setError]=useState(''),[success,setSuccess]=useState('')
 const submit=async e=>{e.preventDefault();setBusy(true);setError('');setSuccess('');try{const endpoint=mode==='register'?'/api/auth/register':'/api/auth/login';const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...form,requestedRole:role})});const d=await r.json();if(!r.ok)throw new Error(d.message||'Unable to continue.');if(mode==='register'){setMode('login');setSuccess('Account created. Please sign in.');return}onAuth(d.user,d.token)}catch(e){setError(e.message)}finally{setBusy(false)}}
 return <main className="auth-page"><section className="auth-visual"><div className="auth-visual-overlay"/><Link to="/" className="auth-brand"><span className="brand-mark"><Leaf size={20}/></span><span><b>RICHA</b><small>DRY FRUITS</small></span></Link><div className="auth-visual-copy"><div className="eyebrow light-eyebrow"><Sparkles size={14}/> NATURE'S FINEST SELECTION</div><h1>Goodness worth<br/><em>coming back to.</em></h1><p>Sign in for a more personal shopping experience with Richa Dry Fruits.</p></div><span className="auth-visual-foot">THOUGHTFULLY SELECTED \u00B7 BEAUTIFULLY DELIVERED</span></section><section className="auth-form-side"><div className="auth-card"><Link to="/" className="auth-back">&larr; Back to store</Link>{isOwnerLogin && <div className="auth-tabs"><button className={role==='user'?'selected':''} onClick={()=>{setRole('user');setMode('login');setError('')}}>Customer</button><button className={role==='admin'?'selected':''} onClick={()=>{setRole('admin');setMode('login');setError('')}}>Admin</button></div>}<div className="eyebrow">{role==='admin'?'SECURE ADMIN ACCESS':'WELCOME TO RICHA'}</div><h2>{mode==='register'?'Create your account':role==='admin'?'Admin sign in':'Welcome back'}</h2><p className="auth-subtitle">{mode==='register'?'Create an account to manage your shopping details.':role==='admin'?'Sign in with your authorised administrator credentials.':'Sign in to access your Richa account.'}</p>{error&&<div className="auth-error">{error}</div>}{success&&<div className="auth-success">{success}</div>}<form onSubmit={submit} className="auth-form">{mode==='register'&&<label>Full name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your full name"/> </label>}<label>Email address<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label><label>Password<input required type="password" minLength="8" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="At least 8 characters"/></label><button className="btn btn-dark auth-submit" disabled={busy}>{busy?'PLEASE WAIT...':mode==='register'?'CREATE ACCOUNT':role==='admin'?'SIGN IN TO ADMIN':'SIGN IN'} <ArrowRight size={16}/></button></form>{role==='user'?<p className="auth-switch">{mode==='register'?'Already have an account?':'New to Richa?'} <button onClick={()=>{setMode(mode==='register'?'login':'register');setError('');setSuccess('')}}>{mode==='register'?'Sign in':'Create account'}</button></p>:<p className="auth-security"><ShieldCheck size={15}/> Admin accounts are created by the store owner only.</p>}<small className="auth-legal">Your account credentials are securely processed by the Richa server.</small></div></section></main>
}
function AuthGate({user,children,requiredRole='user',onAuth}){if(!user)return requiredRole==="admin"?<AuthPage onAuth={onAuth}/>:<Navigate to="/login" replace/>;if(requiredRole==='admin'&&user.role!=='admin')return <Navigate to="/" replace/>;return children}

export default function App(){
 const location=useLocation(),isAdmin=location.pathname.startsWith('/admin')
 const [user,setUser]=useState(null),[authReady,setAuthReady]=useState(false)
 const [productsState,setProductsState]=useState(products)
 const [cart,setCart]=useState([]),[wishlist,setWishlist]=useState([]),[search,setSearch]=useState('')
 useEffect(()=>{const token=localStorage.getItem('richa-auth-token');if(!token){setAuthReady(true);return}fetch('/api/auth/me',{headers:{Authorization:`Bearer ${token}`}}).then(r=>r.ok?r.json():Promise.reject()).then(d=>setUser(d.user)).catch(()=>localStorage.removeItem('richa-auth-token')).finally(()=>setAuthReady(true))},[])
 useEffect(()=>{
  if(!authReady)return
  const adminEndpoint=user?.role==='admin'&&isAdmin
  const endpoint=adminEndpoint?'/api/products/admin/all':'/api/products'
  let active=true
  const token=localStorage.getItem('richa-auth-token')
  fetch(endpoint,{headers:adminEndpoint?{Authorization:`Bearer ${token}`}:{}})
   .then(r=>r.ok?r.json():Promise.reject(new Error('Unable to load products')))
   .then(data=>{
    if(!active)return
    const list=(data.products||[]).map(p=>({
     ...p,
     id:p._id||p.id,
     oldPrice:p.mrp??p.oldPrice??p.price,
     image:p.images?.[0]||p.image||'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=900&q=85',
     rating:p.rating||4.8,
     tag:p.tag||(p.status==='inactive'?'Unavailable':'New arrival')
    }))
    setProductsState(list.length?list:(adminEndpoint?[]:products))
   })
   .catch(()=>{
    if(active&&adminEndpoint)setProductsState([])
   })
  return ()=>{active=false}
 },[authReady,user,isAdmin])
 const handleAuth=(u,t)=>{localStorage.setItem('richa-auth-token',t);setUser(u);window.location.href=u.role==='admin'?'/admin':'/account'}
 const logout=()=>{localStorage.removeItem('richa-auth-token');setUser(null);window.location.href='/'}
 const saveProducts=updater=>setProductsState(current=>typeof updater==='function'?updater(current):updater)
 const addToCart=(product,qty=1)=>setCart(current=>{const found=current.find(i=>i.id===product.id);return found?current.map(i=>i.id===product.id?{...i,qty:i.qty+qty}:i):[...current,{...product,qty}]})
 const updateQty=(id,qty)=>setCart(current=>qty<1?current.filter(i=>i.id!==id):current.map(i=>i.id===id?{...i,qty}:i))
 const removeItem=id=>setCart(current=>current.filter(i=>i.id!==id))
 const clearCart=()=>setCart([])
 const toggleWishlist=id=>setWishlist(current=>current.includes(id)?current.filter(x=>x!==id):[...current,id])
 if(!authReady)return <div className="auth-loading">RICHA DRY FRUITS <span>Loading secure session...</span></div>
 return <>{!isAdmin&&<Header cartCount={cart.reduce((n,i)=>n+i.qty,0)} wishlist={wishlist} search={search} setSearch={setSearch}/>}<Routes>
 <Route path="/" element={<Home {...{addToCart,wishlist,toggleWishlist}} products={productsState}/>}/><Route path="/shop" element={<Shop {...{addToCart,wishlist,toggleWishlist,search}} products={productsState}/>}/><Route path="/product/:id" element={<ProductDetail addToCart={addToCart} products={productsState}/>}/><Route path="/cart" element={<Cart {...{cart,updateQty,removeItem,clearCart,user}}/>}/><Route path="/wholesale" element={<Wholesale/>}/><Route path="/contact" element={<Contact/>}/><Route path="/about" element={<About/>}/>
 <Route path="/login" element={<AuthPage onAuth={handleAuth}/>}/><Route path="/admin" element={<AuthGate user={user} requiredRole="admin" onAuth={handleAuth}><AdminPanel products={productsState} setProducts={saveProducts} onLogout={logout}/></AuthGate>}/><Route path="/account" element={<AuthGate user={user}><section className="account-page"><div className="eyebrow">MY RICHA ACCOUNT</div><h1>Welcome, {user?.name||'Customer'}</h1><p>{user?.email}</p><button className="btn btn-dark" onClick={logout}>SIGN OUT <LogOut size={16}/></button></section></AuthGate>}/><Route path="*" element={<div className="empty-state">Page not found. <Link to="/">Go home</Link></div>}/></Routes>{!isAdmin&&<Footer/>}</>
}

