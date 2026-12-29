
import React, { useState } from 'react'
import { View, Text, TouchableOpacity, Image, Alert, TextInput, ScrollView, ActivityIndicator } from 'react-native'
import { Ionicons } from '@react-native-vector-icons/ionicons';

import * as ImagePicker from 'expo-image-picker';
import { useProducts } from '../context/ProductoContext';
import { useNavigation } from '@react-navigation/native';


export default function NuevoPoductoScreen() {

    const { addProduct } = useProducts();
    const navigation = useNavigation();

    const [nombre, setNombre] = useState('');
    const [precio, setPrecio] = useState<number | undefined>();
    const [categoria, setCategoria] = useState('');
    const [fotoBase64, setFotoBase64] = useState<string | null>();
    const [guardando, setGuardando] = useState(false);

    const formularioListo = nombre.trim() !== '' && precio !== undefined && Number.isFinite(precio);

    const tomarFoto = async () => {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') return Alert.alert('Error', 'Permiso Denegado');

        const result = await ImagePicker.launchCameraAsync({
            base64: true,
            quality: 0.3,
        })

        if (!result.canceled && result.assets[0].base64) {
            setFotoBase64(result.assets[0].base64)
        }
    }

    const guardar = async () => {
        if (!formularioListo || guardando) return

        setGuardando(true)

        try {
            const exito = await addProduct({ nombre, precio, categoria, fotoBase64 });

            if (exito) {
                setNombre('');
                setPrecio(undefined);
                setCategoria('');
                setFotoBase64(null);
                navigation.goBack();
            } else {
                Alert.alert('Error', 'No se pudo guardar el producto')
            }

        } catch (error) {
            Alert.alert('Error', 'Ocurrió un problema al guardar')
        }

        setGuardando(false)
    }

    return (
        <ScrollView>
            <TextInput
                value={nombre}
                onChangeText={setNombre}
                placeholder='Nombre'
            />

            <TextInput
                value={precio?.toString() ?? ''}
                onChangeText={(texto) => setPrecio(texto.trim() === '' ? undefined : Number(texto))}
                placeholder='Precio'
                keyboardType='numeric'
            />

            <TextInput
                value={categoria}
                onChangeText={setCategoria}
                placeholder='Categoria'
            />

            <TouchableOpacity onPress={tomarFoto}>
                <Ionicons name='camera-outline' size={22} color='black' />
                <Text>Tomar foto</Text>
            </TouchableOpacity>

            {fotoBase64 !== null && (
                <Image
                    source={{ uri: `data:image/jpeg;base64,${fotoBase64}` }}
                    style={{ width: 150, height: 150 }}
                />
            )}

            <TouchableOpacity
                onPress={guardar}
                disabled={!formularioListo || guardando}
            >
                {guardando ? (
                    <ActivityIndicator />
                ) : (
                    <>
                        <Ionicons name='checkmark-circle-outline' size={22} color={formularioListo ? 'green' : 'gray'} />
                        <Text>Guardar Producto</Text>
                    </>
                )}
            </TouchableOpacity>
        </ScrollView>
    )
}
