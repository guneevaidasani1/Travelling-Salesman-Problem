/**
 * Demo itinerary data for testing without API keys
 */

const demoDestinations = {
    default: generateGenericItinerary,
    'tokyo': generateTokyoItinerary,
    'paris': generateParisItinerary,
    'new york': generateNewYorkItinerary,
}

export function getDemoItinerary(tripData) {
    const duration = Math.ceil(
        (tripData.endDate - tripData.startDate) / (1000 * 60 * 60 * 24)
    ) + 1

    const destinationLower = tripData.destination.toLowerCase()

    // Check for specific destination
    for (const [key, generator] of Object.entries(demoDestinations)) {
        if (destinationLower.includes(key) && key !== 'default') {
            return generator(tripData, duration)
        }
    }

    // Use generic generator for unknown destinations
    return generateGenericItinerary(tripData, duration)
}

function generateTokyoItinerary(tripData, duration) {
    const budgetMultiplier = { economy: 1, moderate: 1.8, luxury: 3 }[tripData.budget]
    const baseBudget = 150

    const days = []

    const tokyoActivities = [
        // Day 1 activities
        [
            {
                name: "Senso-ji Temple",
                type: "culture",
                time: "09:00",
                duration: "2 hours",
                description: "Tokyo's oldest and most significant temple. Walk through the iconic Kaminarimon Gate and explore Nakamise shopping street.",
                location: "Asakusa, Tokyo",
                cost: Math.round(0 * budgetMultiplier),
                transport: "Take the Ginza Line to Asakusa Station, 5 min walk",
                tip: "Arrive early to avoid crowds and get the best photos",
                alternative: { name: "Meiji Shrine", cost: 0 }
            },
            {
                name: "Tsukiji Outer Market",
                type: "food",
                time: "11:30",
                duration: "1.5 hours",
                description: "Experience the bustling fish market with fresh sushi, street food, and local delicacies.",
                location: "Tsukiji, Chuo City",
                cost: Math.round(25 * budgetMultiplier),
                transport: "Take the Hibiya Line to Tsukiji Station",
                tip: "Try the tamagoyaki (Japanese omelette) from Yamacho",
                alternative: { name: "Toyosu Market Tour", cost: Math.round(35 * budgetMultiplier) }
            },
            {
                name: "teamLab Borderless",
                type: "culture",
                time: "14:00",
                duration: "3 hours",
                description: "Immersive digital art museum with stunning interactive installations.",
                location: "Azabudai Hills, Minato City",
                cost: Math.round(30 * budgetMultiplier),
                transport: "Take the Yurikamome to Telecom Center",
                tip: "Wear dark clothing to blend with the art",
                alternative: { name: "Mori Art Museum", cost: Math.round(20 * budgetMultiplier) }
            },
            {
                name: "Shibuya Crossing & Dinner",
                type: "nightlife",
                time: "18:00",
                duration: "3 hours",
                description: "Experience the world's busiest crossing and enjoy dinner in Shibuya.",
                location: "Shibuya, Tokyo",
                cost: Math.round(45 * budgetMultiplier),
                transport: "Take the Yamanote Line to Shibuya",
                tip: "View the crossing from Starbucks or Shibuya Sky for best photos",
                alternative: { name: "Shinjuku Golden Gai", cost: Math.round(30 * budgetMultiplier) }
            }
        ],
        // Day 2 activities
        [
            {
                name: "Harajuku & Takeshita Street",
                type: "shopping",
                time: "10:00",
                duration: "2 hours",
                description: "Explore Tokyo's youth culture hub with unique fashion, crepes, and quirky shops.",
                location: "Harajuku, Shibuya City",
                cost: Math.round(20 * budgetMultiplier),
                transport: "Take the Yamanote Line to Harajuku Station",
                tip: "Try a rainbow cotton candy from Totti Candy Factory",
                alternative: { name: "Omotesando", cost: Math.round(15 * budgetMultiplier) }
            },
            {
                name: "Meiji Shrine",
                type: "nature",
                time: "12:30",
                duration: "1.5 hours",
                description: "Peaceful Shinto shrine dedicated to Emperor Meiji, surrounded by 170 acres of forest.",
                location: "Yoyogi, Shibuya City",
                cost: 0,
                transport: "5 minute walk from Harajuku",
                tip: "Write your wish on an ema (wooden wishing plaque)",
                alternative: { name: "Yoyogi Park", cost: 0 }
            },
            {
                name: "Ramen at Ichiran",
                type: "food",
                time: "14:30",
                duration: "1 hour",
                description: "Famous tonkotsu ramen chain with individual booths for focused eating.",
                location: "Shibuya or Shinjuku",
                cost: Math.round(15 * budgetMultiplier),
                transport: "Multiple locations throughout Tokyo",
                tip: "Customize your noodle firmness and broth richness",
                alternative: { name: "Fuunji Tsukemen", cost: Math.round(12 * budgetMultiplier) }
            },
            {
                name: "Shinjuku Gyoen National Garden",
                type: "nature",
                time: "16:00",
                duration: "2 hours",
                description: "Beautiful garden featuring Japanese, French, and English landscape designs.",
                location: "Shinjuku, Tokyo",
                cost: Math.round(5 * budgetMultiplier),
                transport: "5 min walk from Shinjuku Station",
                tip: "Perfect for cherry blossoms in spring or autumn colors",
                alternative: { name: "Ueno Park", cost: 0 }
            },
            {
                name: "Robot Restaurant",
                type: "nightlife",
                time: "19:30",
                duration: "2 hours",
                description: "Crazy, neon-lit show featuring robots, dancers, and lasers in Shinjuku.",
                location: "Kabukicho, Shinjuku",
                cost: Math.round(80 * budgetMultiplier),
                transport: "Shinjuku Station Exit East",
                tip: "Book in advance - shows sell out quickly",
                alternative: { name: "Golden Gai Bar Hopping", cost: Math.round(40 * budgetMultiplier) }
            }
        ],
        // Day 3 activities
        [
            {
                name: "Tokyo Skytree",
                type: "attraction",
                time: "09:00",
                duration: "1.5 hours",
                description: "Japan's tallest structure with observation decks offering panoramic city views.",
                location: "Sumida City, Tokyo",
                cost: Math.round(25 * budgetMultiplier),
                transport: "Tobu Skytree Line to Tokyo Skytree Station",
                tip: "Visit on a clear day for views of Mt. Fuji",
                alternative: { name: "Tokyo Tower", cost: Math.round(20 * budgetMultiplier) }
            },
            {
                name: "Akihabara Electric Town",
                type: "shopping",
                time: "11:30",
                duration: "2.5 hours",
                description: "Anime, manga, electronics, and gaming paradise. Experience maid cafes and arcade halls.",
                location: "Akihabara, Chiyoda City",
                cost: Math.round(30 * budgetMultiplier),
                transport: "JR Yamanote Line to Akihabara",
                tip: "Visit Mandarake for vintage anime goods",
                alternative: { name: "Nakano Broadway", cost: Math.round(25 * budgetMultiplier) }
            },
            {
                name: "Sushi Lunch at Ginza",
                type: "food",
                time: "14:30",
                duration: "1.5 hours",
                description: "Experience omakase sushi in Tokyo's upscale Ginza district.",
                location: "Ginza, Chuo City",
                cost: Math.round(60 * budgetMultiplier),
                transport: "Hibiya Line to Ginza Station",
                tip: "For budget option, try standing sushi bars",
                alternative: { name: "Depachika Food Hall", cost: Math.round(25 * budgetMultiplier) }
            },
            {
                name: "Imperial Palace East Gardens",
                type: "culture",
                time: "16:30",
                duration: "1.5 hours",
                description: "Free public gardens that were once part of Edo Castle's innermost circles.",
                location: "Chiyoda, Tokyo",
                cost: 0,
                transport: "10 min walk from Tokyo Station",
                tip: "Closed Mondays and Fridays",
                alternative: { name: "National Museum of Modern Art", cost: Math.round(8 * budgetMultiplier) }
            },
            {
                name: "Izakaya Dinner in Yurakucho",
                type: "food",
                time: "19:00",
                duration: "2.5 hours",
                description: "Experience authentic Japanese pub dining under the train tracks.",
                location: "Yurakucho, Chiyoda City",
                cost: Math.round(40 * budgetMultiplier),
                transport: "JR Yamanote to Yurakucho Station",
                tip: "Try yakitori and draft beer at the tiny stalls",
                alternative: { name: "Omoide Yokocho", cost: Math.round(30 * budgetMultiplier) }
            }
        ]
    ]

    for (let i = 0; i < duration; i++) {
        const dayActivities = tokyoActivities[i % tokyoActivities.length]
        days.push({
            day: i + 1,
            overview: `Day ${i + 1} in Tokyo: ${getDayTheme(i)}`,
            tip: getTokyoTip(i),
            activities: dayActivities
        })
    }

    return {
        destination: tripData.destination,
        totalBudget: Math.round(baseBudget * budgetMultiplier * duration),
        days,
        generated: new Date().toISOString()
    }
}

