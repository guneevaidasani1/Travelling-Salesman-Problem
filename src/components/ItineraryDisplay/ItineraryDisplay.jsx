import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
    MapPin,
    Calendar,
    Users,
    Wallet,
    Download,
    Share2,
    ChevronLeft,
    ChevronRight,
    Sun,
    Sunset,
    Moon,
    Filter,
    Map
} from 'lucide-react'
import ActivityCard from '../ActivityCard/ActivityCard'
import BudgetTracker from '../BudgetTracker/BudgetTracker'
import InteractiveMap from '../InteractiveMap/InteractiveMap'
import ShareModal from '../ShareModal/ShareModal'
import './ItineraryDisplay.css'

function ItineraryDisplay({ itinerary, tripData, onReset }) {
    const [selectedDay, setSelectedDay] = useState(0)
    const [budgetFilter, setBudgetFilter] = useState(100)
    const [showMap, setShowMap] = useState(false)
    const [showShareModal, setShowShareModal] = useState(false)

    const filteredActivities = useMemo(() => {
        if (!itinerary?.days?.[selectedDay]?.activities) return []

        return itinerary.days[selectedDay].activities.filter(activity => {
            const activityCostPercentage = (activity.cost / itinerary.totalBudget) * 100
            return activityCostPercentage <= budgetFilter || budgetFilter === 100
        })
    }, [itinerary, selectedDay, budgetFilter])

    const groupedActivities = useMemo(() => {
        const groups = {
            morning: [],
            afternoon: [],
            evening: []
        }

        filteredActivities.forEach(activity => {
            const hour = parseInt(activity.time.split(':')[0])
            if (hour < 12) {
                groups.morning.push(activity)
            } else if (hour < 17) {
                groups.afternoon.push(activity)
            } else {
                groups.evening.push(activity)
            }
        })

        return groups
    }, [filteredActivities])

    const handleDownload = async () => {
        try {
            const { downloadItinerary } = await import('../../services/downloadService')
            await downloadItinerary(itinerary, tripData)
        } catch (error) {
            console.error('Download failed:', error)
        }
    }

    const navigateDay = (direction) => {
        if (direction === 'prev' && selectedDay > 0) {
            setSelectedDay(prev => prev - 1)
        } else if (direction === 'next' && selectedDay < itinerary.days.length - 1) {
            setSelectedDay(prev => prev + 1)
        }
    }

    if (!itinerary) return null

    const currentDay = itinerary.days[selectedDay]

    return (
        <motion.section
            className="itinerary-section"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <div className="itinerary-container">
                {/* Header */}
                <motion.div
                    className="itinerary-header"
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                >
                    <div className="itinerary-title">
                        <h1 className="text-gradient">{tripData.destination}</h1>
                        <div className="trip-meta">
                            <span className="meta-item">
                                <Calendar size={16} />
                                {tripData.startDate?.toLocaleDateString()} - {tripData.endDate?.toLocaleDateString()}
                            </span>
                            <span className="meta-item">
                                <Users size={16} />
                                {tripData.travelers} traveler{tripData.travelers > 1 ? 's' : ''}
                            </span>
                            <span className={`meta-item budget-${tripData.budget}`}>
                                <Wallet size={16} />
                                {tripData.budget}
                            </span>
                        </div>
                    </div>

                    <div className="itinerary-actions">
                        <button
                            className="btn btn-secondary btn-icon"
                            onClick={() => setShowMap(!showMap)}
                            title="Toggle Map"
                        >
                            <Map size={20} />
                        </button>
                        <button
                            className="btn btn-secondary"
                            onClick={handleDownload}
                        >
                            <Download size={18} />
                            Download
                        </button>
                        <button
                            className="btn btn-primary"
                            onClick={() => setShowShareModal(true)}
                        >
                            <Share2 size={18} />
                            Share
                        </button>
                    </div>
                </motion.div>

                {/* Main Content */}
                <div className={`itinerary-content ${showMap ? 'with-map' : ''}`}>
                    {/* Day Selector */}
                    <div className="day-selector">
                        <button
                            className="day-nav-btn"
                            onClick={() => navigateDay('prev')}
                            disabled={selectedDay === 0}
                        >
                            <ChevronLeft size={20} />
                        </button>

                        <div className="day-tabs">
                            {itinerary.days.map((day, index) => (
                                <button
                                    key={index}
                                    className={`day-tab ${selectedDay === index ? 'active' : ''}`}
                                    onClick={() => setSelectedDay(index)}
                                >
                                    <span className="day-number">Day {index + 1}</span>
                                    <span className="day-date">
                                        {new Date(tripData.startDate.getTime() + index * 86400000).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                                    </span>
                                </button>
                            ))}
                        </div>

                        <button
                            className="day-nav-btn"
                            onClick={() => navigateDay('next')}
                            disabled={selectedDay === itinerary.days.length - 1}
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>

                    {/* Budget Filter */}
                    <div className="budget-filter-section">
                        <div className="budget-filter">
                            <label>
                                <Filter size={16} />
                                Budget Filter: {budgetFilter}%
                            </label>
                            <input
                                type="range"
                                min="20"
                                max="100"
                                value={budgetFilter}
                                onChange={(e) => setBudgetFilter(parseInt(e.target.value))}
                                className="budget-slider"
                            />
                        </div>
                        <BudgetTracker
                            activities={filteredActivities}
                            totalBudget={itinerary.totalBudget}
                            budget={tripData.budget}
                        />
                    </div>

                    {/* Activities Layout */}
                    <div className="activities-layout">
                        <div className="activities-column">
                            {/* Day Overview */}
                            {currentDay?.overview && (
                                <motion.div
                                    className="day-overview card"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    key={selectedDay}
                                >
                                    <h3>Day {selectedDay + 1} Overview</h3>
                                    <p>{currentDay.overview}</p>
                                    {currentDay.tip && (
                                        <div className="day-tip">
                                            💡 <span>{currentDay.tip}</span>
                                        </div>
                                    )}
                                </motion.div>
                            )}

                            {/* Morning Activities */}
                            {groupedActivities.morning.length > 0 && (
                                <div className="time-section">
                                    <div className="time-header">
                                        <Sun size={20} className="time-icon morning" />
                                        <h3>Morning</h3>
                                    </div>
                                    <div className="activities-list">
                                        {groupedActivities.morning.map((activity, index) => (
                                            <ActivityCard
                                                key={`morning-${index}`}
                                                activity={activity}
                                                index={index}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Afternoon Activities */}
                            {groupedActivities.afternoon.length > 0 && (
                                <div className="time-section">
                                    <div className="time-header">
                                        <Sunset size={20} className="time-icon afternoon" />
                                        <h3>Afternoon</h3>
                                    </div>
                                    <div className="activities-list">
                                        {groupedActivities.afternoon.map((activity, index) => (
                                            <ActivityCard
                                                key={`afternoon-${index}`}
                                                activity={activity}
                                                index={index}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Evening Activities */}
                            {groupedActivities.evening.length > 0 && (
                                <div className="time-section">
                                    <div className="time-header">
                                        <Moon size={20} className="time-icon evening" />
                                        <h3>Evening</h3>
                                    </div>
                                    <div className="activities-list">
                                        {groupedActivities.evening.map((activity, index) => (
                                            <ActivityCard
                                                key={`evening-${index}`}
                                                activity={activity}
                                                index={index}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Map Column */}
                        {showMap && (
                            <motion.div
                                className="map-column"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                            >
                                <InteractiveMap
                                    activities={filteredActivities}
                                    destination={tripData.destination}
                                />
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>

            {/* Share Modal */}
            {showShareModal && (
                <ShareModal
                    itinerary={itinerary}
                    tripData={tripData}
                    onClose={() => setShowShareModal(false)}
                />
            )}
        </motion.section>
    )
}

export default ItineraryDisplay
