import { useEffect, useRef, useState } from 'react'
import { MapPin, Navigation } from 'lucide-react'
import './InteractiveMap.css'

function InteractiveMap({ activities, destination }) {
    const mapRef = useRef(null)
    const [mapLoaded, setMapLoaded] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
        // Check if Google Maps API is loaded
        if (!window.google?.maps) {
            setError('Google Maps API not loaded. Add your API key in .env file.')
            return
        }

        const initMap = async () => {
            try {
                const geocoder = new window.google.maps.Geocoder()

                // Geocode the destination
                geocoder.geocode({ address: destination }, (results, status) => {
                    if (status === 'OK' && results[0]) {
                        const center = results[0].geometry.location

                        const map = new window.google.maps.Map(mapRef.current, {
                            center,
                            zoom: 13,
                            styles: mapStyles,
                            disableDefaultUI: true,
                            zoomControl: true,
                        })

                        // Add markers for activities
                        activities.forEach((activity, index) => {
                            if (activity.coordinates) {
                                const marker = new window.google.maps.Marker({
                                    position: activity.coordinates,
                                    map,
                                    label: {
                                        text: `${index + 1}`,
                                        color: 'white',
                                        fontWeight: 'bold'
                                    },
                                    title: activity.name,
                                })

                                const infoWindow = new window.google.maps.InfoWindow({
                                    content: `
                    <div style="color: #333; padding: 8px;">
                      <strong>${activity.name}</strong>
                      <p style="margin: 4px 0 0; color: #666; font-size: 12px;">
                        ${activity.time} • $${activity.cost}
                      </p>
                    </div>
                  `
                                })

                                marker.addListener('click', () => {
                                    infoWindow.open(map, marker)
                                })
                            }
                        })

                        setMapLoaded(true)
                    } else {
                        setError('Could not find location on map')
                    }
                })
            } catch (err) {
                setError('Failed to load map')
                console.error(err)
            }
        }

        initMap()
    }, [activities, destination])

    // Dark mode map styles
    const mapStyles = [
        { elementType: 'geometry', stylers: [{ color: '#1d2c4d' }] },
        { elementType: 'labels.text.fill', stylers: [{ color: '#8ec3b9' }] },
        { elementType: 'labels.text.stroke', stylers: [{ color: '#1a3646' }] },
        { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#17263c' }] },
        { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#304a7d' }] },
        { featureType: 'poi', elementType: 'geometry', stylers: [{ color: '#283d6a' }] },
    ]

    return (
        <div className="interactive-map">
            {error ? (
                <div className="map-placeholder">
                    <MapPin size={48} />
                    <h4>Map Preview</h4>
                    <p>{error}</p>
                    <div className="activity-list-fallback">
                        {activities.slice(0, 5).map((activity, index) => (
                            <div key={index} className="fallback-item">
                                <span className="fallback-number">{index + 1}</span>
                                <span className="fallback-name">{activity.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div ref={mapRef} className="map-container" />
            )}

            {mapLoaded && (
                <div className="map-legend">
                    <Navigation size={14} />
                    <span>{activities.length} locations</span>
                </div>
            )}
        </div>
    )
}

export default InteractiveMap