function generateParisItinerary(tripData, duration) {
    const budgetMultiplier = { economy: 1, moderate: 1.8, luxury: 3 }[tripData.budget]
    const baseBudget = 180

    const days = []

    const parisActivities = [
        [
            {
                name: "Eiffel Tower",
                type: "attraction",
                time: "09:00",
                duration: "2.5 hours",
                description: "Iconic symbol of Paris. Take the elevator or stairs to the top for breathtaking views.",
                location: "Champ de Mars, 7th Arrondissement",
                cost: Math.round(28 * budgetMultiplier),
                transport: "Metro Line 6 to Bir-Hakeim",
                tip: "Book tickets online to skip the queue",
                alternative: { name: "Arc de Triomphe", cost: Math.round(15 * budgetMultiplier) }
            },
            {
                name: "Café de Flore Brunch",
                type: "food",
                time: "12:00",
                duration: "1.5 hours",
                description: "Historic café in Saint-Germain-des-Prés, frequented by famous writers and artists.",
                location: "172 Boulevard Saint-Germain",
                cost: Math.round(35 * budgetMultiplier),
                transport: "Metro Line 4 to Saint-Germain-des-Prés",
                tip: "Try the famous hot chocolate",
                alternative: { name: "Les Deux Magots", cost: Math.round(30 * budgetMultiplier) }
            },
            {
                name: "Louvre Museum",
                type: "culture",
                time: "14:00",
                duration: "3 hours",
                description: "World's largest art museum, home to the Mona Lisa and 35,000 works of art.",
                location: "Rue de Rivoli, 1st Arrondissement",
                cost: Math.round(17 * budgetMultiplier),
                transport: "Metro Lines 1 or 7 to Palais Royal",
                tip: "Enter through the Porte des Lions to avoid crowds",
                alternative: { name: "Musée d'Orsay", cost: Math.round(16 * budgetMultiplier) }
            },
            {
                name: "Seine River Cruise",
                type: "attraction",
                time: "18:30",
                duration: "1.5 hours",
                description: "Romantic cruise along the Seine, passing Paris's most famous monuments.",
                location: "Pont de l'Alma",
                cost: Math.round(18 * budgetMultiplier),
                transport: "Metro Line 9 to Alma-Marceau",
                tip: "Take the sunset cruise for magical views",
                alternative: { name: "Walking along Seine", cost: 0 }
            }
        ],
        [
            {
                name: "Montmartre & Sacré-Cœur",
                type: "culture",
                time: "09:30",
                duration: "2.5 hours",
                description: "Bohemian neighborhood with the stunning white basilica and artist square.",
                location: "18th Arrondissement",
                cost: Math.round(0 * budgetMultiplier),
                transport: "Metro Line 2 to Anvers or funicular",
                tip: "Watch out for scammers with string bracelets",
                alternative: { name: "Père Lachaise Cemetery", cost: 0 }
            },
            {
                name: "Amélie's Café",
                type: "food",
                time: "12:30",
                duration: "1 hour",
                description: "Café des Deux Moulins, famous from the film Amélie. Classic French café experience.",
                location: "15 Rue Lepic",
                cost: Math.round(20 * budgetMultiplier),
                transport: "5 min walk from Sacré-Cœur",
                tip: "Order the crème brûlée featured in the movie",
                alternative: { name: "Le Consulat", cost: Math.round(22 * budgetMultiplier) }
            },
            {
                name: "Le Marais Exploration",
                type: "shopping",
                time: "14:30",
                duration: "2.5 hours",
                description: "Trendy neighborhood with designer boutiques, Jewish quarter, and historic mansions.",
                location: "3rd & 4th Arrondissements",
                cost: Math.round(25 * budgetMultiplier),
                transport: "Metro Line 1 to Saint-Paul",
                tip: "Get falafel from L'As du Fallafel",
                alternative: { name: "Champs-Élysées", cost: Math.round(30 * budgetMultiplier) }
            },
            {
                name: "Notre-Dame & Île de la Cité",
                type: "culture",
                time: "17:30",
                duration: "1.5 hours",
                description: "View the cathedral's reconstruction and explore the historic island in the Seine.",
                location: "Île de la Cité",
                cost: 0,
                transport: "Metro Line 4 to Cité",
                tip: "Walk to the nearby Sainte-Chapelle for stunning stained glass",
                alternative: { name: "Sainte-Chapelle", cost: Math.round(12 * budgetMultiplier) }
            },
            {
                name: "Dinner in Latin Quarter",
                type: "food",
                time: "20:00",
                duration: "2 hours",
                description: "Historic student quarter with charming bistros and international cuisine.",
                location: "5th Arrondissement",
                cost: Math.round(45 * budgetMultiplier),
                transport: "Metro Line 10 to Cluny-La Sorbonne",
                tip: "Avoid restaurants with hawkers outside",
                alternative: { name: "Saint-Germain restaurants", cost: Math.round(50 * budgetMultiplier) }
            }
        ]
    ]

    for (let i = 0; i < duration; i++) {
        const dayActivities = parisActivities[i % parisActivities.length]
        days.push({
            day: i + 1,
            overview: `Day ${i + 1} in Paris: ${getParisDayTheme(i)}`,
            tip: getParisTip(i),
            activities: dayActivities
        })
    }

    return {
        destination: tripData.destination,
        totalBudget: Math.round(baseBudget * budgetMultiplier * duration),
        days,
        generated: new Date().toISOString()
    }
}

