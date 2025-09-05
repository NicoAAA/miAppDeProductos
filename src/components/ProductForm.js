import React from 'react';
import { View, Text, TextInput, Button,StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { styles } from '../styles/formStyles';

// Este es un "componente tonto" (dumb component).
// No tiene lógica de negocio, solo recibe props y renderiza la UI.
const ProductForm = ({
  productData,
  setProductData,
  categories,
  selectedCategory,
  setSelectedCategory,
  handleAutofill,
  handleSubmit,
  onTakePhoto,      // <--- Nueva prop
  onChoosePhoto,    // <--- Nueva prop
  isRecognizing,    // <--- Nueva prop para mostrar estado de carga
}) => {
  const { name, description, price, stock, unitOfMeasure, state } = productData;

  const handleInputChange = (field, value) => {
    setProductData(prevData => ({ ...prevData, [field]: value }));
  };

  return (
    <View>
      <Text style={styles.title}>Registrar Nuevo Producto</Text>

      {/* SECCIÓN NUEVA: BOTONES DE IA */}
      <View style={localStyles.aiButtonContainer}>
        <View style={{ flex: 1, marginRight: 5 }}>
            <Button title="📸 Tomar Foto" onPress={onTakePhoto} disabled={isRecognizing} />
        </View>
        <View style={{ flex: 1, marginLeft: 5 }}>
            <Button title="🖼️ Elegir Foto" onPress={onChoosePhoto} disabled={isRecognizing} />
        </View>
      </View>
      {isRecognizing && <Text style={localStyles.loadingText}>Reconociendo imagen...</Text>}

      {/* FIN DE LA SECCIÓN NUEVA */}

      <View style={styles.buttonContainer}>
        <Button title="Simular Autollenado" onPress={handleAutofill} color="#6200ee" />
      </View>

      <Text style={styles.label}>Nombre del Producto</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={(text) => handleInputChange('name', text)}
        placeholder="Ej: Tomates Cherry"
      />

      <Text style={styles.label}>Descripción</Text>
      <TextInput
        style={styles.input}
        value={description}
        onChangeText={(text) => handleInputChange('description', text)}
        placeholder="Descripción detallada del producto"
        multiline
      />

      <Text style={styles.label}>Precio</Text>
      <TextInput
        style={styles.input}
        value={price}
        onChangeText={(text) => handleInputChange('price', text)}
        placeholder="Ej: 2.50"
        keyboardType="numeric"
      />

      <Text style={styles.label}>Stock Disponible</Text>
      <TextInput
        style={styles.input}
        value={stock}
        onChangeText={(text) => handleInputChange('stock', text)}
        placeholder="Ej: 50"
        keyboardType="numeric"
      />

      <Text style={styles.label}>Unidad de Medida</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={unitOfMeasure}
          onValueChange={(value) => handleInputChange('unitOfMeasure', value)}
          style={styles.picker}
        >
          <Picker.Item label="Unidad" value="unidad" />
          <Picker.Item label="Kilogramos (kg)" value="kg" />
          <Picker.Item label="Gramos (g)" value="g" />
          <Picker.Item label="Litros (l)" value="l" />
          <Picker.Item label="Mililitros (ml)" value="ml" />
          <Picker.Item label="Libra (li)" value="li" />
        </Picker>
      </View>
      
      <Text style={styles.label}>Categoría</Text>
       <View style={styles.pickerContainer}>
        <Picker
          selectedValue={selectedCategory}
          onValueChange={(value) => setSelectedCategory(value)}
          enabled={categories.length > 0}
        >
          {categories.length > 0 ? (
            categories.map(cat => <Picker.Item key={cat.id} label={cat.name} value={cat.id} />)
          ) : (
            <Picker.Item label="Cargando categorías..." value={null} />
          )}
        </Picker>
      </View>

      <Text style={styles.label}>Estado del Producto</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={state}
          onValueChange={(value) => handleInputChange('state', value)}
          style={styles.picker}
        >
          <Picker.Item label="Disponible" value="disponible" />
          <Picker.Item label="Agotado" value="agotado" />
          <Picker.Item label="Inactivo" value="inactivo" />
        </Picker>
      </View>
      
      <View style={styles.buttonContainer}>
        <Button title="Registrar Producto" onPress={handleSubmit} />
      </View>
    </View>
  );
};

// Estilos locales solo para esta nueva sección
const localStyles = StyleSheet.create({
    aiButtonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    loadingText: {
        textAlign: 'center',
        marginBottom: 15,
        color: '#6200ee',
        fontStyle: 'italic',
    }
}) 

export default ProductForm;