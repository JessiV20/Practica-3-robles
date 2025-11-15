import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

const Titulo = ({ nombre }) => {
  return (
    <View style={styles.header}>
      <Ionicons name="information-circle-outline" size={40} color="#fff" style={styles.icon} />
      <Text style={styles.nombre}>{nombre}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: 'transparent',
    width: '100%',
    paddingVertical: 40,
    paddingHorizontal: 20,
    marginTop: 0,
    alignItems: 'center',         // ⬅️ ahora centrado
    justifyContent: 'center',
  },
  icon: {
    marginBottom: 10,             // separa icono del texto
  },
  nombre: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',          // ⬅️ texto centrado
  },
});

export default Titulo;
