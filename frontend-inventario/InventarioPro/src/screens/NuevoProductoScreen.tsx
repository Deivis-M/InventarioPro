
import { CameraView, useCameraPermissions } from 'expo-camera';
import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Image,
    Alert,
    TextInput,
    ScrollView,
    ActivityIndicator,
    StyleSheet
} from 'react-native';

import { Ionicons } from '@react-native-vector-icons/ionicons';
import * as ImagePicker from 'expo-image-picker';
import { useProducts } from '../context/ProductoContext';
import { useNavigation } from '@react-navigation/native';

export default function NuevoPoductoScreen() {

    const { addProduct } = useProducts();
    const navigation = useNavigation();

    const [nombre, setNombre] = useState('');
    const [precio, setPrecio] = useState('');
    const [categoria,setCategoria] = useState('');
    const [fotoBase64, setFotoBase64] = useState<string | null>();
    const [guardando, setGuardando] = useState(false);
    const [codigoBarras, setCodigoBarras] = useState('');
    const [escanear, setEscanear] = useState(false);
    const [permiso, solicitarPermiso] = useCameraPermissions();

    const formularioListo =
        nombre.trim() !== '' &&
        precio !== undefined &&
        Number.isFinite(Number(precio.replace(',', '.')));

    const tomarFoto = async () => {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();

        if (status !== 'granted') {
            return Alert.alert('Error', 'Permiso denegado');
        }

        const result = await ImagePicker.launchCameraAsync({
            base64: true,
            quality: 0.3,
        });

        if (!result.canceled && result.assets[0].base64) {
            setFotoBase64(result.assets[0].base64);
        }
    };

    const guardar = async () => {
        if (!formularioListo || guardando) return;

        setGuardando(true);

        try {
            const exito = await addProduct({
                nombre,
                precio: Number(precio.replace(',', '.')),
                categoria,
                fotoBase64,
                codigoBarras: codigoBarras || undefined
            });

            if (exito) {
                Alert.alert('Éxito', 'Producto guardado correctamente');

                setNombre('');
                setPrecio('');
                setCategoria('');
                setFotoBase64(null);
                setCodigoBarras('');

                navigation.goBack();
            } else {
                Alert.alert('Error', 'No se pudo guardar el producto');
            }

        } catch (error) {
            Alert.alert('Error', 'Ocurrió un problema al guardar');
        } finally {
            setGuardando(false);
        }
    };

    const abrirEscaner = async () => {
        if (!permiso?.granted) {
            const resultado = await solicitarPermiso();

            if (!resultado.granted) {
                Alert.alert('Error', 'Necesitas permiso para usar la cámara');
                return;
            }
        }

        setEscanear(true);
    };

    return (
        <ScrollView
            style={styles.fondo}
            contentContainerStyle={styles.contenedor}
            showsVerticalScrollIndicator={false}
        >

            <View style={styles.encabezado}>
                <View>
                    <Text style={styles.subtitulo}>INVENTARIO</Text>
                    <Text style={styles.titulo}>Nuevo producto</Text>
                    <Text style={styles.descripcion}>
                        Completa la información del producto.
                    </Text>
                </View>

                <View style={styles.iconoEncabezado}>
                    <Ionicons name="cube-outline" size={30} color="#16A36A" />
                </View>
            </View>

            <View style={styles.tarjeta}>

                <Text style={styles.tituloSeccion}>Información general</Text>

                <Text style={styles.etiqueta}>Nombre del producto</Text>
                <View style={styles.campo}>
                    <Ionicons name="pricetag-outline" size={20} color="#84919E" />
                    <TextInput
                        style={styles.input}
                        value={nombre}
                        onChangeText={setNombre}
                        placeholder="Ej. Teclado inalámbrico"
                        placeholderTextColor="#9CA3AF"
                    />
                </View>

                <Text style={styles.etiqueta}>Precio</Text>
                <View style={styles.campo}>
                    <Ionicons name="cash-outline" size={20} color="#84919E" />
                    <TextInput
                        style={styles.input}
                        value={precio}
                        onChangeText={setPrecio}
                        placeholder="0.00"
                        placeholderTextColor="#9CA3AF"
                        keyboardType="decimal-pad"
                    />
                    <Text style={styles.moneda}>USD</Text>
                </View>

                <Text style={styles.etiqueta}>Categoría</Text>
                <View style={styles.campo}>
                    <Ionicons name="grid-outline" size={20} color="#84919E" />
                    <TextInput
                        style={styles.input}
                        value={categoria}
                        onChangeText={setCategoria}
                        placeholder="Ej. Electrónica"
                        placeholderTextColor="#9CA3AF"
                    />
                </View>

            </View>

            <View style={styles.tarjeta}>

                <Text style={styles.tituloSeccion}>Fotografía del producto</Text>

                <TouchableOpacity
                    style={styles.botonCamara}
                    onPress={tomarFoto}
                    activeOpacity={0.8}
                >
                    <Ionicons name="camera-outline" size={23} color="#FFFFFF" />
                    <Text style={styles.textoBoton}>Tomar fotografía</Text>
                </TouchableOpacity>

                {fotoBase64 ? (
                    <View style={styles.preview}>
                        <Image
                            source={{
                                uri: `data:image/jpeg;base64,${fotoBase64}`
                            }}
                            style={styles.imagen}
                        />

                        <TouchableOpacity
                            style={styles.quitarFoto}
                            onPress={() => setFotoBase64(null)}
                        >
                            <Ionicons name="trash-outline" size={18} color="#DC2626" />
                            <Text style={styles.textoEliminar}>Quitar foto</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View style={styles.sinFoto}>
                        <Ionicons name="image-outline" size={35} color="#A0AAB5" />
                        <Text style={styles.textoSinFoto}>Todavía no hay fotografía</Text>
                    </View>
                )}

            </View>

            <View style={styles.tarjeta}>

                <Text style={styles.tituloSeccion}>Código de barras / QR</Text>

                <View style={styles.campo}>
                    <Ionicons name="barcode-outline" size={22} color="#84919E" />
                    <TextInput
                        style={styles.input}
                        value={codigoBarras}
                        placeholder="Código escaneado"
                        placeholderTextColor="#9CA3AF"
                        editable={false}
                    />
                    {codigoBarras !== '' && (
                        <TouchableOpacity onPress={() => setCodigoBarras('')}>
                            <Ionicons name="close-circle" size={20} color="#84919E" />
                        </TouchableOpacity>
                    )}
                </View>

                <TouchableOpacity
                    style={styles.botonEscaner}
                    onPress={abrirEscaner}
                    activeOpacity={0.8}
                >
                    <Ionicons name="scan-outline" size={22} color="#16A36A" />
                    <Text style={styles.textoEscaner}>Escanear código</Text>
                </TouchableOpacity>

                {escanear && (
                    <View style={styles.contenedorEscaner}>
                        <CameraView
                            style={styles.camara}
                            facing="back"
                            barcodeScannerSettings={{
                                barcodeTypes: [
                                    'qr',
                                    'ean13',
                                    'ean8',
                                    'code128',
                                    'upc_a',
                                    'upc_e'
                                ]
                            }}
                            onBarcodeScanned={({ data }) => {
                                setCodigoBarras(data);
                                setEscanear(false);
                            }}
                        />

                        <Text style={styles.instruccion}>
                            Coloca el código frente a la cámara.
                        </Text>

                        <TouchableOpacity
                            onPress={() => setEscanear(false)}
                            style={styles.cancelarEscaner}
                        >
                            <Text style={styles.textoCancelar}>Cerrar escáner</Text>
                        </TouchableOpacity>
                    </View>
                )}

            </View>

            <TouchableOpacity
                style={[
                    styles.botonGuardar,
                    !formularioListo && styles.botonDesactivado
                ]}
                onPress={guardar}
                disabled={!formularioListo || guardando}
                activeOpacity={0.8}
            >
                {guardando ? (
                    <ActivityIndicator color="#FFFFFF" />
                ) : (
                    <>
                        <Ionicons
                            name="checkmark-circle-outline"
                            size={23}
                            color="#FFFFFF"
                        />
                        <Text style={styles.textoGuardar}>Guardar producto</Text>
                    </>
                )}
            </TouchableOpacity>

            <Text style={styles.nota}>
                Los campos nombre y precio son obligatorios.
            </Text>

        </ScrollView>
    );
}

