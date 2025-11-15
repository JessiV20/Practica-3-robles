import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Card } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import Toast from 'react-native-toast-message';
import { ShoppingCart, Heart, CheckCircle2 } from 'lucide-react-native';

const COLORS = {
  BACKGROUND_GRADIENT: ['#fec566', '#f23eb8'],
  CARD: '#ffffff',
  TEXT_MAIN: '#333',
  TEXT_SUBTLE: '#777',
  ACCENT: '#f23eb8',
  BORDER: '#ddd',
  GREEN: '#10B981',
  WHITE: '#fff',
  RED: '#e74c3c',
};

export default function DisplayScreen() {
  const handleAddToCart = () => {
    Toast.show({
      type: 'success',
      text1: 'Producto agregado',
      text2: 'Se añadió al carrito correctamente',
    });
  };

  return (
    <LinearGradient colors={COLORS.BACKGROUND_GRADIENT} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* Badge de disponibilidad */}
        <View style={styles.badgeContainer}>
          <CheckCircle2 color={COLORS.GREEN} size={18} />
          <Text style={styles.badgeText}>Disponible</Text>
        </View>

        {/* CARD PRINCIPAL */}
        <Card style={styles.card}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&q=80&w=764',
            }}
            style={styles.image}
          />

          <View style={styles.cardContent}>
            <Text style={styles.category}>Ropa de Moda</Text>

            <Text style={styles.title}>Blusa de Algodón</Text>

            <Text style={styles.description}>
              Blusa de algodón con delicado bordado floral y cuello tipo notch,
              en tonos blanco y negro. Ideal para uso casual o formal.
            </Text>

            <TouchableOpacity style={styles.buttonWrapper} onPress={handleAddToCart}>
              <LinearGradient
                colors={['#f23eb8', '#fec566']}
                style={styles.addButton}
              >
                <ShoppingCart color="#fff" size={18} />
                <Text style={styles.addButtonText}>Añadir al carrito</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity style={styles.wishlistButton}>
              <Heart color={COLORS.ACCENT} size={18} />
              <Text style={styles.wishlistText}>Favoritos</Text>
            </TouchableOpacity>
          </View>
        </Card>

        {/* TABLA DE INVENTARIO */}
        <Card style={styles.tableCard}>
          <Text style={styles.tableTitle}>Inventario reciente</Text>

          <View style={styles.tableHeader}>
            <Text style={styles.headerCell}>Producto</Text>
            <Text style={styles.headerCell}>Talla</Text>
            <Text style={styles.headerCell}>Stock</Text>
            <Text style={styles.headerCell}>ST</Text>
          </View>

          {/* FILA 1 */}
          <View style={styles.tableRow}>
            <Text style={styles.cell}>Vestido</Text>
            <Text style={styles.cell}>Mediana</Text>
            <Text style={styles.cell}>0</Text>

            <View style={styles.statusCell}>
              <View style={styles.badgeSoldOut}>
                <CheckCircle2 color="#fff" size={14} />
                <Text style={styles.badgeTextSoldOut}>Agotado</Text>
              </View>
              <ShoppingCart color={COLORS.ACCENT} size={18} />
            </View>
          </View>

          {/* FILA 2 */}
          <View style={styles.tableRow}>
            <Text style={styles.cell}>Aretes</Text>
            <Text style={styles.cell}>Grande</Text>
            <Text style={styles.cell}>12</Text>

            <View style={styles.statusCell}>
              <View style={styles.badgeAvailable}>
                <CheckCircle2 color="#fff" size={14} />
                <Text style={styles.badgeTextAvailable}>En stock</Text>
              </View>
              <ShoppingCart color={COLORS.ACCENT} size={18} />
            </View>
          </View>

          <View style={styles.tableFooter}>
            <Text style={styles.footerText}>Mostrando inventario reciente</Text>
          </View>
        </Card>

        <Toast />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    padding: 20,
    alignItems: 'center',
  },

  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16,185,129,0.10)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 15,
  },
  badgeText: {
    color: COLORS.GREEN,
    marginLeft: 6,
    fontWeight: '600',
    fontSize: 14,
  },

  card: {
    backgroundColor: COLORS.CARD,
    borderRadius: 20,
    marginBottom: 20,
    overflow: 'hidden',
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 5,
  },
  image: {
    width: '100%',
    height: 240,
  },
  cardContent: {
    padding: 16,
  },
  category: {
    color: COLORS.TEXT_SUBTLE,
    fontSize: 14,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.TEXT_MAIN,
    marginVertical: 4,
  },
  description: {
    color: COLORS.TEXT_SUBTLE,
    fontSize: 14,
    marginBottom: 12,
  },

  buttonWrapper: {
    borderRadius: 10,
    overflow: 'hidden',
  },
  addButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 10,
  },
  addButtonText: {
    color: '#fff',
    marginLeft: 6,
    fontWeight: '700',
  },

  wishlistButton: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: COLORS.ACCENT,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    borderRadius: 10,
    marginTop: 8,
  },
  wishlistText: {
    marginLeft: 6,
    color: COLORS.ACCENT,
    fontWeight: '600',
  },

  tableCard: {
    backgroundColor: COLORS.CARD,
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 10,
    marginBottom: 20,
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 5,
  },
  tableTitle: {
    color: COLORS.ACCENT,
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
  },
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderBottomWidth: 1,
    borderColor: COLORS.BORDER,
    paddingVertical: 8,
  },
  headerCell: {
    fontWeight: 'bold',
    color: COLORS.TEXT_MAIN,
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: COLORS.BORDER,
  },
  cell: {
    color: COLORS.TEXT_SUBTLE,
    textAlign: 'center',
  },
  tableFooter: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  footerText: {
    color: COLORS.TEXT_SUBTLE,
    fontSize: 12,
  },

  statusCell: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: 80,
  },
  badgeSoldOut: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.RED,
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  badgeAvailable: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.GREEN,
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  badgeTextSoldOut: {
    color: '#fff',
    marginLeft: 4,
    fontSize: 10,
    fontWeight: '600',
  },
  badgeTextAvailable: {
    color: '#fff',
    marginLeft: 4,
    fontSize: 10,
    fontWeight: '600',
  },
});
