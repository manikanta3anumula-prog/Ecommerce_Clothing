import './App.css';

import React, { useRef, useState } from 'react';

const ICON_PATHS = {
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  bag: (
    <>
      <path d="M5 8h14l-1 13H6L5 8Z" />
      <path d="M9 9V6a3 3 0 0 1 6 0v3" />
    </>
  ),
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  arrow: (
    <>
      <path d="M5 12h14M14 7l5 5-5 5" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".5" fill="currentColor" />
    </>
  ),
};

function Icon({ name, size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

function Brand({ footer = false, onClick }) {
  return (
    <a
      className={`brand${footer ? ' brand-footer' : ''}`}
      href="#top"
      aria-label="Luma home"
      onClick={(event) => {
        event.preventDefault();
        onClick?.();
      }}
    >
      <span className="brand-mark">L</span>
      <span>LUMA<span className="brand-dot">.</span></span>
    </a>
  );
}

function Header({ onOpen, onNavigate, onHome, bagCount }) {
  const [shopMenuOpen, setShopMenuOpen] = useState(false);
  const navItems = [
    { label: 'New in', active: true },
    { label: 'Shop', dropdown: true },
    { label: 'Collections' },
    { label: 'About' },
  ];

  return (
    <>
      <div className="announcement">
        <span>Free shipping on orders over $75</span>
        <span className="announcement-highlight">Fresh drops every Friday ✦</span>
      </div>

      <header className="header" id="top">
        <Brand onClick={onHome} />

        <nav className="nav" aria-label="Main navigation">
          {navItems.map(({ label, active, dropdown }) => (
            <button
              type="button"
              className={`nav-button${active ? ' active' : ''}${dropdown ? ' has-dropdown' : ''}`}
              key={label}
              onClick={() => dropdown ? setShopMenuOpen((open) => !open) : onNavigate(label)}
            >
              {label}
              {dropdown && <span className="nav-arrow">⌄</span>}
            </button>
          ))}
          {shopMenuOpen && (
            <div className="shop-dropdown">
              {['Home & living', 'Work essentials', 'Accessories'].map((option) => (
                <button type="button" key={option} onClick={() => { setShopMenuOpen(false); onNavigate(option); }}>{option}</button>
              ))}
            </div>
          )}
        </nav>

        <div className="header-actions">
          <button className="icon-button search-button" aria-label="Search" onClick={() => onOpen('search')}><Icon name="search" /></button>
          <button className="icon-button account-button" aria-label="Account" onClick={() => onOpen('account')}><Icon name="user" /></button>
          <button className="icon-button bag-button" aria-label="Shopping bag" onClick={() => onOpen('bag')}>
            <Icon name="bag" />
            <span className="bag-count">{bagCount}</span>
          </button>
          <button className="icon-button menu-button" aria-label="Menu" onClick={() => onOpen('menu')}><Icon name="menu" /></button>
        </div>
      </header>
    </>
  );
}

function Hero({ onShop }) {
  return (
    <main className="hero">
      <div className="orb orb-one" />
      <div className="orb orb-two" />

      <section className="hero-copy">
        <p className="eyebrow"><span /> Everyday objects, extraordinary color</p>
        <h1>Bring more<br /><em>joy</em> to every day.</h1>
        <p className="hero-text">Thoughtfully made essentials for home, work and everywhere in between.</p>
        <button className="shop-button" type="button" onClick={onShop}>Shop the collection <Icon name="arrow" /></button>
      </section>

      <div className="hero-art" aria-hidden="true">
        <div className="sun" />
        <div className="arch arch-back" />
        <div className="arch arch-front" />
        <div className="vase">
          <div className="vase-neck" />
          <div className="vase-body" />
        </div>
        <div className="leaf leaf-one" />
        <div className="leaf leaf-two" />
        <div className="leaf leaf-three" />
        <div className="art-dot dot-one" />
        <div className="art-dot dot-two" />
      </div>
    </main>
  );
}

function FooterLinkGroup({ title, links, onSelect }) {
  return (
    <div>
      <h2>{title}</h2>
      {links.map((link) => (
        <button type="button" className="footer-link" onClick={() => onSelect(link)} key={link}>{link}</button>
      ))}
    </div>
  );
}

function Footer({ onSelect, onSocial }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  function subscribe(event) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  }

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Brand footer onClick={() => onSelect('Home')} />
          <p>Bright ideas for colorful living.</p>
          <div className="socials">
            <button type="button" aria-label="Instagram" onClick={() => onSocial('Instagram')}><Icon name="instagram" size={18} /></button>
            <button type="button" aria-label="TikTok" onClick={() => onSocial('TikTok')}>tk</button>
            <button type="button" aria-label="Pinterest" onClick={() => onSocial('Pinterest')}>p</button>
          </div>
        </div>

        <div className="footer-links">
          <FooterLinkGroup title="Explore" links={['New arrivals', 'Best sellers', 'Collections', 'Gift cards']} onSelect={onSelect} />
          <FooterLinkGroup title="Help" links={['Shipping & returns', 'FAQ', 'Contact us', 'Track order']} onSelect={onSelect} />
        </div>

        <div className="newsletter">
          <h2>Good things in your inbox</h2>
          <p>New drops, studio notes and 10% off your first order.</p>
          <form onSubmit={subscribe}>
            <label className="sr-only" htmlFor="email">Email address</label>
            <input id="email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email address" />
            <button type="submit" aria-label="Subscribe"><Icon name="arrow" /></button>
          </form>
          {subscribed && <p className="subscription-message" role="status">You're subscribed. Welcome to Luma!</p>}
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Luma Studio</span>
        <div>
          {['Privacy', 'Terms', 'Accessibility'].map((item) => (
            <button type="button" key={item} onClick={() => onSelect(item)}>{item}</button>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [panel, setPanel] = useState(null);
  const [toast, setToast] = useState('');
  const [bagCount, setBagCount] = useState(2);
  const toastTimeout = useRef(null);

  function notify(message) {
    setToast(message);
    window.clearTimeout(toastTimeout.current);
    toastTimeout.current = window.setTimeout(() => setToast(''), 2600);
  }

  function navigate(label) {
    setPanel(null);
    notify(`${label} selected`);
  }

  function openShop() {
    notify('Collection opened');
  }

  return (
    <div className="store">
      <Header onOpen={setPanel} onNavigate={navigate} onHome={() => notify('Welcome to Luma')} bagCount={bagCount} />
      <Hero onShop={openShop} />
      <Footer
        onSelect={(item) => notify(`${item} opened`)}
        onSocial={(network) => notify(`${network} profile opened`)}
      />

      {panel && (
        <div className="panel-backdrop" role="presentation" onMouseDown={() => setPanel(null)}>
          <section className="utility-panel" role="dialog" aria-modal="true" aria-label={`${panel} options`} onMouseDown={(event) => event.stopPropagation()}>
            <div className="panel-heading">
              <h2>{panel === 'bag' ? 'Shopping bag' : panel[0].toUpperCase() + panel.slice(1)}</h2>
              <button type="button" aria-label="Close" onClick={() => setPanel(null)}>×</button>
            </div>

            {panel === 'search' && (
              <form onSubmit={(event) => { event.preventDefault(); notify('Search submitted'); setPanel(null); }}>
                <input className="panel-search" name="query" autoFocus placeholder="Search products..." />
                <div className="quick-options">
                  {['New arrivals', 'Best sellers', 'Home'].map((option) => (
                    <button type="button" key={option} onClick={() => navigate(option)}>{option}</button>
                  ))}
                </div>
              </form>
            )}

            {panel === 'account' && (
              <div className="panel-options">
                <button type="button" onClick={() => notify('Sign in opened')}>Sign in</button>
                <button type="button" onClick={() => notify('Account creation opened')}>Create account</button>
                <button type="button" onClick={() => notify('Orders opened')}>View orders</button>
              </div>
            )}

            {panel === 'bag' && (
              <div className="bag-panel">
                <p>{bagCount} items in your bag</p>
                <button type="button" onClick={() => notify('Checkout opened')}>Checkout</button>
                <button type="button" onClick={() => setBagCount((count) => Math.max(0, count - 1))}>Remove one item</button>
              </div>
            )}

            {panel === 'menu' && (
              <div className="panel-options">
                {['New in', 'Shop', 'Collections', 'About'].map((option) => (
                  <button type="button" key={option} onClick={() => navigate(option)}>{option}</button>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
