import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  Alert,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Titulo from '../components/Titulo';

const LoginScreen = ({ navigation }) => {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSignIn = () => {
    if (usuario.trim() === '' || password.trim() === '') {
      Alert.alert('Error', 'Debes ingresar usuario y contraseña');
      return;
    }
    Alert.alert('Autenticado', '¡El usuario ha sido autenticado!');
    navigation.replace('Main');
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#fec566', '#f23eb8']}
        style={styles.topGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.inner}
      >
        <View style={styles.header}>
          <Titulo nombre="Jessi Villa" />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Usuario</Text>
          <TextInput
            style={styles.input}
            placeholder="Escribe tu usuario"
            placeholderTextColor="#999"
            value={usuario}
            onChangeText={setUsuario}
          />

          <Text style={styles.label}>Contraseña</Text>
          <View style={styles.passwordContainer}>
            <TextInput
              style={[styles.input, { flex: 1, marginBottom: 0 }]}
              placeholder="Escribe tu contraseña"
              placeholderTextColor="#999"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeButton}
            >
              <Text style={{ color: '#555', fontSize: 16 }}>
                {showPassword ? '🙈' : '👁️'}
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.button} onPress={handleSignIn}>
            <LinearGradient
              colors={['#f23eb8', '#fec566']}
              style={styles.buttonGradient}
            >
              <Text style={styles.buttonText}>Iniciar sesión</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => Alert.alert('Recuperar contraseña')}>
            <Text style={styles.linkText}>¿Olvidaste tu contraseña?</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },

  topGradient: {
    width: '100%',
    height: 230,
    borderBottomLeftRadius: 120,
    borderBottomRightRadius: 120,
    position: 'absolute',
    top: 0,
  },

  inner: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 25,
  },

  header: {
    alignItems: 'center',
    marginBottom: 50,
    marginTop: 20,
  },

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 30,
    padding: 25,

    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 3,
  },

  label: {
    fontSize: 15,
    color: '#444',
    marginBottom: 6,
    fontWeight: '600',
  },

  input: {
    backgroundColor: '#fff',
    borderRadius: 25,
    height: 50,
    paddingHorizontal: 18,
    marginBottom: 18,
    fontSize: 15,
    color: '#333',

    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 2,
  },

  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },

  eyeButton: {
    paddingHorizontal: 10,
  },

  button: {
    borderRadius: 25,
    overflow: 'hidden',
    marginTop: 10,
  },

  buttonGradient: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    borderRadius: 25,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },

  linkText: {
    marginTop: 15,
    color: '#aaa',
    textAlign: 'center',
    fontWeight: '500',
  },
});

export default LoginScreen;
