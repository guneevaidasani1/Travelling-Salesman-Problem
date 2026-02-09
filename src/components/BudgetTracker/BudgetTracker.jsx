import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Wallet, TrendingUp, DollarSign } from 'lucide-react'
import './BudgetTracker.css'

function BudgetTracker({ activities, totalBudget, budget }) {
    const stats = useMemo(() => {
        const totalSpent = activities.reduce((sum, activity) => sum + activity.cost, 0)
        const percentage = Math.round((totalSpent / totalBudget) * 100)
        const remaining = totalBudget - totalSpent

        return {
            totalSpent,
            percentage: Math.min(percentage, 100),
            remaining,
            status: percentage > 90 ? 'danger' : percentage > 70 ? 'warning' : 'safe'
        }
    }, [activities, totalBudget])

    return (
        <div className="budget-tracker">
            <div className="budget-summary">
                <div className="budget-stat">
                    <span className="stat-label">Day Total</span>
                    <span className="stat-value">${stats.totalSpent}</span>
                </div>

                <div className="budget-divider" />

                <div className="budget-stat">
                    <span className="stat-label">Remaining</span>
                    <span className={`stat-value ${stats.status}`}>
                        ${Math.max(0, stats.remaining)}
                    </span>
                </div>
            </div>

            <div className="budget-bar">
                <motion.div
                    className={`budget-bar-fill ${stats.status}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${stats.percentage}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                />
            </div>

            <div className="budget-percent">
                {stats.percentage}% of daily budget
            </div>
        </div>
    )
}

export default BudgetTracker
