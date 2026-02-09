import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import TripInputForm from './components/TripInputForm/TripInputForm'
import ItineraryDisplay from './components/ItineraryDisplay/ItineraryDisplay'
import LoadingScreen from './components/LoadingScreen/LoadingScreen'
import './App.css'

function App() {
  const [tripData, setTripData] = useState(null)
  const [itinerary, setItinerary] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)

  const handleStartPlanning = () => {
    setShowForm(true)
  }

  const handleFormSubmit = async (data) => {
    setTripData(data)
    setIsLoading(true)

    // Simulate API call - in production this would call Claude API
    try {
      // Import and use the Claude API service
      const { generateItinerary } = await import('./services/claudeApi')
      const generatedItinerary = await generateItinerary(data)
      setItinerary(generatedItinerary)
    } catch (error) {
      console.error('Error generating itinerary:', error)
      // Use demo itinerary on error
      const { getDemoItinerary } = await import('./services/demoData')
      setItinerary(getDemoItinerary(data))
    } finally {
      setIsLoading(false)
    }
  }

  const handleReset = () => {
    setTripData(null)
    setItinerary(null)
    setShowForm(false)
  }

  return (
    <div className="app">
      <Header onReset={handleReset} showReset={itinerary !== null} />

      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loading" tripData={tripData} />
        ) : itinerary ? (
          <ItineraryDisplay
            key="itinerary"
            itinerary={itinerary}
            tripData={tripData}
            onReset={handleReset}
          />
        ) : showForm ? (
          <TripInputForm
            key="form"
            onSubmit={handleFormSubmit}
            onBack={() => setShowForm(false)}
          />
        ) : (
          <Hero key="hero" onStartPlanning={handleStartPlanning} />
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
