import { useEffect, useState } from 'react';
import getCurrentAddress from '../../functions/getCurrentAddress';

interface Coordinates {
  latitude: number;
  longitude: number;
  accuracy: number;
}

interface GeolocationState {
  coords: Coordinates | null;
  error: string | null;
  loading: boolean;
  city: string;
}

export function useGeolocation(): GeolocationState {
  const [coords, setCoords] = useState<Coordinates | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState('');

  const getGeoCoords = async () => {
    try {
      const { ville, location } = await getCurrentAddress();

      setCoords(location);
      setCity(ville);
      setLoading(false);
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la récupération de la position');
      setLoading(false);
    }
  };

  useEffect(() => {
    getGeoCoords();
  }, []);

  return { coords, error, loading, city };
}
