import { useState } from 'react'
import { motion } from 'framer-motion'
import { X, Copy, Check, Mail, Link2, Twitter, Facebook } from 'lucide-react'
import './ShareModal.css'

function ShareModal({ itinerary, tripData, onClose }) {
    const [copied, setCopied] = useState(false)

    const shareUrl = window.location.href
    const shareText = `Check out my ${tripData.destination} itinerary! ${itinerary.days.length} days of adventure planned with PlanMyTrip.`

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(shareUrl)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch (err) {
            console.error('Failed to copy:', err)
        }
    }

    const handleShare = (platform) => {
        const urls = {
            twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
            email: `mailto:?subject=${encodeURIComponent(`My ${tripData.destination} Itinerary`)}&body=${encodeURIComponent(shareText + '\n\n' + shareUrl)}`
        }

        window.open(urls[platform], '_blank')
    }

    return (
        <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
        >
            <motion.div
                className="share-modal"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
            >
                <button className="modal-close" onClick={onClose}>
                    <X size={20} />
                </button>

                <h3>Share Your Itinerary</h3>
                <p>Share your {tripData.destination} adventure with friends and family!</p>

                <div className="share-link">
                    <div className="link-display">
                        <Link2 size={18} />
                        <span>{shareUrl}</span>
                    </div>
                    <button className="copy-btn" onClick={handleCopyLink}>
                        {copied ? <Check size={18} /> : <Copy size={18} />}
                        {copied ? 'Copied!' : 'Copy'}
                    </button>
                </div>

                <div className="share-divider">
                    <span>or share via</span>
                </div>

                <div className="share-buttons">
                    <button
                        className="share-btn twitter"
                        onClick={() => handleShare('twitter')}
                    >
                        <Twitter size={20} />
                        Twitter
                    </button>
                    <button
                        className="share-btn facebook"
                        onClick={() => handleShare('facebook')}
                    >
                        <Facebook size={20} />
                        Facebook
                    </button>
                    <button
                        className="share-btn email"
                        onClick={() => handleShare('email')}
                    >
                        <Mail size={20} />
                        Email
                    </button>
                </div>

                <div className="share-preview">
                    <h4>Trip Preview</h4>
                    <div className="preview-content">
                        <span className="preview-destination">📍 {tripData.destination}</span>
                        <span className="preview-duration">📅 {itinerary.days.length} days</span>
                        <span className="preview-travelers">👥 {tripData.travelers} travelers</span>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    )
}

export default ShareModal
