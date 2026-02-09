import { useState } from 'react'
import { motion } from 'framer-motion'
import {
    Clock,
    MapPin,
    DollarSign,
    ChevronDown,
    ChevronUp,
    Lightbulb,
    Navigation,
    Utensils,
    Landmark,
    Mountain,
    Moon,
    ShoppingBag,
    TreePine,
    Camera,
    Star
} from 'lucide-react'
import './ActivityCard.css'

const activityIcons = {
    food: Utensils,
    culture: Landmark,
    adventure: Mountain,
    nightlife: Moon,
    shopping: ShoppingBag,
    nature: TreePine,
    attraction: Camera,
    default: Star
}

const activityColors = {
    food: '#ff6b6b',
    culture: '#9b59b6',
    adventure: '#e67e22',
    nightlife: '#3498db',
    shopping: '#1abc9c',
    nature: '#27ae60',
    attraction: '#f39c12',
    default: '#667eea'
}

function ActivityCard({ activity, index }) {
    const [isExpanded, setIsExpanded] = useState(false)

    const Icon = activityIcons[activity.type] || activityIcons.default
    const color = activityColors[activity.type] || activityColors.default

    const getCostLevel = (cost) => {
        if (cost < 30) return 'economy'
        if (cost < 100) return 'moderate'
        return 'luxury'
    }

    return (
        <motion.div
            className="activity-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            style={{ '--activity-color': color }}
        >
            <div className="activity-main" onClick={() => setIsExpanded(!isExpanded)}>
                <div className="activity-icon" style={{ background: `${color}20` }}>
                    <Icon size={24} style={{ color }} />
                </div>

                <div className="activity-content">
                    <div className="activity-header">
                        <h4>{activity.name}</h4>
                        <div className="activity-badges">
                            <span className="activity-time">
                                <Clock size={14} />
                                {activity.time}
                            </span>
                            <span className={`activity-cost badge-${getCostLevel(activity.cost)}`}>
                                <DollarSign size={14} />
                                ${activity.cost}
                            </span>
                        </div>
                    </div>

                    <p className="activity-description">{activity.description}</p>

                    <div className="activity-location">
                        <MapPin size={14} />
                        <span>{activity.location}</span>
                    </div>
                </div>

                <button className="expand-btn">
                    {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
            </div>

            {isExpanded && (
                <motion.div
                    className="activity-details"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                >
                    {activity.duration && (
                        <div className="detail-item">
                            <Clock size={16} />
                            <span>Duration: {activity.duration}</span>
                        </div>
                    )}

                    {activity.transport && (
                        <div className="detail-item">
                            <Navigation size={16} />
                            <span>{activity.transport}</span>
                        </div>
                    )}

                    {activity.tip && (
                        <div className="detail-item tip">
                            <Lightbulb size={16} />
                            <span>{activity.tip}</span>
                        </div>
                    )}

                    {activity.alternative && (
                        <div className="alternative-box">
                            <h5>🔄 Alternative Option</h5>
                            <p>{activity.alternative.name}</p>
                            <span className="alt-cost">${activity.alternative.cost}</span>
                        </div>
                    )}

                    {activity.image && (
                        <div className="activity-image">
                            <img src={activity.image} alt={activity.name} />
                        </div>
                    )}
                </motion.div>
            )}
        </motion.div>
    )
}

export default ActivityCard
