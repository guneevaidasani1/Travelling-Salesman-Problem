import { useState } from 'react'
import { motion } from 'framer-motion'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import {
    MapPin,
    Calendar,
    Users,
    Wallet,
    Heart,
    ArrowRight,
    ArrowLeft,
    Utensils,
    Landmark,
    Mountain,
    Moon,
    ShoppingBag,
    TreePine
} from 'lucide-react'
import './TripInputForm.css'

const budgetLevels = [
    { id: 'economy', label: 'Economy', description: 'Budget-friendly options', icon: '💰' },
    { id: 'moderate', label: 'Moderate', description: 'Balanced comfort & value', icon: '💎' },
    { id: 'luxury', label: 'Luxury', description: 'Premium experiences', icon: '👑' },
]

const interests = [
    { id: 'food', label: 'Food & Dining', icon: Utensils, color: '#ff6b6b' },
    { id: 'culture', label: 'Culture & History', icon: Landmark, color: '#9b59b6' },
    { id: 'adventure', label: 'Adventure', icon: Mountain, color: '#e67e22' },
    { id: 'nightlife', label: 'Nightlife', icon: Moon, color: '#3498db' },
    { id: 'shopping', label: 'Shopping', icon: ShoppingBag, color: '#1abc9c' },
    { id: 'nature', label: 'Nature', icon: TreePine, color: '#27ae60' },
]

