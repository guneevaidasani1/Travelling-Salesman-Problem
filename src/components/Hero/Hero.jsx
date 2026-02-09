import { motion } from 'framer-motion'
import { MapPin, Calendar, Users, Sparkles, ArrowRight } from 'lucide-react'
import './Hero.css'

function Hero({ onStartPlanning }) {
    const features = [
        { icon: MapPin, text: 'AI-Curated Destinations' },
        { icon: Calendar, text: 'Day-by-Day Itineraries' },
        { icon: Users, text: 'Personalized for Groups' },
        { icon: Sparkles, text: 'Hidden Gems & Local Tips' },
    ]

    return (
        <motion.section
            className="hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="hero-container">
                <motion.div
                    className="hero-content"
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                >
                    <div className="hero-badge">
                        <Sparkles size={14} />
                        <span>AI-Powered Travel Planning</span>
                    </div>

                    <h1 className="hero-title">
                        Plan Your Dream Trip
                        <br />
                        <span className="text-gradient">In Seconds</span>
                    </h1>

                    <p className="hero-description">
                        Tell us your destination, dates, and interests. Our AI will craft a
                        personalized day-by-day itinerary complete with landmarks, hidden gems,
                        restaurants, and insider tips.
                    </p>

                    <motion.button
                        className="btn btn-primary hero-cta"
                        onClick={onStartPlanning}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Start Planning
                        <ArrowRight size={20} />
                    </motion.button>

                    <div className="hero-features">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                className="hero-feature"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 + index * 0.1 }}
                            >
                                <feature.icon size={18} />
                                <span>{feature.text}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                >
                    <div className="hero-card hero-card-1">
                        <div className="hero-card-icon">🗼</div>
                        <div className="hero-card-content">
                            <h4>Eiffel Tower</h4>
                            <p>Paris, France</p>
                        </div>
                    </div>

                    <div className="hero-card hero-card-2">
                        <div className="hero-card-icon">🏯</div>
                        <div className="hero-card-content">
                            <h4>Fushimi Inari</h4>
                            <p>Kyoto, Japan</p>
                        </div>
                    </div>

                    <div className="hero-card hero-card-3">
                        <div className="hero-card-icon">🗽</div>
                        <div className="hero-card-content">
                            <h4>Times Square</h4>
                            <p>New York, USA</p>
                        </div>
                    </div>

                    <div className="hero-globe">🌍</div>
                </motion.div>
            </div>
        </motion.section>
    )
}

export default Hero
