import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, ActivityIndicator, Button, Pressable, StyleSheet,
} from 'react-native';
import axios from 'axios';

const URL = 'https://jsonplaceholder.typicode.com/todos';

export default function TachesScreen() {
  const [taches, setTaches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState('');

  // ---- GET : lire ----
  const chargerTaches = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`${URL}?_limit=15`);
      setTaches(res.data);
    } catch (e) {
      setError('Impossible de charger les tâches');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    chargerTaches();
  }, []);

  // ---- POST : créer ----
  const ajouter = async () => {
    try {
      const nouvelle = { title: 'Nouvelle tâche', completed: false, userId: 1 };
      const res = await axios.post(URL, nouvelle);
      // le serveur renvoie toujours id = 201 : on fabrique un id unique
      setTaches([...taches, { ...res.data, id: Date.now() }]);
      setMessage('Tâche ajoutée');
    } catch (e) {
      setMessage('Ajout impossible');
    }
  };

  // ---- PUT : inverser completed ----
  const changerEtat = async (tache) => {
    try {
      const modif = { ...tache, completed: !tache.completed };
      const res = await axios.put(`${URL}/${tache.id}`, modif);
      setTaches(taches.map((t) => (t.id === tache.id ? res.data : t)));
      setMessage('Tâche modifiée');
    } catch (e) {
      setMessage('Modification impossible');
    }
  };

  // ---- DELETE : supprimer ----
  const supprimer = async (id) => {
    try {
      await axios.delete(`${URL}/${id}`);
      setTaches(taches.filter((t) => t.id !== id));
      setMessage('Tâche supprimée');
    } catch (e) {
      setMessage('Suppression impossible');
    }
  };

  if (loading) {
    return <ActivityIndicator size="large" color="#1F4E79" />;
  }

  if (error) {
    return (
      <View>
        <Text style={styles.erreur}>{error}</Text>
        <Button title="Réessayer" onPress={chargerTaches} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <Button title="Ajouter une tâche" onPress={ajouter} />
      {message !== '' && <Text style={styles.message}>{message}</Text>}
      <FlatList
        data={taches}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.ligne}>
            <Text style={styles.titre}>{item.title}</Text>
            <Text style={item.completed ? styles.fini : styles.afaire}>
              {item.completed ? 'Terminée' : 'À faire'}
            </Text>
            <View style={styles.actions}>
              <Pressable onPress={() => changerEtat(item)}>
                <Text style={styles.lien}>Changer l'état</Text>
              </Pressable>
              <Pressable onPress={() => supprimer(item.id)}>
                <Text style={[styles.lien, { color: '#C62828' }]}>Supprimer</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ligne: {
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#dddddd',
    borderRadius: 8,
  },
  titre: { fontSize: 15, fontWeight: 'bold' },
  fini: { color: '#2E7D32', marginTop: 4 },
  afaire: { color: '#EF6C00', marginTop: 4 },
  actions: { flexDirection: 'row', gap: 20, marginTop: 8 },
  lien: { color: '#1F4E79', fontWeight: 'bold' },
  erreur: { color: '#C62828', marginBottom: 8 },
  message: { marginVertical: 8, color: '#2E7D32' },
});