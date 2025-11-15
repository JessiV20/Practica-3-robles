import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import { LinearGradient } from 'expo-linear-gradient';

export default function DrawerContent(props) {
  const { navigation, state } = props;
  const currentRoute = state?.routeNames[state?.index];

  const handleLogout = () => {
    const rootNav = navigation.getParent();
    if (rootNav) rootNav.replace('Login');
  };

  return (
    <View style={{ flex: 1 }}>
      
   
      <LinearGradient
        colors={['#fec566', '#f23eb8']}
        style={styles.header}
      >
      </LinearGradient>

      <DrawerContentScrollView {...props} contentContainerStyle={styles.menuContainer}>


        <DrawerItem
          label="Inicio"
          focused={currentRoute === 'Simulando'}
          onPress={() => navigation.navigate('Simulando')}
          labelStyle={[
            styles.label,
            currentRoute === 'Simulando' && styles.activeLabel
          ]}
          style={[
            styles.item,
            currentRoute === 'Simulando' && styles.activeItem
          ]}
        />


        <DrawerItem
          label="Profile"
          focused={currentRoute === 'ProfileScreen'}
          onPress={() => navigation.navigate('ProfileScreen')}
          labelStyle={[
            styles.label,
            currentRoute === 'ProfileScreen' && styles.activeLabel
          ]}
          style={[
            styles.item,
            currentRoute === 'ProfileScreen' && styles.activeItem
          ]}
        />


        <DrawerItem
          label="Dysplay"
          focused={currentRoute === 'dysplayScreen'}
          onPress={() => navigation.navigate('dysplayScreen')}
          labelStyle={[
            styles.label,
            currentRoute === 'dysplayScreen' && styles.activeLabel
          ]}
          style={[
            styles.item,
            currentRoute === 'dysplayScreen' && styles.activeItem
          ]}
        />


        <View style={styles.separator} />


        <DrawerItem
          label="Cerrar sesión"
          onPress={handleLogout}
          labelStyle={styles.labelLogout}
          style={styles.item}
        />

      </DrawerContentScrollView>
    </View>
  );
}

const styles = StyleSheet.create({




  menuContainer: {
    paddingTop: 10,
  },

  item: {
    marginHorizontal: 10,
    borderRadius: 12,
    paddingVertical: 2,
  },

  label: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },

  labelLogout: {
    fontSize: 16,
    color: '#b00020',
    fontWeight: '700',
  },

  activeItem: {
    backgroundColor: 'rgba(242, 62, 184, 0.18)', 
  },

  activeLabel: {
    color: '#f23eb8',
    fontWeight: '700',
  },

  separator: {
    marginVertical: 18,
    height: 1,
    backgroundColor: '#ddd',
    marginHorizontal: 20,
  },
});