const styles = StyleSheet.create({

    fondo: {
        flex: 1,
        backgroundColor: '#F3F6F8',
    },

    contenedor: {
        padding: 20,
        paddingBottom: 35,
    },

    encabezado: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 22,
    },

    subtitulo: {
        color: '#16A36A',
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 2,
    },

    titulo: {
        fontSize: 27,
        fontWeight: 'bold',
        color: '#17252F',
        marginTop: 5,
    },

    descripcion: {
        color: '#84919E',
        marginTop: 5,
        fontSize: 13,
    },

    iconoEncabezado: {
        backgroundColor: '#DDF5E9',
        padding: 15,
        borderRadius: 15,
    },

    tarjeta: {
        backgroundColor: '#FFFFFF',
        padding: 18,
        borderRadius: 16,
        marginBottom: 16,
        elevation: 2,
    },

    tituloSeccion: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#17252F',
        marginBottom: 18,
    },

    etiqueta: {
        color: '#455563',
        fontWeight: '600',
        fontSize: 13,
        marginBottom: 7,
        marginTop: 12,
    },

    campo: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F7F9',
        borderWidth: 1,
        borderColor: '#E5E9ED',
        borderRadius: 10,
        paddingHorizontal: 12,
    },

    input: {
        flex: 1,
        padding: 12,
        color: '#17252F',
        fontSize: 14,
    },

    moneda: {
        color: '#16A36A',
        fontWeight: 'bold',
        fontSize: 12,
    },

    botonCamara: {
        backgroundColor: '#172F3D',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 14,
        borderRadius: 10,
        gap: 10,
    },

    textoBoton: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 14,
    },

    preview: {
        alignItems: 'center',
        marginTop: 18,
    },

    imagen: {
        width: 180,
        height: 160,
        borderRadius: 12,
        resizeMode: 'cover',
    },

    quitarFoto: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: 10,
    },

    textoEliminar: {
        color: '#DC2626',
        fontSize: 13,
    },

    sinFoto: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F5F7F9',
        borderRadius: 10,
        padding: 22,
        marginTop: 15,
        borderWidth: 1,
        borderColor: '#E5E9ED',
        borderStyle: 'dashed',
    },

    textoSinFoto: {
        color: '#84919E',
        fontSize: 12,
        marginTop: 8,
    },

    botonEscaner: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        borderWidth: 1,
        borderColor: '#16A36A',
        padding: 12,
        borderRadius: 10,
        marginTop: 13,
    },

    textoEscaner: {
        color: '#16A36A',
        fontWeight: 'bold',
    },

    contenedorEscaner: {
        marginTop: 15,
        alignItems: 'center',
    },

    camara: {
        width: '100%',
        height: 250,
        borderRadius: 12,
        overflow: 'hidden',
    },

    instruccion: {
        color: '#84919E',
        marginTop: 10,
        fontSize: 12,
    },

    cancelarEscaner: {
        padding: 10,
    },

    textoCancelar: {
        color: '#DC2626',
        fontWeight: 'bold',
    },

    botonGuardar: {
        backgroundColor: '#16A36A',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 17,
        borderRadius: 12,
        gap: 10,
        elevation: 3,
    },

    botonDesactivado: {
        backgroundColor: '#AAB5AE',
        elevation: 0,
    },

    textoGuardar: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },

    nota: {
        textAlign: 'center',
        color: '#84919E',
        fontSize: 11,
        marginTop: 12,
    },

});
