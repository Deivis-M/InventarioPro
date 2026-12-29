import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet, Alert } from 'react-native'
import { Ionicons } from '@react-native-vector-icons/ionicons';

import { useProducts } from '../context/ProductoContext';

export default function ProductosScreen({ navigation }: any) {

    const { products, deleteProduct } = useProducts()

    const confirmarEliminar = (id: Parameters<typeof deleteProduct>[0], nombre: string) => {
        Alert.alert('Eliminar', `¿Eliminar a ${nombre}?`, [
            { text: 'Cancelar' },
            { text: 'Eliminar', onPress: () => deleteProduct(id) }
        ])
    }

    return (
        <FlatList
            data={products}
            keyExtractor={(item) => item.id.toString()}
            ListEmptyComponent={
                <View >
                    <Text >Sin Productos</Text>
                </View>
            }
            renderItem={({ item }) => (
                <View>
                    {item.fotoBase64 ? (
                        <Image
                            source={{ uri: `data:image/jpeg;base64,${item.fotoBase64}` }}
                        />
                    ) : (
                        <Text>Sin Imagen</Text>
                    )}

                    <Text>{item.nombre}</Text>
                    <Text>{item.precio}</Text>
                    <Text>{item.categoria}</Text>

                    <TouchableOpacity onPress={() => confirmarEliminar(item.id, item.nombre)}
                        accessibilityLabel='Eliminar Producto'>
                        <Ionicons name='trash-outline' size={22} color='#DC2626' />
                    </TouchableOpacity>

                </View>
            )}
        />


    )
}