function generateNewYorkItinerary(tripData, duration) {
    const budgetMultiplier = { economy: 1, moderate: 1.8, luxury: 3 }[tripData.budget]
    const baseBudget = 200

    const days = []

    const nycActivities = [
        [
            {
                name: "Statue of Liberty & Ellis Island",
                type: "culture",
                time: "08:30",
                duration: "4 hours",
                description: "Visit America's most iconic symbol of freedom and the historic immigration center.",
                location: "Liberty Island, New York Harbor",
                cost: Math.round(24 * budgetMultiplier),
                transport: "Ferry from Battery Park",
                tip: "Book crown access tickets weeks in advance",
                alternative: { name: "Staten Island Ferry (free views)", cost: 0 }
            },
            {
                name: "Wall Street & 9/11 Memorial",
                type: "culture",
                time: "13:00",
                duration: "2 hours",
                description: "Walk through the Financial District and pay respects at the moving 9/11 Memorial.",
                location: "Lower Manhattan",
                cost: 0,
                transport: "Walk from Battery Park",
                tip: "The Memorial is free; Museum requires timed tickets",
                alternative: { name: "One World Observatory", cost: Math.round(40 * budgetMultiplier) }
            },
            {
                name: "Brooklyn Bridge Walk",
                type: "adventure",
                time: "16:00",
                duration: "1.5 hours",
                description: "Walk across the iconic bridge for stunning skyline views. End in DUMBO.",
                location: "Brooklyn Bridge",
                cost: 0,
                transport: "Subway to Brooklyn Bridge-City Hall",
                tip: "Walk from Manhattan to Brooklyn for best photo opportunities",
                alternative: { name: "Manhattan Bridge", cost: 0 }
            },
            {
                name: "DUMBO & Dinner",
                type: "food",
                time: "18:00",
                duration: "2.5 hours",
                description: "Trendy Brooklyn neighborhood with the famous Manhattan Bridge view and great restaurants.",
                location: "DUMBO, Brooklyn",
                cost: Math.round(55 * budgetMultiplier),
                transport: "End of Brooklyn Bridge walk",
                tip: "Get the classic photo at Washington Street",
                alternative: { name: "Chinatown dinner", cost: Math.round(25 * budgetMultiplier) }
            }
        ],
        [
            {
                name: "Central Park Morning",
                type: "nature",
                time: "09:00",
                duration: "2.5 hours",
                description: "Explore the iconic 843-acre park. Visit Bethesda Fountain, Bow Bridge, and the Mall.",
                location: "Central Park",
                cost: 0,
                transport: "Subway to 59th St-Columbus Circle",
                tip: "Rent a rowboat at the Loeb Boathouse",
                alternative: { name: "High Line", cost: 0 }
            },
            {
                name: "The Met Museum",
                type: "culture",
                time: "12:00",
                duration: "3 hours",
                description: "One of the world's largest art museums with 2 million works spanning 5,000 years.",
                location: "1000 5th Avenue",
                cost: Math.round(30 * budgetMultiplier),
                transport: "Subway 4/5/6 to 86th St",
                tip: "Suggested admission - pay what you wish for NY residents",
                alternative: { name: "MoMA", cost: Math.round(25 * budgetMultiplier) }
            },
            {
                name: "Times Square",
                type: "attraction",
                time: "16:00",
                duration: "1.5 hours",
                description: "Experience the bright lights, billboards, and energy of the Crossroads of the World.",
                location: "Times Square, Midtown",
                cost: 0,
                transport: "Subway N/Q/R to Times Square-42nd St",
                tip: "Visit after dark for the full neon experience",
                alternative: { name: "Grand Central Terminal", cost: 0 }
            },
            {
                name: "Broadway Show",
                type: "nightlife",
                time: "19:00",
                duration: "3 hours",
                description: "Catch a world-famous Broadway musical or play in the Theater District.",
                location: "Broadway, Theater District",
                cost: Math.round(120 * budgetMultiplier),
                transport: "Walk from Times Square",
                tip: "Try TKTS booth for same-day discounted tickets",
                alternative: { name: "Off-Broadway show", cost: Math.round(60 * budgetMultiplier) }
            }
        ]
    ]

    for (let i = 0; i < duration; i++) {
        const dayActivities = nycActivities[i % nycActivities.length]
        days.push({
            day: i + 1,
            overview: `Day ${i + 1} in New York: ${getNYCDayTheme(i)}`,
            tip: getNYCTip(i),
            activities: dayActivities
        })
    }

    return {
        destination: tripData.destination,
        totalBudget: Math.round(baseBudget * budgetMultiplier * duration),
        days,
        generated: new Date().toISOString()
    }
}

