
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  ActivityIndicator,
  Button,
  StyleSheet
} from 'react-native';

// Description de la météo
const decrire = (code) => {
  if (code === 0) return 'Ciel dégagé';
  if (code <= 3) return 'Nuageux';
  if (code <= 48) return 'Brouillard';
  if (code <= 67) return 'Pluie';
  if (code <= 77) return 'Neige';
  if (code <= 82) return 'Averses';
  return 'Orage';
};

// Liste des villes
const VILLES = [
  { nom: 'Casablanca', lat: 33.57, lon: -7.59 },
  { nom: 'Rabat', lat: 34.02, lon: -6.84 },
  { nom: 'Marrakech', lat: 31.63, lon: -7.98 },
];

export default function MeteoScreen() {

  const [ville, setVille] = useState(VILLES[0]);
  const [meteo, setMeteo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const chargerMeteo = async () => {

    setLoading(true);
    setError(null);

    try {
      const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${ville.lat}` +
        `&longitude=${ville.lon}` +
        '&current=temperature_2m,wind_speed_10m,weather_code';

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error('Erreur réseau');
      }

      const data = await response.json();

      setMeteo(data.current);

    } catch (e) {
      setError('Météo indisponible');

    } finally {
      setLoading(false);
    }
  };

  // Charger la météo au démarrage et au changement de ville
  useEffect(() => {
    chargerMeteo();
  }, [ville]);

  return (
    <View style={styles.container}>

      <Text style={styles.titre}>Application Météo</Text>

      <View style={styles.boutons}>
        {VILLES.map((v) => (
          <Button
            key={v.nom}
            title={v.nom}
            onPress={() => setVille(v)}
          />
        ))}
      </View>

      {loading && (
        <ActivityIndicator size="large" color="#1F4E79" />
      )}

      {error && (
        <View>
          <Text style={{ color: '#C62828' }}>{error}</Text>
          <Button title="Réessayer" onPress={chargerMeteo} />
        </View>
      )}

      {!loading && !error && meteo && (
        <View style={styles.carte}>

          <Text style={styles.ville}>{ville.nom}</Text>

          <Text style={styles.temp}>
            {meteo.temperature_2m} °C
          </Text>

          <Text style={styles.description}>
            {decrire(meteo.weather_code)}
          </Text>

          <Text>
            Vent : {meteo.wind_speed_10m} km/h
          </Text>

        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    padding: 20,
    marginTop: 30,
  },

  titre: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
  },

  boutons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 25,
  },

  carte: {
    padding: 20,
    borderRadius: 12,
    backgroundColor: '#E8F0FA',
    alignItems: 'center',
  },

  ville: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  temp: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#1F4E79',
  },

  description: {
    fontSize: 18,
    marginBottom: 10,
  },

});
