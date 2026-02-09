import axios from 'axios'

const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages'

/**
 * Generate a travel itinerary using Claude API
 * @param {Object} tripData - Trip configuration
 * @returns {Promise<Object>} Generated itinerary
 */
export async function generateItinerary(tripData) {
    const apiKey = import.meta.env.VITE_CLAUDE_API_KEY

    if (!apiKey) {
        console.log('Claude API key not found, using demo data')
        const { getDemoItinerary } = await import('./demoData')
        return getDemoItinerary(tripData)
    }

    const duration = Math.ceil(
        (tripData.endDate - tripData.startDate) / (1000 * 60 * 60 * 24)
    ) + 1

    const prompt = buildPrompt(tripData, duration)

    try {
        const response = await axios.post(
            CLAUDE_API_URL,
            {
                model: 'claude-sonnet-4-20250514',
                max_tokens: 4096,
                messages: [
                    {
                        role: 'user',
                        content: prompt
                    }
                ]
            },
            {
                headers: {
                    'Content-Type': 'application/json',
                    'x-api-key': apiKey,
                    'anthropic-version': '2023-06-01',
                    'anthropic-dangerous-direct-browser-access': 'true'
                }
            }
        )

        const content = response.data.content[0].text
        return parseItineraryResponse(content, tripData, duration)
    } catch (error) {
        console.error('Error calling Claude API:', error)
        // Fall back to demo data
        const { getDemoItinerary } = await import('./demoData')
        return getDemoItinerary(tripData)
    }
}

function buildPrompt(tripData, duration) {
    const budgetRanges = {
        economy: '$50-100 per day per person',
        moderate: '$150-300 per day per person',
        luxury: '$400+ per day per person'
    }

    const interestLabels = {
        food: 'Food & Dining',
        culture: 'Culture & History',
        adventure: 'Adventure Activities',
        nightlife: 'Nightlife & Entertainment',
        shopping: 'Shopping',
        nature: 'Nature & Outdoors'
    }

    const selectedInterests = tripData.interests
        .map(i => interestLabels[i] || i)
        .join(', ')

    return `You are an expert travel planner. Create a detailed ${duration}-day itinerary for ${tripData.travelers} traveler(s) visiting ${tripData.destination}.

Budget Level: ${tripData.budget} (${budgetRanges[tripData.budget]})
Interests: ${selectedInterests}

Generate a JSON response with the following structure:
{
  "destination": "${tripData.destination}",
  "totalBudget": <estimated total budget in USD>,
  "days": [
    {
      "day": 1,
      "overview": "Brief overview of the day's theme",
      "tip": "Local insider tip for this day",
      "activities": [
        {
          "name": "Activity name",
          "type": "food|culture|adventure|nightlife|shopping|nature|attraction",
          "time": "09:00",
          "duration": "2 hours",
          "description": "Detailed description",
          "location": "Specific address or area",
          "cost": <cost in USD as number>,
          "transport": "How to get there from previous location",
          "tip": "Insider tip for this activity",
          "alternative": {
            "name": "Alternative option name",
            "cost": <alternative cost>
          }
        }
      ]
    }
  ]
}

Requirements:
1. Include 4-6 activities per day covering morning, afternoon, and evening
2. Mix famous landmarks with hidden gems
3. Include restaurant recommendations matching the budget level
4. Add transportation details between locations
5. Provide estimated costs for each activity
6. Include at least one alternative option per day for flexibility
7. Add local insider tips throughout
8. Consider opening hours and logical travel routing

Respond ONLY with valid JSON, no additional text.`
}

function parseItineraryResponse(content, tripData, duration) {
    try {
        // Try to extract JSON from the response
        const jsonMatch = content.match(/\{[\s\S]*\}/)
        if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0])
            return {
                ...parsed,
                destination: tripData.destination,
                generated: new Date().toISOString()
            }
        }
    } catch (error) {
        console.error('Error parsing itinerary response:', error)
    }

    // Fall back to demo data if parsing fails
    const { getDemoItinerary } = require('./demoData')
    return getDemoItinerary(tripData)
}

export default { generateItinerary }