function generateGenericItinerary(tripData, duration) {
    const budgetMultiplier = { economy: 1, moderate: 1.8, luxury: 3 }[tripData.budget]
    const baseBudget = 120

    const days = []

    const interestActivities = {
        food: {
            name: "Local Food Tour",
            type: "food",
            description: "Explore the local cuisine with a guided food tour through the best restaurants and markets.",
            tip: "Ask locals for their favorite hidden gems"
        },
        culture: {
            name: "Historical City Tour",
            type: "culture",
            description: "Discover the rich history and cultural heritage with visits to museums and historic sites.",
            tip: "Many museums offer free entry on certain days"
        },
        adventure: {
            name: "Outdoor Adventure",
            type: "adventure",
            description: "Get your adrenaline pumping with exciting outdoor activities in the area.",
            tip: "Book in advance during peak season"
        },
        nightlife: {
            name: "Evening Entertainment",
            type: "nightlife",
            description: "Experience the vibrant nightlife scene with bars, clubs, and live entertainment.",
            tip: "Check local event listings for special performances"
        },
        shopping: {
            name: "Shopping District",
            type: "shopping",
            description: "Browse local boutiques, markets, and shopping centers for unique finds.",
            tip: "Haggling is expected at local markets"
        },
        nature: {
            name: "Nature Excursion",
            type: "nature",
            description: "Escape to natural landscapes with hiking, parks, or scenic viewpoints.",
            tip: "Start early to avoid crowds and heat"
        }
    }

    for (let i = 0; i < duration; i++) {
        const dayActivities = []

        // Morning activity
        dayActivities.push({
            name: `Morning at ${tripData.destination} Landmark`,
            type: "attraction",
            time: "09:00",
            duration: "2 hours",
            description: `Visit the most iconic landmark in ${tripData.destination}. Start your day with stunning views and photo opportunities.`,
            location: `Central ${tripData.destination}`,
            cost: Math.round(20 * budgetMultiplier),
            transport: "Public transport or taxi from hotel",
            tip: "Arrive early to beat the crowds",
            alternative: { name: "Alternative viewpoint", cost: Math.round(10 * budgetMultiplier) }
        })

        // Lunch
        dayActivities.push({
            name: "Traditional Local Lunch",
            type: "food",
            time: "12:00",
            duration: "1.5 hours",
            description: "Enjoy authentic local cuisine at a recommended restaurant known for traditional flavors.",
            location: `Popular dining area in ${tripData.destination}`,
            cost: Math.round(25 * budgetMultiplier),
            transport: "Short walk from morning activity",
            tip: "Try the chef's special or local favorite dish",
            alternative: { name: "Street food market", cost: Math.round(12 * budgetMultiplier) }
        })

        // Afternoon based on interests
        const interest = tripData.interests[i % tripData.interests.length] || 'culture'
        const interestActivity = interestActivities[interest]

        dayActivities.push({
            name: interestActivity.name,
            type: interestActivity.type,
            time: "14:30",
            duration: "2.5 hours",
            description: interestActivity.description,
            location: `${tripData.destination} ${interest} district`,
            cost: Math.round(35 * budgetMultiplier),
            transport: "Public transport from lunch spot",
            tip: interestActivity.tip,
            alternative: { name: "Relaxed cafe visit", cost: Math.round(15 * budgetMultiplier) }
        })

        // Evening
        dayActivities.push({
            name: "Sunset & Dinner Experience",
            type: "food",
            time: "18:30",
            duration: "3 hours",
            description: `End your day with a memorable dinner at a highly-rated restaurant in ${tripData.destination}.`,
            location: `Scenic area in ${tripData.destination}`,
            cost: Math.round(50 * budgetMultiplier),
            transport: "Taxi or rideshare recommended",
            tip: "Make reservations in advance for popular spots",
            alternative: { name: "Casual local eatery", cost: Math.round(25 * budgetMultiplier) }
        })

        days.push({
            day: i + 1,
            overview: `Day ${i + 1}: Exploring ${tripData.destination}'s best attractions and local experiences`,
            tip: `Day ${i + 1} Tip: Stay hydrated and wear comfortable shoes for walking`,
            activities: dayActivities
        })
    }

    return {
        destination: tripData.destination,
        totalBudget: Math.round(baseBudget * budgetMultiplier * duration),
        days,
        generated: new Date().toISOString()
    }
}

