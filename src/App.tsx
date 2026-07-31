import { Contact } from './components/Contact'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Team } from './components/Team'
import { Work } from './components/Work'

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Team />
        <Work />
        <Contact />
      </main>
    </div>
  )
}
