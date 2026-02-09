import { motion } from 'framer-motion'
import { Plane, RotateCcw } from 'lucide-react'
import './Header.css'

function Header({ onReset, showReset }) {
    return (
        <motion.header
            className="header"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <div className="header-container">
                <div className="logo" onClick={onReset}>
                    <div className="logo-icon">
                        <Plane size={24} />
                    </div>
                    <span className="logo-text">
                        Plan<span className="text-gradient">MyTrip</span>
                    </span>
                </div>

                {showReset && (
                    <motion.button
                        className="btn btn-secondary"
                        onClick={onReset}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <RotateCcw size={18} />
                        New Trip
                    </motion.button>
                )}
            </div>
        </motion.header>
    )
}

export default Header
