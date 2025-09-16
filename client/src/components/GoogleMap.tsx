import { useEffect, useRef, useState } from 'react';

interface GoogleMapProps {
  address: string;
  className?: string;
}

declare global {
  interface Window {
    google: any;
    initMap: () => void;
  }
}

export function GoogleMap({ address, className = "w-full h-64" }: GoogleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadGoogleMaps = async () => {
      try {
        console.log('Loading Google Maps for address:', address);
        // Fetch API key from server
        const response = await fetch('/api/maps/config');
        if (!response.ok) {
          throw new Error('Failed to get Google Maps configuration');
        }
        const { apiKey } = await response.json();
        console.log('Google Maps API key received');

        if (window.google && window.google.maps) {
          console.log('Google Maps already loaded, initializing map');
          // Use setTimeout to ensure the DOM element is ready
          setTimeout(() => {
            initializeMap();
          }, 100);
          return;
        }

        // Remove any existing Google Maps scripts first
        const existingScript = document.querySelector('script[src*="maps.googleapis.com"]');
        if (existingScript) {
          console.log('Removing existing Google Maps script');
          existingScript.remove();
        }

        // Load Google Maps script
        console.log('Loading Google Maps script with API key');
        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
        script.async = true;
        script.defer = true;
        script.onload = () => {
          console.log('Google Maps script loaded successfully');
          initializeMap();
        };
        script.onerror = () => {
          console.error('Failed to load Google Maps script');
          setError('Failed to load Google Maps');
          setIsLoading(false);
        };
        document.head.appendChild(script);
      } catch (err) {
        console.error('Error loading Google Maps:', err);
        setError('Google Maps konnte nicht geladen werden');
        setIsLoading(false);
      }
    };

    const initializeMap = (retryCount = 0) => {
      if (!mapRef.current) {
        if (retryCount < 10) {
          console.log(`Map ref not available - retrying ${retryCount + 1}/10`);
          setTimeout(() => {
            initializeMap(retryCount + 1);
          }, 100);
          return;
        } else {
          console.error('Map ref not available after 10 retries - giving up');
          setError('Karte konnte nicht geladen werden');
          setIsLoading(false);
          return;
        }
      }
      
      if (!window.google) {
        console.error('Google Maps not available');
        setError('Google Maps konnte nicht geladen werden');
        setIsLoading(false);
        return;
      }

      console.log('Initializing map with address:', address);
      const geocoder = new window.google.maps.Geocoder();
      
      geocoder.geocode({ address }, (results: any, status: any) => {
        console.log('Geocode status:', status, 'Results:', results);
        
        if (status === 'OK' && results[0]) {
          console.log('Geocoding successful, creating map');
          
          const map = new window.google.maps.Map(mapRef.current, {
            center: results[0].geometry.location,
            zoom: 15,
            styles: [
              {
                featureType: 'all',
                elementType: 'geometry.fill',
                stylers: [{ color: '#f5f5f5' }]
              },
              {
                featureType: 'water',
                elementType: 'geometry',
                stylers: [{ color: '#c9e9ff' }]
              },
              {
                featureType: 'landscape',
                elementType: 'geometry',
                stylers: [{ color: '#f0f4f0' }]
              },
              {
                featureType: 'poi.park',
                elementType: 'geometry',
                stylers: [{ color: '#e8f5e8' }]
              }
            ]
          });

          mapInstanceRef.current = map;
          console.log('Map created successfully');

          // Create single marker with custom icon and click handler
          const marker = new window.google.maps.Marker({
            position: results[0].geometry.location,
            map: map,
            title: 'Gärtnerei Fritz',
            icon: {
              path: window.google.maps.SymbolPath.CIRCLE,
              scale: 8,
              fillColor: '#22543d',
              fillOpacity: 1,
              strokeColor: '#f7fafc',
              strokeWeight: 2
            }
          });

          // Add info window
          const infoWindow = new window.google.maps.InfoWindow({
            content: `
              <div style="padding: 8px; font-family: Inter, system-ui, sans-serif;">
                <h3 style="margin: 0 0 4px 0; color: #22543d; font-weight: 600;">Gärtnerei Fritz</h3>
                <p style="margin: 0; color: #4a5568; font-size: 14px;">${address}</p>
              </div>
            `
          });

          // Show info window when marker is clicked
          marker.addListener('click', () => {
            infoWindow.open(map, marker);
          });

          console.log('Map initialization complete');
          // Set loading to false only after successful map creation
          setIsLoading(false);
        } else {
          console.error('Geocode was not successful for the following reason: ' + status);
          console.error('Geocode results:', results);
          setError(`Adresse konnte nicht gefunden werden (${status})`);
          setIsLoading(false);
        }
      });
    };

    loadGoogleMaps();

    return () => {
      // Cleanup if needed
      if (mapInstanceRef.current) {
        mapInstanceRef.current = null;
      }
    };
  }, [address]);

  return (
    <div className={`relative ${className}`}>
      {/* Always render the map container so ref is available */}
      <div 
        ref={mapRef} 
        className="w-full h-full"
        data-testid="google-map"
      />
      
      {/* Loading overlay */}
      {isLoading && (
        <div 
          className="absolute inset-0 flex items-center justify-center bg-muted/80 rounded-lg border backdrop-blur-sm"
          data-testid="google-map-loading"
        >
          <div className="text-center text-muted-foreground">
            <p>Karte wird geladen...</p>
          </div>
        </div>
      )}
      
      {/* Error overlay */}
      {error && (
        <div 
          className="absolute inset-0 flex items-center justify-center bg-muted/80 rounded-lg border backdrop-blur-sm"
          data-testid="google-map-error"
        >
          <div className="text-center text-muted-foreground">
            <p>{error}</p>
            <p className="text-sm mt-1">{address}</p>
          </div>
        </div>
      )}
    </div>
  );
}