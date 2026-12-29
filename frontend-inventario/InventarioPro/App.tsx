import { StyleSheet, Text, View } from 'react-native';
import { ProductProvaider } from './src/context/ProductoContext';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import ProductosScreen from './src/screens/ProductosScreen';
import NuevoPoductoScreen from './src/screens/NuevoProductoScreen';
import { Ionicons } from '@react-native-vector-icons/ionicons';

const Tab= createBottomTabNavigator();


export default function App() {
  return (
    <ProductProvaider>
      <NavigationContainer>
        <Tab.Navigator>
          <Tab.Screen name='Productos' component={ProductosScreen} options={{tabBarIcon:({color,size})=>(<Ionicons name="list-outline" color={color} size={size}/>)}} />
          <Tab.Screen name='Agregar Producto' component={NuevoPoductoScreen} options={{tabBarIcon:({color,size})=>(<Ionicons name="add-circle-outline" color={color} size={size}/>)}} />
        </Tab.Navigator>
      </NavigationContainer>
    </ProductProvaider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
