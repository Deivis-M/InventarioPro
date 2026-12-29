
import React from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    Image,
    StyleSheet,
    Alert
} from 'react-native';

import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useProducts } from '../context/ProductoContext';

export default function ProductosScreen({ navigation }: any) {

    const { products, deleteProduct } = useProducts();

    const confirmarEliminar = (id: number, nombre: string) => {
        Alert.alert(
            'Eliminar producto',
            `¿Estás seguro de eliminar ${nombre}?`,
            [
                {
                    text: 'Cancelar',
                    style: 'cancel'
                },
                {
                    text: 'Eliminar',
                    style: 'destructive',
                    onPress: () => deleteProduct(id)
                }
            ]
        );
    };

    return (
        <View style={styles.fondo}>

            <View style={styles.encabezado}>
                <View>
                    <Text style={styles.subtitulo}>INVENTARIOPRO</Text>
                    <Text style={styles.titulo}>Mis productos</Text>
                    <Text style={styles.descripcion}>
                        Administra tus productos fácilmente.
                    </Text>
                </View>

                <View style={styles.iconoEncabezado}>
                    <Ionicons name="cube-outline" size={30} color="#16A36A" />
                </View>
            </View>

            <View style={styles.resumen}>
                <View style={styles.iconoResumen}>
                    <Ionicons name="layers-outline" size={24} color="#16A36A" />
                </View>

                <View>
                    <Text style={styles.textoResumen}>Productos registrados</Text>
                    <Text style={styles.numeroResumen}>{products.length}</Text>
                </View>
            </View>

            <View style={styles.tituloLista}>
                <Text style={styles.textoLista}>Listado de productos</Text>
                <Ionicons name="list-outline" size={22} color="#84919E" />
            </View>

            <FlatList
                data={products}
                keyExtractor={(item) => item.id.toString()}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.lista}
                ListEmptyComponent={
                    <View style={styles.vacio}>
                        <View style={styles.iconoVacio}>
                            <Ionicons
                                name="file-tray-outline"
                                size={45}
                                color="#A0AAB5"
                            />
                        </View>

                        <Text style={styles.tituloVacio}>
                            No hay productos
                        </Text>

                        <Text style={styles.descripcionVacio}>
                            Todavía no has registrado productos en tu inventario.
                        </Text>

                        <TouchableOpacity
                            style={styles.botonAgregar}
                            onPress={() => navigation.navigate('NuevoProducto')}
                        >
                            <Ionicons name="add-circle-outline" size={20} color="#FFFFFF" />
                            <Text style={styles.textoAgregar}>Agregar producto</Text>
                        </TouchableOpacity>
                    </View>
                }
                renderItem={({ item }) => (

                    <View style={styles.tarjeta}>

                        {item.fotoBase64 ? (
                            <Image
                                source={{
                                    uri: `data:image/jpeg;base64,${item.fotoBase64}`
                                }}
                                style={styles.imagen}
                            />
                        ) : (
                            <View style={styles.sinImagen}>
                                <Ionicons
                                    name="image-outline"
                                    size={32}
                                    color="#A0AAB5"
                                />
                                <Text style={styles.textoSinImagen}>
                                    Sin imagen
                                </Text>
                            </View>
                        )}

                        <View style={styles.informacion}>

                            <Text style={styles.nombre} numberOfLines={1}>
                                {item.nombre}
                            </Text>

                            <View style={styles.categoria}>
                                <Ionicons
                                    name="grid-outline"
                                    size={13}
                                    color="#16A36A"
                                />
                                <Text style={styles.textoCategoria}>
                                    {item.categoria || 'Sin categoría'}
                                </Text>
                            </View>

                            <Text style={styles.precio}>
                                ${Number(item.precio).toFixed(2)}
                            </Text>

                            {item.codigoBarras ? (
                                <View style={styles.codigo}>
                                    <Ionicons
                                        name="barcode-outline"
                                        size={14}
                                        color="#84919E"
                                    />
                                    <Text style={styles.textoCodigo} numberOfLines={1}>
                                        {item.codigoBarras}
                                    </Text>
                                </View>
                            ) : null}

                        </View>

                        <TouchableOpacity
                            style={styles.botonEliminar}
                            onPress={() =>
                                confirmarEliminar(item.id, item.nombre)
                            }
                            accessibilityLabel="Eliminar producto"
                        >
                            <Ionicons
                                name="trash-outline"
                                size={20}
                                color="#DC2626"
                            />
                        </TouchableOpacity>

                    </View>
                )}
            />

        </View>
    );
}

