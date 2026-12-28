import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Coffee, ArrowDown, ArrowUp, Clock, Menu, X, Bean } from 'lucide-react'
import './style.css'

const drinks = [
  { name: 'Cappuccino', image: 'cappuccino', price: '4.50', type: 'Hot', description: 'Double espresso, steamed milk and a thick cap of foam.' },
  { name: 'Iced Latte', image: 'iced', price: '5.00', type: 'Iced', description: 'Espresso poured over ice and cold milk.' },
  { name: 'Espresso', image: 'espresso', price: '3.00', type: 'Hot', description: 'A rich double shot with a dark chocolate finish.' },
  { name: 'Café Latte', image: 'latte', price: '4.75', type: 'Hot', description: 'Smooth espresso with silky milk and a little foam.' }
]

function Header() {
  const [open, setOpen] = useState(false)
  return <header id="home">
    <div className="wrap bar">
      <a className="brand" href="#home"><Coffee size={34}/>Co Ember Coffee</a>
      <button className="toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X/> : <Menu/>}
      </button>
      <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
        <a href="#home">Home</a><a href="#menu">Menu</a><a href="#about">About Us</a>
      </nav>
      <div className="hours"><Clock size={17}/> Daily 7 AM – 7 PM</div>
    </div>
  </header>
}

function CoffeeMenu() {
  const [filter, setFilter] = useState('All')
  const visible = drinks.filter(drink => filter === 'All' || drink.type === filter)
  return <section className="wrap section" id="menu">
    <div className="menuHeading">
      <h2>Our Menu</h2>
      <div className="filters">
        {['All', 'Hot', 'Iced'].map(type =>
          <button key={type} aria-pressed={type === filter} onClick={() => setFilter(type)}>{type}</button>
        )}
      </div>
    </div>
    <div className="grid">
      {visible.map(drink => <article key={drink.name}>
        <img src={'/' + drink.image + '.jpg'} alt={drink.name}/>
        <h3>{drink.name}<span>${drink.price}</span></h3>
        <p>{drink.description}</p>
      </article>)}
    </div>
  </section>
}

function App() {
  return <>
    <Header/>
    <main>
      <section className="hero">
        <div className="wrap">
          <div className="label"><Bean size={19}/> Co Ember Coffee</div>
          <h1>Good coffee.<br/><em>Slow mornings.</em></h1>
          <p>Small-batch coffee, fresh milk and a quiet corner to call your own.</p>
          <a className="cta" href="#menu">Explore Menu <ArrowDown size={18}/></a>
        </div>
      </section>
      <CoffeeMenu/>
      <section id="about">
        <div className="wrap section story">
          <img loading="lazy" src="/friends.jpg" alt="Friends raising three cups of coffee"/>
          <div><h2>About Us</h2>
            <p>Co Ember Coffee started with three friends and a Saturday ritual. We’d brew a pot, pull up chairs and talk until the coffee went cold.</p>
            <p>Today we bring that same unhurried pace to our coffee house. We grind each dose to order and always leave room at the table for one more.</p>
          </div>
        </div>
      </section>
    </main>
    <footer className="wrap">Co Ember Coffee · Demo<a href="#home">Back to top <ArrowUp size={16}/></a></footer>
  </>
}

createRoot(document.getElementById('root')).render(<App/>)
