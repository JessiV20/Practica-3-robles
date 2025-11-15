import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Switch,
  ScrollView,
  TouchableOpacity,
  Pressable,
  StyleSheet,
  Linking,
  Platform,
} from 'react-native';
import Slider from '@react-native-community/slider';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';

const COLORS = {
  TOP_GRADIENT: ['#fec566', '#f23eb8'],
  BUTTON_GRADIENT: ['#f23eb8', '#fec566'],
  CARD: '#ffffff',
  TEXT_MAIN: '#333',
  TEXT_SUBTLE: '#999',
  ACCENT: '#f23eb8',
};

const Checkbox = ({ label, checked, onPress }) => (
  <Pressable style={styles.checkboxContainer} onPress={onPress}>
    <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
      {checked && <MaterialIcons name="check" size={16} color="#fff" />}
    </View>
    <Text style={styles.checkboxLabel}>{label}</Text>
  </Pressable>
);

const RadioButton = ({ label, selected, onPress }) => (
  <Pressable style={styles.radioContainer} onPress={onPress}>
    <View style={[styles.radioOuter, selected && styles.radioOuterSelected]}>
      {selected && <View style={styles.radioInner} />}
    </View>
    <Text style={styles.radioLabel}>{label}</Text>
  </Pressable>
);

const RadioGroup = ({ options, selectedValue, onSelect }) => (
  <View style={styles.radioGroup}>
    {options.map((option) => (
      <RadioButton
        key={option.value}
        label={option.label}
        selected={selectedValue === option.value}
        onPress={() => onSelect(option.value)}
      />
    ))}
  </View>
);

