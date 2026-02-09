import { motion } from 'framer-motion'
import { Sparkles, MapPin, Calendar, Users, Wallet } from 'lucide-react'
import './LoadingScreen.css'

const loadingMessages = [
    'Discovering hidden gems...',
    'Planning the perfect route...',
    'Finding the best restaurants...',
    'Curating local experiences...',
    'Calculating travel times...',
    'Adding insider tips...',
]

function LoadingScreen({ tripData }) {
    return (
        <motion.div
            className="loading-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <div className="loading-content">
                <motion.div
                    className="loading-icon"
                    animate={{
                        rotate: 360,
                        scale: [1, 1.1, 1]
                    }}
                    transition={{
                        rotate: { duration: 8, repeat: Infinity, ease: 'linear' },
                        scale: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
                    }}
                >
                    <Sparkles size={48} />
                </motion.div>

                <h2>Creating Your Perfect Trip</h2>

                <div className="loading-trip-info">
                    <div className="loading-info-item">
                        <MapPin size={16} />
                        <span>{tripData?.destination || 'Your Destination'}</span>
                    </div>
                    <div className="loading-info-item">
                        <Calendar size={16} />
                        <span>
                            {tripData?.startDate
                                ? `${tripData.startDate.toLocaleDateString()} - ${tripData.endDate?.toLocaleDateString()}`
                                : 'Your Dates'
                            }
                        </span>
                    </div>
                    <div className="loading-info-item">
                        <Users size={16} />
                        <span>{tripData?.travelers || 2} travelers</span>
                    </div>
                    <div className="loading-info-item">
                        <Wallet size={16} />
                        <span className="capitalize">{tripData?.budget || 'moderate'} budget</span>
                    </div>
                </div>

                <div className="loading-messages">
                    {loadingMessages.map((message, index) => (
                        <motion.p
                            key={index}
                            className="loading-message"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 1, 1, 0] }}
                            transition={{
                                duration: 3,
                                delay: index * 3,
                                repeat: Infinity,
                                repeatDelay: (loadingMessages.length - 1) * 3,
                            }}
                        >
                            {message}
                        </motion.p>
                    ))}
                </div>

                <div className="loading-bar">
                    <motion.div
                        className="loading-bar-fill"
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 12, ease: 'easeInOut' }}
                    />
                </div>
            </div>
        </motion.div>
    )
}

export default LoadingScreen
