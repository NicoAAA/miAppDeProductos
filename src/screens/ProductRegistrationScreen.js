import React, { useState, useEffect } from 'react';
import {
  ScrollView,
  Alert,
  Platform,
  KeyboardAvoidingView,
  SafeAreaView,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

// --- Nuestros Componentes y Servicios ---
import ProductForm from '../components/ProductForm';
import { fetchCategories, createProduct, recognizeImage } from '../services/apiService'; 
import { styles } from '../styles/formStyles';

const initialProductState = {
  name: '',
  description: '',
  price: '',
  stock: '',
  unitOfMeasure: 'unidad',
  state: 'disponible',
};

const ProductRegistrationScreen = () => {
  // --- Estados del Componente ---
  const [productData, setProductData] = useState(initialProductState);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isRecognizing, setIsRecognizing] = useState(false); // Para el estado de carga

  // --- Efectos y Lógica ---

  // Carga las categorías (simuladas) al iniciar la pantalla
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        setCategories(data);
        if (data.length > 0) {
          setSelectedCategory(data[0].id);
        }
      } catch (error) {
        Alert.alert("Error", "No se pudieron cargar las categorías.");
      }
    };
    loadCategories();
  }, []);

  // Procesa la imagen llamando a la API y luego al autollenado
  const processImage = async (imageUri) => {
    if (!imageUri) return;
    setIsRecognizing(true);
    try {
      const sugerencia = await recognizeImage(imageUri);
      if (sugerencia) {
        handleAutofill(sugerencia); // Pasamos el objeto de sugerencia completo
      } else {
        Alert.alert("Sin resultados", "No se pudo clasificar el producto en la imagen.");
      }
    } catch (error) {
      Alert.alert("Error de IA", `Hubo un problema al procesar la imagen: ${error.message}`);
    } finally {
      setIsRecognizing(false);
    }
  };
  
  // Abre la cámara para tomar una foto
  const handleTakePhoto = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert("Permiso denegado", "Necesitas dar permiso a la cámara para continuar.");
      return;
    }
    const result = await ImagePicker.launchCameraAsync();
    if (!result.canceled) {
      processImage(result.assets[0].uri);
    }
  };

  // Abre la galería para elegir una foto
  const handleChoosePhoto = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
     if (!permissionResult.granted) {
      Alert.alert("Permiso denegado", "Necesitas dar permiso a la galería para continuar.");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync();
    if (!result.canceled) {
      processImage(result.assets[0].uri);
    }
  };

  // Rellena el formulario, ya sea con datos de la IA o de simulación
  const handleAutofill = (sugerencia) => {
    const isAiFill = typeof sugerencia === 'object' && sugerencia !== null;
    
    setProductData({
      name: isAiFill ? sugerencia.nombre_producto : 'Café Orgánico de las Montañas',
      description: '',
      price: '',
      stock: '',
      unitOfMeasure: 'unidad',
      state: 'disponible',
    });
    
    // Autollenado inteligente de categoría
    if (isAiFill && categories.length > 0) {
        // --- MODIFICACIÓN CLAVE ---
        // Se añade una verificación para asegurar que sugerencia.categoria existe antes de usarlo.
        const categoriaEncontrada = categories.find(cat => 
            cat.name && sugerencia.categoria && cat.name.toLowerCase() === sugerencia.categoria.toLowerCase()
        );
        if (categoriaEncontrada) {
            setSelectedCategory(categoriaEncontrada.id);
        }
    }
    
    if(isAiFill) {
        // AJUSTE FINAL: Se elimina la confianza de la alerta para coincidir con la respuesta de la API.
        Alert.alert('¡Formulario Autollenado!', `Producto detectado: ${sugerencia.nombre_producto}`);
    } else {
        Alert.alert('¡Éxito!', 'Formulario rellenado con datos de simulación.');
    }
  };

  // Envía el formulario (simulado)
  const handleSubmit = async () => {
    const { name, price, stock } = productData;
    if (!name || !price || !stock || !selectedCategory) {
      Alert.alert('Error', 'Por favor, completa los campos obligatorios.');
      return;
    }
    const producerId = 1;
    const dataToSend = {
      ...productData,
      price: parseFloat(price),
      stock: parseInt(stock, 10),
      category: [selectedCategory],
      producer: producerId,
    };
    
    try {
      const responseData = await createProduct(dataToSend);
      Alert.alert('¡Producto Creado!', `El producto "${responseData.name}" se registró con éxito (simulado).`);
      setProductData(initialProductState); // Limpia el formulario
    } catch (error) {
      Alert.alert('Error al crear el producto', error.message);
    }
  };

  // --- Renderizado del Componente ---
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.innerContainer}>
          <ProductForm
            productData={productData}
            setProductData={setProductData}
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            handleAutofill={handleAutofill}
            handleSubmit={handleSubmit}
            onTakePhoto={handleTakePhoto}
            onChoosePhoto={handleChoosePhoto}
            isRecognizing={isRecognizing}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ProductRegistrationScreen;