const LinkButton = ({ url, label }) => {
  const [pressed, setPressed] = useState(false);
  return (
    <Pressable
      onPress={() => Linking.openURL(url)}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={styles.linkButtonContainer}
    >
      <Ionicons
        name="link-outline"
        size={18}
        color={pressed ? COLORS.TEXT_MAIN : COLORS.ACCENT}
      />
      <Text
        style={[
          styles.linkText,
          pressed && { color: COLORS.TEXT_MAIN, fontWeight: '600' },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
};

const CompraProducto = () => {
  const [formData, setFormData] = useState({
    producto: '',
    monto: '',
    cantidad: 1,
    fecha: '',
    notificaciones: false,
    guardarHistorial: true,
    categoria: 'A',
    metodoPago: 'tarjeta',
    opciones: { giftWrap: false, envioRapido: false, promocion: false },
    comentarios: '',
  });

  const toggleOpcion = (opcion) => {
    setFormData({
      ...formData,
      opciones: { ...formData.opciones, [opcion]: !formData.opciones[opcion] },
    });
  };

  const handleCompra = () => {
    alert('¡Compra registrada!');
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={COLORS.TOP_GRADIENT}
        style={styles.topGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>🛒 Compra de Producto</Text>


        <View style={styles.card}>
          <Text style={styles.cardTitle}>Producto</Text>
          <View style={styles.inputContainer}>
            <MaterialIcons name="shopping-cart" size={22} color={COLORS.ACCENT} />
            <TextInput
              style={styles.input}
              placeholder="Nombre del producto"
              placeholderTextColor={COLORS.TEXT_SUBTLE}
              value={formData.producto}
              onChangeText={(text) => setFormData({ ...formData, producto: text })}
            />
          </View>
        </View>


        <View style={styles.card}>
          <Text style={styles.cardTitle}>Monto por unidad</Text>
          <View style={styles.inputContainer}>
            <MaterialIcons name="attach-money" size={22} color={COLORS.ACCENT} />
            <TextInput
              style={styles.input}
              placeholder="Monto"
              placeholderTextColor={COLORS.TEXT_SUBTLE}
              keyboardType="numeric"
              value={formData.monto}
              onChangeText={(text) => setFormData({ ...formData, monto: text })}
            />
          </View>
        </View>


        <View style={styles.card}>
          <Text style={styles.cardTitle}>Cantidad: {formData.cantidad}</Text>
          <Slider
            minimumValue={1}
            maximumValue={100}
            step={1}
            value={formData.cantidad}
            minimumTrackTintColor={COLORS.ACCENT}
            maximumTrackTintColor="#ddd"
            thumbTintColor={COLORS.ACCENT}
            onValueChange={(val) => setFormData({ ...formData, cantidad: val })}
          />
        </View>


        <View style={styles.card}>
          <Text style={styles.cardTitle}>Fecha de compra</Text>
          <View style={styles.inputContainer}>
            <MaterialIcons name="date-range" size={22} color={COLORS.ACCENT} />
            <TextInput
              style={styles.input}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={COLORS.TEXT_SUBTLE}
              value={formData.fecha}
              onChangeText={(text) => setFormData({ ...formData, fecha: text })}
            />
          </View>
        </View>


        <View style={styles.card}>
          <Text style={styles.cardTitle}>Categoría</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={formData.categoria}
              dropdownIconColor={COLORS.ACCENT}
              style={{ color: COLORS.TEXT_MAIN }}
              onValueChange={(val) => setFormData({ ...formData, categoria: val })}
            >
              <Picker.Item label="Categoría A" value="A" />
              <Picker.Item label="Categoría B" value="B" />
              <Picker.Item label="Categoría C" value="C" />
            </Picker>
          </View>
        </View>


        <View style={styles.card}>
          <Text style={styles.cardTitle}>Método de pago</Text>
          <RadioGroup
            options={[
              { label: 'Tarjeta', value: 'tarjeta' },
              { label: 'Efectivo', value: 'efectivo' },
              { label: 'Transferencia', value: 'transferencia' },
            ]}
            selectedValue={formData.metodoPago}
            onSelect={(val) => setFormData({ ...formData, metodoPago: val })}
          />
        </View>


        <View style={styles.card}>
          <Text style={styles.cardTitle}>Preferencias</Text>

          <View style={styles.switchContainer}>
            <Text style={styles.textLabel}>Recibir notificaciones</Text>
            <Switch
              value={formData.notificaciones}
              onValueChange={(val) => setFormData({ ...formData, notificaciones: val })}
              trackColor={{ false: '#ccc', true: COLORS.ACCENT }}
              thumbColor="#fff"
            />
          </View>

          <View style={styles.switchContainer}>
            <Text style={styles.textLabel}>Guardar historial</Text>
            <Switch
              value={formData.guardarHistorial}
              onValueChange={(val) => setFormData({ ...formData, guardarHistorial: val })}
              trackColor={{ false: '#ccc', true: COLORS.ACCENT }}
              thumbColor="#fff"
            />
          </View>
        </View>


        <View style={styles.card}>
          <Text style={styles.cardTitle}>Opciones adicionales</Text>
          {Object.keys(formData.opciones).map((opcion) => (
            <Checkbox
              key={opcion}
              label={opcion.charAt(0).toUpperCase() + opcion.slice(1)}
              checked={formData.opciones[opcion]}
              onPress={() => toggleOpcion(opcion)}
            />
          ))}
        </View>


        <View style={styles.card}>
          <Text style={styles.cardTitle}>Comentarios</Text>
          <TextInput
            style={styles.textArea}
            placeholder="Escribe tus comentarios..."
            placeholderTextColor={COLORS.TEXT_SUBTLE}
            multiline
            numberOfLines={4}
            value={formData.comentarios}
            onChangeText={(text) => setFormData({ ...formData, comentarios: text })}
          />
        </View>


        <View style={styles.card}>
          <Text style={styles.cardTitle}>Documentación</Text>
          <LinkButton url="https://www.youtube.com/watch?v=BX7z7AvTCNw&list=RDBX7z7AvTCNw&start_radio=1" label="Ver documentación" />
        </View>

        <TouchableOpacity onPress={handleCompra} style={styles.submitButton}>
          <LinearGradient
            colors={COLORS.BUTTON_GRADIENT}
            style={styles.buttonGradient}
          >
            <Text style={styles.submitButtonText}>Confirmar compra</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },

topGradient: {
  width: '100%',
  height: 200,
  borderBottomLeftRadius: 120,
  borderBottomRightRadius: 120,
  position: 'absolute',
  top: 0,
  zIndex: -1,   
},

  scrollContent: { padding: 20, paddingTop: 300 },


  title: {
    color: '#333',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  card: {
    backgroundColor: COLORS.CARD,
    borderRadius: 25,
    padding: 20,

    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 3,

    marginBottom: 20,
  },

  cardTitle: {
    color: COLORS.ACCENT,
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 12,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 10,

    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 2,
  },

  input: {
    flex: 1,
    height: 45,
    color: COLORS.TEXT_MAIN,
    paddingHorizontal: 10,
  },

  pickerContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 10,
    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 2,
  },

  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 6,
  },

  textLabel: { color: COLORS.TEXT_MAIN },

  checkboxContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: 6 },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: COLORS.ACCENT,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkboxChecked: { backgroundColor: COLORS.ACCENT },
  checkboxLabel: { color: COLORS.TEXT_MAIN, fontSize: 15 },

  radioGroup: { flexDirection: 'column' },
  radioContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: 5 },

  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.ACCENT,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  radioOuterSelected: { borderColor: COLORS.ACCENT },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.ACCENT },
  radioLabel: { color: COLORS.TEXT_MAIN, fontSize: 15 },

  textArea: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 12,

    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 2,

    color: COLORS.TEXT_MAIN,
    textAlignVertical: 'top',
  },

  linkButtonContainer: { flexDirection: 'row', alignItems: 'center' },
  linkText: {
    color: COLORS.ACCENT,
    marginLeft: 5,
    fontSize: 15,
    textDecorationLine: 'underline',
  },

  submitButton: { borderRadius: 25, overflow: 'hidden', marginBottom: 40 },
  buttonGradient: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    borderRadius: 25,
  },
  submitButtonText: { color: '#fff', fontSize: 17, fontWeight: 'bold' },
});

export default CompraProducto;
