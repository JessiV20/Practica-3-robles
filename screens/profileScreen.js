import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Pressable,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import {
  Box,
  Progress,
  ProgressFilledTrack,
  HStack,
  VStack
} from '@gluestack-ui/themed';

const COLORS = {
  BACKGROUND_GRADIENT: ['#fec566', '#f23eb8'],
  CARD: 'rgba(255,255,255,0.90)',
  TEXT_MAIN: '#222',
  TEXT_SUBTLE: '#555',
  ACCENT: '#f23eb8',
  BORDER: '#ddd',
  GREEN: '#10B981',
  WHITE: '#fff',
};

export default function ProfileScreen() {
  const navigation = useNavigation();
  const [selectedInterest, setSelectedInterest] = useState(null);

  const userData = {
    name: 'Jessi Villa',
    title: 'Ingeniería en TIC',
    profilePic:
      'https://i.pinimg.com/736x/94/65/3e/94653e4d5fd2269ec19d82e12ec6ddd6.jpg',
    progress: 72,
    interests: ['Desarrollo', 'IA', 'Ciberseguridad', 'Diseño UI', 'Bases de Datos'],
    metrics: [
      { id: 1, value: 44, label: 'Siguiendo' },
      { id: 2, value: 4, label: 'Seguidores' },
      { id: 3, value: 0, label: 'Likes' },
    ],
  };

  const galleryImages = [
    'https://i.pinimg.com/1200x/39/ec/c4/39ecc4d5de5dcbf12289ebaff0886428.jpg',
    'https://i.pinimg.com/originals/cc/0f/0d/cc0f0d5ed06acfcf84639b45b5d3a595.gif',
    'https://i.pinimg.com/originals/3d/fc/73/3dfc73fe131efc519739eba1388ee459.gif',
  ];

  const handleSignOut = () => {
    navigation.navigate('Login');
  };

  return (
    <LinearGradient colors={COLORS.BACKGROUND_GRADIENT} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent}>

          <View style={styles.profileCard}>
            <View style={styles.avatarWrapper}>
              <Image source={{ uri: userData.profilePic }} style={styles.avatar} />
              <View style={styles.statusBadge} />
            </View>
            <Text style={styles.name}>{userData.name}</Text>
            <Text style={styles.title}>{userData.title}</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Estadísticas</Text>
            <View style={styles.metricsContainer}>
              {userData.metrics.map((metric, index) => (
                <React.Fragment key={metric.id}>
                  <View style={styles.metricItem}>
                    <Text style={styles.metricValue}>{metric.value}</Text>
                    <Text style={styles.metricLabel}>{metric.label}</Text>
                  </View>
                  {index < userData.metrics.length - 1 && (
                    <View style={styles.verticalSeparator} />
                  )}
                </React.Fragment>
              ))}
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Progreso del perfil</Text>
            <Box w="90%" alignSelf="center" mt={4}>
              <Progress value={userData.progress} size="md" bgColor="#eee">
                <ProgressFilledTrack bgColor={COLORS.ACCENT} />
              </Progress>
              <Text style={styles.progressText}>
                {userData.progress}% completado
              </Text>
            </Box>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Intereses</Text>
            <View style={styles.interestsContainer}>
              {userData.interests.map((interest, idx) => {
                const selected = selectedInterest === interest;
                return (
                  <Pressable
                    key={idx}
                    onPress={() =>
                      setSelectedInterest(selected ? null : interest)
                    }
                    style={[
                      styles.interestChip,
                      selected && styles.interestChipSelected,
                    ]}
                  >
                    <MaterialIcons
                      name={selected ? 'check' : 'star-border'}
                      size={18}
                      color={selected ? COLORS.WHITE : COLORS.ACCENT}
                    />
                    <Text
                      style={[
                        styles.interestText,
                        selected && { color: COLORS.WHITE },
                      ]}
                    >
                      {interest}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Sobre mí</Text>
            <View style={styles.infoRow}>
              <MaterialIcons name="info" size={22} color={COLORS.ACCENT} />
              <Text style={styles.bioText}>
                Apasionado por el desarrollo móvil, React Native y la tecnología.
                Siempre aprendiendo nuevas herramientas para crear soluciones
                modernas e intuitivas.
              </Text>
            </View>
          </View>

          {/* ------------ GALERÍA ------------ */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Galería</Text>

            <HStack space="md" style={{ width: '100%' }}>
              <Box flex={1}>
                <Image
                  source={{ uri: galleryImages[0] }}
                  style={styles.galleryImage}
                  resizeMode="cover"
                />
              </Box>

              <VStack flex={1} space="sm">
                <Image
                  source={{ uri: galleryImages[1] }}
                  style={styles.galleryNestedImage}
                  resizeMode="cover"
                />
                <Image
                  source={{ uri: galleryImages[2] }}
                  style={styles.galleryNestedImage}
                  resizeMode="cover"
                />
              </VStack>
            </HStack>
          </View>

          <TouchableOpacity onPress={handleSignOut} style={styles.submitButton}>
            <LinearGradient
              colors={['#f23eb8', '#fec566']}
              style={styles.buttonGradient}
            >
              <Text style={styles.submitButtonText}>Cerrar sesión</Text>
            </LinearGradient>
          </TouchableOpacity>

        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  scrollContent: { padding: 20, alignItems: 'center' },

  profileCard: {
    alignItems: 'center',
    backgroundColor: COLORS.CARD,
    borderRadius: 25,
    padding: 25,
    marginBottom: 20,
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },

  avatarWrapper: { position: 'relative' },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: COLORS.ACCENT,
  },

  statusBadge: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    width: 18,
    height: 18,
    backgroundColor: COLORS.GREEN,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: COLORS.CARD,
  },

  name: { color: '#111', fontSize: 20, fontWeight: 'bold', marginTop: 10 },
  title: { color: COLORS.TEXT_SUBTLE, fontSize: 14 },

  card: {
    backgroundColor: COLORS.CARD,
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    elevation: 3,
  },

  cardTitle: {
    color: COLORS.ACCENT,
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 10,
  },

  metricsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },

  metricItem: { alignItems: 'center' },
  metricValue: { color: '#111', fontSize: 18, fontWeight: 'bold' },
  metricLabel: { color: COLORS.TEXT_SUBTLE, fontSize: 14 },

  verticalSeparator: {
    width: 1,
    height: 30,
    backgroundColor: COLORS.BORDER,
  },

  progressText: {
    color: '#222',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },

  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  interestChip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.ACCENT,
    borderRadius: 25,
    paddingVertical: 8,
    paddingHorizontal: 14,
    margin: 4,
    backgroundColor: '#fff',
  },

  interestChipSelected: {
    backgroundColor: COLORS.ACCENT,
  },

  interestText: {
    color: COLORS.TEXT_MAIN,
    marginLeft: 6,
    fontSize: 14,
  },

  infoRow: { flexDirection: 'row', alignItems: 'flex-start' },

  bioText: {
    color: COLORS.TEXT_MAIN,
    fontSize: 14,
    lineHeight: 20,
    marginLeft: 8,
    flex: 1,
  },

  /* ---------------- GALERÍA ---------------- */
  galleryImage: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 15,
  },

  galleryNestedImage: {
    width: '100%',
    aspectRatio: 1.8,
    borderRadius: 15,
  },

  submitButton: {
    borderRadius: 20,
    overflow: 'hidden',
    marginTop: 10,
    width: '100%',
  },

  buttonGradient: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    borderRadius: 20,
  },

  submitButtonText: {
    color: COLORS.WHITE,
    fontSize: 17,
    fontWeight: 'bold',
  },
});
