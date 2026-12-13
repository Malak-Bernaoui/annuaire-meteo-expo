import React, { useEffect, useState } from 'react'; 
import { 
  View, Text, FlatList, ActivityIndicator, Button, Pressable, StyleSheet, 
} from 'react-native'; 
import axios from 'axios'; 
  
const URL = 'https://jsonplaceholder.typicode.com/users'; 
  
export default function UsersScreen() { 
  const [users, setUsers] = useState([]); 
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null); 
  const [message, setMessage] = useState(''); 
  
  // ---- GET : lire ---- 
  const chargerUsers = async () => { 
    setLoading(true); 
    setError(null); 
    try { 
      const res = await axios.get(URL); 
      setUsers(res.data); 
    } catch (e) { 
      setError('Impossible de charger les utilisateurs'); 
    } finally { 
      setLoading(false); 
    } 
  }; 
  
  useEffect(() => { 
    chargerUsers(); 
  }, []); 
  
  // ---- POST : créer ---- 
  const ajouter = async () => { 
    try { 
      const nouveau = { name: 'Nouvel étudiant', email: 'etudiant@ehtp.ac.ma' }; 
      const res = await axios.post(URL, nouveau); 
      // le serveur renvoie toujours id = 11 : on fabrique un id unique pour la liste 
      setUsers([...users, { ...res.data, id: Date.now() }]); 
      setMessage('Utilisateur ajouté'); 
    } catch (e) { 
      setMessage("Ajout impossible"); 
    } 
  }; 
  
  // ---- PUT : modifier ---- 
  const modifier = async (user) => { 
    try { 
      const modif = { ...user, name: user.name + ' (modifié)' }; 
      const res = await axios.put(`${URL}/${user.id}`, modif); 
      setUsers(users.map((u) => (u.id === user.id ? res.data : u))); 
      setMessage('Utilisateur modifié'); 
    } catch (e) { 
      setMessage('Modification impossible'); 
    } 
  }; 
  
  // ---- DELETE : supprimer ---- 
  const supprimer = async (id) => { 
    try { 
      await axios.delete(`${URL}/${id}`); 
      setUsers(users.filter((u) => u.id !== id)); 
      setMessage('Utilisateur supprimé'); 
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
        <Button title="Réessayer" onPress={chargerUsers} /> 
      </View> 
    ); 
  } 
  
  return ( 
    <View style={{ flex: 1 }}> 
      <Button title="Ajouter un utilisateur" onPress={ajouter} /> 
      {message !== '' && <Text style={styles.message}>{message}</Text>} 
      <FlatList 
        data={users} 
        keyExtractor={(item) => String(item.id)} 
        renderItem={({ item }) => ( 
          <View style={styles.ligne}> 
            <Text style={styles.nom}>{item.name}</Text> 
            <Text style={styles.email}>{item.email}</Text> 
            <View style={styles.actions}> 
              <Pressable onPress={() => modifier(item)}> 
                <Text style={styles.lien}>Modifier</Text> 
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
  nom: { fontSize: 16, fontWeight: 'bold' }, 
  email: { color: '#666666' }, 
  actions: { flexDirection: 'row', gap: 20, marginTop: 8 }, 
  lien: { color: '#1F4E79', fontWeight: 'bold' }, 
  erreur: { color: '#C62828', marginBottom: 8 }, 
  message: { marginVertical: 8, color: '#2E7D32' }, 
}); 