const styles = StyleSheet.create({

    fondo: {
        flex: 1,
        backgroundColor: '#F3F6F8',
        paddingHorizontal: 18,
        paddingTop: 20,
    },

    encabezado: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },

    subtitulo: {
        color: '#16A36A',
        fontWeight: 'bold',
        fontSize: 12,
        letterSpacing: 2,
    },

    titulo: {
        color: '#17252F',
        fontSize: 27,
        fontWeight: 'bold',
        marginTop: 5,
    },

    descripcion: {
        color: '#84919E',
        fontSize: 13,
        marginTop: 5,
    },

    iconoEncabezado: {
        backgroundColor: '#DDF5E9',
        padding: 15,
        borderRadius: 15,
    },

    resumen: {
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        marginBottom: 22,
        elevation: 2,
    },

    iconoResumen: {
        backgroundColor: '#DDF5E9',
        padding: 12,
        borderRadius: 12,
    },

    textoResumen: {
        color: '#84919E',
        fontSize: 12,
    },

    numeroResumen: {
        color: '#17252F',
        fontSize: 23,
        fontWeight: 'bold',
        marginTop: 3,
    },

    tituloLista: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 14,
    },

    textoLista: {
        color: '#17252F',
        fontSize: 17,
        fontWeight: 'bold',
    },

    lista: {
        paddingBottom: 25,
        flexGrow: 1,
    },

    tarjeta: {
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        padding: 12,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 13,
        elevation: 2,
    },

    imagen: {
        width: 85,
        height: 90,
        borderRadius: 10,
        resizeMode: 'cover',
    },

    sinImagen: {
        width: 85,
        height: 90,
        borderRadius: 10,
        backgroundColor: '#F0F3F5',
        alignItems: 'center',
        justifyContent: 'center',
    },

    textoSinImagen: {
        color: '#84919E',
        fontSize: 10,
        marginTop: 5,
    },

    informacion: {
        flex: 1,
        marginLeft: 12,
    },

    nombre: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#17252F',
    },

    categoria: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        marginTop: 6,
    },

    textoCategoria: {
        color: '#84919E',
        fontSize: 12,
    },

    precio: {
        color: '#16A36A',
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 7,
    },

    codigo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        marginTop: 5,
    },

    textoCodigo: {
        color: '#84919E',
        fontSize: 10,
        flex: 1,
    },

    botonEliminar: {
        backgroundColor: '#FEECEC',
        padding: 10,
        borderRadius: 10,
        marginLeft: 5,
    },

    vacio: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 25,
        paddingVertical: 55,
    },

    iconoVacio: {
        backgroundColor: '#E8EDF0',
        padding: 20,
        borderRadius: 50,
    },

    tituloVacio: {
        fontSize: 19,
        fontWeight: 'bold',
        color: '#17252F',
        marginTop: 18,
    },

    descripcionVacio: {
        color: '#84919E',
        textAlign: 'center',
        fontSize: 13,
        marginTop: 8,
        lineHeight: 20,
    },

    botonAgregar: {
        backgroundColor: '#16A36A',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 18,
        paddingVertical: 13,
        borderRadius: 10,
        marginTop: 22,
    },

    textoAgregar: {
        color: '#FFFFFF',
        fontWeight: 'bold',
    },

});
