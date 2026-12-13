import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import UsersScreen from './components/UsersScreen';
import MeteoScreen from './components/MeteoScreen';
import TachesScreen from './components/TachesScreen';

export default function App() {
  const [onglet, setOnglet] = useState('users');

  return (
    <View style={styles.container}>
      <View style={styles.barre}>
        <Pressable onPress={() => setOnglet('users')}>
          <Text style={[styles.onglet, onglet === 'users' && styles.actif]}>Annuaire</Text>
        </Pressable>
        <Pressable onPress={() => setOnglet('meteo')}>
          <Text style={[styles.onglet, onglet === 'meteo' && styles.actif]}>Météo</Text>
        </Pressable>
        <Pressable onPress={() => setOnglet('taches')}>
          <Text style={[styles.onglet, onglet === 'taches' && styles.actif]}>Tâches</Text>
        </Pressable>
      </View>

      {onglet === 'users' && <UsersScreen />}
      {onglet === 'meteo' && <MeteoScreen />}
      {onglet === 'taches' && <TachesScreen />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, paddingHorizontal: 16 },
  barre: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 16 },
  onglet: { fontSize: 16, color: '#888888', padding: 8 },
  actif: { color: '#1F4E79', fontWeight: 'bold' },
});