function TripInputForm({ onSubmit, onBack }) {
    const [step, setStep] = useState(1)
    const [formData, setFormData] = useState({
        destination: '',
        startDate: null,
        endDate: null,
        travelers: 2,
        budget: 'moderate',
        interests: [],
    })

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }))
    }

    const toggleInterest = (interestId) => {
        setFormData(prev => ({
            ...prev,
            interests: prev.interests.includes(interestId)
                ? prev.interests.filter(i => i !== interestId)
                : [...prev.interests, interestId]
        }))
    }

    const nextStep = () => setStep(prev => Math.min(prev + 1, 3))
    const prevStep = () => setStep(prev => Math.max(prev - 1, 1))

    const handleSubmit = (e) => {
        e.preventDefault()
        if (formData.destination && formData.startDate && formData.endDate && formData.interests.length > 0) {
            onSubmit(formData)
        }
    }

    const isStepValid = () => {
        switch (step) {
            case 1:
                return formData.destination.trim() !== ''
            case 2:
                return formData.startDate && formData.endDate
            case 3:
                return formData.interests.length > 0
            default:
                return true
        }
    }

    const getDuration = () => {
        if (formData.startDate && formData.endDate) {
            const diff = Math.ceil((formData.endDate - formData.startDate) / (1000 * 60 * 60 * 24))
            return diff + 1
        }
        return 0
    }

    return (
        <motion.section
            className="form-section"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <div className="form-container">
                <motion.div
                    className="form-header"
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                >
                    <button className="back-button" onClick={onBack}>
                        <ArrowLeft size={20} />
                        Back
                    </button>

                    <div className="step-indicator">
                        {[1, 2, 3].map((s) => (
                            <div
                                key={s}
                                className={`step-dot ${s === step ? 'active' : ''} ${s < step ? 'completed' : ''}`}
                            />
                        ))}
                    </div>
                </motion.div>

                <form onSubmit={handleSubmit} className="trip-form">
                    {/* Step 1: Destination & Travelers */}
                    {step === 1 && (
                        <motion.div
                            className="form-step"
                            initial={{ x: 50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -50, opacity: 0 }}
                        >
                            <div className="step-title">
                                <MapPin size={32} className="step-icon" />
                                <div>
                                    <h2>Where are you going?</h2>
                                    <p>Enter your dream destination</p>
                                </div>
                            </div>

                            <div className="input-group large">
                                <input
                                    type="text"
                                    className="input destination-input"
                                    placeholder="e.g., Tokyo, Japan"
                                    value={formData.destination}
                                    onChange={(e) => handleChange('destination', e.target.value)}
                                    autoFocus
                                />
                            </div>

                            <div className="travelers-section">
                                <label>
                                    <Users size={18} />
                                    Number of Travelers
                                </label>
                                <div className="travelers-control">
                                    <button
                                        type="button"
                                        className="travelers-btn"
                                        onClick={() => handleChange('travelers', Math.max(1, formData.travelers - 1))}
                                    >
                                        -
                                    </button>
                                    <span className="travelers-count">{formData.travelers}</span>
                                    <button
                                        type="button"
                                        className="travelers-btn"
                                        onClick={() => handleChange('travelers', Math.min(20, formData.travelers + 1))}
                                    >
                                        +
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* Step 2: Dates & Budget */}
                    {step === 2 && (
                        <motion.div
                            className="form-step"
                            initial={{ x: 50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -50, opacity: 0 }}
                        >
                            <div className="step-title">
                                <Calendar size={32} className="step-icon" />
                                <div>
                                    <h2>When are you traveling?</h2>
                                    <p>Select your travel dates and budget</p>
                                </div>
                            </div>

                            <div className="dates-section">
                                <div className="date-picker-group">
                                    <label>Start Date</label>
                                    <DatePicker
                                        selected={formData.startDate}
                                        onChange={(date) => handleChange('startDate', date)}
                                        selectsStart
                                        startDate={formData.startDate}
                                        endDate={formData.endDate}
                                        minDate={new Date()}
                                        placeholderText="Select start date"
                                        className="input date-input"
                                    />
                                </div>

                                <div className="date-picker-group">
                                    <label>End Date</label>
                                    <DatePicker
                                        selected={formData.endDate}
                                        onChange={(date) => handleChange('endDate', date)}
                                        selectsEnd
                                        startDate={formData.startDate}
                                        endDate={formData.endDate}
                                        minDate={formData.startDate || new Date()}
                                        placeholderText="Select end date"
                                        className="input date-input"
                                    />
                                </div>
                            </div>

                            {getDuration() > 0 && (
                                <div className="duration-badge">
                                    📅 {getDuration()} day{getDuration() > 1 ? 's' : ''} trip
                                </div>
                            )}

                            <div className="budget-section">
                                <label>
                                    <Wallet size={18} />
                                    Budget Level
                                </label>
                                <div className="budget-options">
                                    {budgetLevels.map((level) => (
                                        <button
                                            key={level.id}
                                            type="button"
                                            className={`budget-option ${formData.budget === level.id ? 'active' : ''}`}
                                            onClick={() => handleChange('budget', level.id)}
                                        >
                                            <span className="budget-icon">{level.icon}</span>
                                            <span className="budget-label">{level.label}</span>
                                            <span className="budget-desc">{level.description}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* Step 3: Interests */}
                    {step === 3 && (
                        <motion.div
                            className="form-step"
                            initial={{ x: 50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -50, opacity: 0 }}
                        >
                            <div className="step-title">
                                <Heart size={32} className="step-icon" />
                                <div>
                                    <h2>What interests you?</h2>
                                    <p>Select at least one to personalize your trip</p>
                                </div>
                            </div>

                            <div className="interests-grid">
                                {interests.map((interest) => (
                                    <button
                                        key={interest.id}
                                        type="button"
                                        className={`interest-option ${formData.interests.includes(interest.id) ? 'active' : ''}`}
                                        onClick={() => toggleInterest(interest.id)}
                                        style={{ '--interest-color': interest.color }}
                                    >
                                        <interest.icon size={28} />
                                        <span>{interest.label}</span>
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* Navigation */}
                    <div className="form-navigation">
                        {step > 1 && (
                            <button type="button" className="btn btn-secondary" onClick={prevStep}>
                                <ArrowLeft size={18} />
                                Previous
                            </button>
                        )}

                        {step < 3 ? (
                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={nextStep}
                                disabled={!isStepValid()}
                            >
                                Next
                                <ArrowRight size={18} />
                            </button>
                        ) : (
                            <button
                                type="submit"
                                className="btn btn-primary generate-btn"
                                disabled={!isStepValid()}
                            >
                                Generate Itinerary
                                <ArrowRight size={18} />
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </motion.section>
    )
}

export default TripInputForm