// Helper functions
function getDayTheme(dayIndex) {
    const themes = [
        "Temples, Street Food & Modern Art",
        "Fashion, Shrines & Nightlife",
        "Views, Gaming & Fine Dining"
    ]
    return themes[dayIndex % themes.length]
}

function getTokyoTip(dayIndex) {
    const tips = [
        "Get a Suica or Pasmo card for easy train travel. Convenience stores have great food!",
        "Many restaurants have plastic food displays outside - point to order easily.",
        "Tipping is not customary in Japan - it can even be considered rude!"
    ]
    return tips[dayIndex % tips.length]
}

function getParisDayTheme(dayIndex) {
    const themes = [
        "Icons, Art & Romance",
        "Bohemian Charm & Historic Quarters"
    ]
    return themes[dayIndex % themes.length]
}

function getParisTip(dayIndex) {
    const tips = [
        "Metro tickets come in books of 10 (carnet) for savings. Paris Museum Pass is great value!",
        "Parisians appreciate when you try French - start with 'Bonjour' at every interaction."
    ]
    return tips[dayIndex % tips.length]
}

function getNYCDayTheme(dayIndex) {
    const themes = [
        "History, Views & Brooklyn Vibes",
        "Parks, Art & Broadway Magic"
    ]
    return themes[dayIndex % themes.length]
}

function getNYCTip(dayIndex) {
    const tips = [
        "Get an unlimited MetroCard for public transport. Walk as much as possible!",
        "Download the NYC subway app for real-time train updates. Museums often have late-night hours."
    ]
    return tips[dayIndex % tips.length]
}
