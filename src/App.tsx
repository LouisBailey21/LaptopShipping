import Hero from './components/Hero'
import Navigation from './components/Navigation'
import AboutTeam from './components/AboutTeam'
import PathToIncome from './components/PathToIncome'
import PrimaryRole from './components/PrimaryRole'
import BonusTasks from './components/BonusTasks'
import Compensation from './components/Compensation'
import IdealPartner from './components/IdealPartner'
import SecurityTrust from './components/SecurityTrust'
import WhyItMakesSense from './components/WhyItMakesSense'
import Partners from './components/Partners'
import FAQ from './components/FAQ'
import ApplicationForm from './components/ApplicationForm'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="App">
      <Navigation />
      <Hero />
      <AboutTeam />
      <PathToIncome />
      <PrimaryRole />
      <BonusTasks />
      <Compensation />
      <IdealPartner />
      <SecurityTrust />
      <WhyItMakesSense />
      <Partners />
      <FAQ />
      <ApplicationForm />
      <Footer />
    </div>
  )
}

export default App

