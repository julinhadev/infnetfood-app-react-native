import React, { useState, createContext, useContext, useEffect } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, TextInput, TouchableOpacity,
  FlatList, Image, Switch, Alert, Platform, StatusBar
} from 'react-native';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const CATEGORIES = [
  { id: '1', title: 'Lanches' },
  { id: '2', title: 'Bebidas' },
  { id: '3', title: 'Sobremesas' },
  { id: '4', title: 'Pizzas' },
];

const PRODUCTS = {
  '1': [{ id: '101', name: 'Hambúrguer Clássico', price: 25.50 }, { id: '102', name: 'X-Tudo Monstro', price: 35.00 }],
  '2': [{ id: '201', name: 'Refrigerante Lata', price: 5.00 }, { id: '202', name: 'Suco Natural', price: 8.00 }],
  '3': [{ id: '301', name: 'Pudim', price: 7.00 }, { id: '302', name: 'Mousse de Maracujá', price: 9.50 }],
  '4': [{ id: '401', name: 'Pizza Calabresa', price: 45.00 }, { id: '402', name: 'Pizza 4 Queijos', price: 55.00 }],
};

const USER_PROFILE = { name: 'Juliane Oliveira', email: 'juliane.dev@email.com' };

const RESTAURANTS = [
    { id: '1', name: 'Restaurante A', address: 'Rua da Candelária, 9', menuSample: 'Prato Feito' },
    { id: '2', name: 'Restaurante B', address: 'Av. Rio Branco, 1', menuSample: 'Feijoada' },
];

const AuthContext = createContext();
const ThemeContext = createContext();
const CartContext = createContext();

// Exercício 2
function LoginScreen() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { theme } = useContext(ThemeContext);
  const styles = getStyles(theme);

  const handleLogin = () => {
    if (!email || !password) {
      setError('E-mail e senha são obrigatórios.');
    } else {
      setError('');
      login({ email });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>InfnetFood</Text>
      <TextInput style={styles.input} placeholder="E-mail" value={email} onChangeText={setEmail} placeholderTextColor={theme.colors.text} />
      <TextInput style={styles.input} placeholder="Senha" value={password} onChangeText={setPassword} secureTextEntry placeholderTextColor={theme.colors.text}/>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// Exercício 3
function HomeScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);
  const styles = getStyles(theme);
  
  const renderCategory = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Products', { categoryId: item.id, categoryTitle: item.title })}>
      <Text style={styles.cardText}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Categorias</Text>
      <FlatList
        data={CATEGORIES}
        renderItem={renderCategory}
        keyExtractor={item => item.id}
        numColumns={2}
      />
    </SafeAreaView>
  );
}

// Exercício 4
function ProductsScreen({ route, navigation }) {
  const { categoryId, categoryTitle } = route.params;
  const { addItemToCart } = useContext(CartContext);
  const { theme } = useContext(ThemeContext);
  const styles = getStyles(theme);

  const handleAddItem = (item) => {
    addItemToCart(item);
    Alert.alert("Sucesso!", `${item.name} foi adicionado ao carrinho.`); // Exercício 12
  };

  const renderProduct = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.cardText}>{item.name}</Text>
      <Text style={styles.priceText}>R$ {item.price.toFixed(2)}</Text>
      <TouchableOpacity style={styles.addButton} onPress={() => handleAddItem(item)}>
          <Text style={styles.buttonText}>Adicionar</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>{categoryTitle}</Text>
      <FlatList
        data={PRODUCTS[categoryId]}
        renderItem={renderProduct}
        keyExtractor={item => item.id}
      />
    </SafeAreaView>
  );
}

// Exercício 5
function CartScreen({navigation}) {
  const { cartItems, getTotalPrice } = useContext(CartContext);
  const { theme } = useContext(ThemeContext);
  const styles = getStyles(theme);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Carrinho</Text>
      <FlatList
        data={cartItems}
        renderItem={({ item }) => (
            <View style={styles.cartItem}>
                <Text style={styles.cardText}>{item.name} (x{item.quantity})</Text>
                <Text style={styles.priceText}>R$ {(item.price * item.quantity).toFixed(2)}</Text>
            </View>
        )}
        keyExtractor={item => item.id}
        ListEmptyComponent={<Text style={styles.emptyText}>Seu carrinho está vazio.</Text>}
      />
      <View style={styles.totalContainer}>
        <Text style={styles.totalText}>Total: R$ {getTotalPrice()}</Text>
        <TouchableOpacity style={styles.button} onPress={() => cartItems.length > 0 ? navigation.navigate('Checkout') : Alert.alert("Carrinho Vazio", "Adicione itens para continuar.")}>
            <Text style={styles.buttonText}>Finalizar Pedido</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// Exercício 6
function ProfileScreen() {
    const { theme } = useContext(ThemeContext);
    const styles = getStyles(theme);

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Meu Perfil</Text>
            <View style={styles.card}>
                <Text style={styles.cardText}>Nome: {USER_PROFILE.name}</Text>
                <Text style={styles.cardText}>Email: {USER_PROFILE.email}</Text>
            </View>
        </SafeAreaView>
    );
}

// Exercício 7
function OrdersScreen() {
    const [orders, setOrders] = useState([ {id: '1', date: '27/09/2025', total: 63.50, status: 'A caminho'} ]);
    const { theme } = useContext(ThemeContext);
    const styles = getStyles(theme);
    
    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Meus Pedidos</Text>
            <FlatList
                data={orders}
                renderItem={({item}) => (
                    <View style={styles.card}>
                        <Text style={styles.cardText}>Pedido #{item.id}</Text>
                        <Text>Data: {item.date}</Text>
                        <Text>Total: R$ {item.total.toFixed(2)}</Text>
                        <Text style={{fontWeight: 'bold'}}>Status: {item.status}</Text>
                    </View>
                )}
                keyExtractor={item => item.id}
            />
        </SafeAreaView>
    );
}

// Exercício 8 e 9
function MapScreen({ navigation }) {
    const { theme } = useContext(ThemeContext);
    const styles = getStyles(theme);
    
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Restaurantes Próximos</Text>
        <TouchableOpacity onPress={() => navigation.navigate('RestaurantDetail', { restaurant: RESTAURANTS[0] })}>
            <Image source={{ uri: 'https://placehold.co/600x400/png?text=Mapa+do+Centro+do+Rio' }} style={styles.mapImage} />
        </TouchableOpacity>
         <Text style={styles.emptyText}>Clique no mapa para ver um exemplo de restaurante.</Text>
      </SafeAreaView>
    );
}
  
function RestaurantDetailScreen({ route }) {
    const { restaurant } = route.params;
    const { theme } = useContext(ThemeContext);
    const styles = getStyles(theme);

    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>{restaurant.name}</Text>
        <View style={styles.card}>
          <Text style={styles.cardText}>Endereço: {restaurant.address}</Text>
          <Text style={styles.cardText}>Exemplo do Cardápio: {restaurant.menuSample}</Text>
        </View>
      </SafeAreaView>
    );
}

// Exercício 10
function CheckoutScreen({navigation}) {
    const { getTotalPrice } = useContext(CartContext);
    const [address, setAddress] = useState('');
    const { theme } = useContext(ThemeContext);
    const styles = getStyles(theme);

    const handleCheckout = async () => {
        if (!address) {
            Alert.alert("Erro", "O endereço de entrega é obrigatório.");
            return;
        }
        Alert.alert("Pedido Confirmado!", "Seu pedido foi realizado com sucesso.");
        // Exercício 14
        await Notifications.scheduleNotificationAsync({
            content: {
                title: "InfnetFood 🍔",
                body: 'Seu pedido foi confirmado e já está sendo preparado!',
            },
            trigger: { seconds: 2 },
        });
        navigation.navigate('Home');
    };

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Checkout</Text>
            <View style={styles.card}>
                <Text style={styles.totalText}>Total do Pedido: R$ {getTotalPrice()}</Text>
                <TextInput style={styles.input} placeholder="Endereço de entrega" value={address} onChangeText={setAddress} placeholderTextColor={theme.colors.text}/>
                <Text style={styles.cardText}>Pagamento: Dinheiro (mockado)</Text>
            </View>
            <TouchableOpacity style={styles.button} onPress={handleCheckout}>
                <Text style={styles.buttonText}>Confirmar Pedido</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}

// Exercício 13
function SettingsScreen() {
    const { theme, toggleTheme, isDarkMode } = useContext(ThemeContext);
    const styles = getStyles(theme);
    
    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Configurações</Text>
            <View style={styles.card}>
                <View style={styles.settingRow}>
                    <Text style={styles.cardText}>Modo Escuro</Text>
                    <Switch
                        trackColor={{ false: "#767577", true: "#81b0ff" }}
                        thumbColor={isDarkMode ? "#f5dd4b" : "#f4f3f4"}
                        onValueChange={toggleTheme}
                        value={isDarkMode}
                    />
                </View>
            </View>
        </SafeAreaView>
    );
}

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Exercício 11
function AuthNavigator() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Login" component={LoginScreen} />
        </Stack.Navigator>
    );
}

const HomeStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="HomeCategories" component={HomeScreen} />
        <Stack.Screen name="Products" component={ProductsScreen} />
    </Stack.Navigator>
)

const MapStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Map" component={MapScreen} />
        <Stack.Screen name="RestaurantDetail" component={RestaurantDetailScreen} />
    </Stack.Navigator>
)

const CartStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Cart" component={CartScreen} />
        <Stack.Screen name="Checkout" component={CheckoutScreen} />
    </Stack.Navigator>
)

function AppNavigator() {
    return (
        <Tab.Navigator screenOptions={{ headerShown: false }}>
            <Tab.Screen name="Home" component={HomeStack} options={{title: "Início"}}/>
            <Tab.Screen name="CartTab" component={CartStack} options={{title: "Carrinho"}}/>
            <Tab.Screen name="Orders" component={OrdersScreen} options={{title: "Pedidos"}}/>
            <Tab.Screen name="MapTab" component={MapStack} options={{title: "Mapa"}}/>
            <Tab.Screen name="Profile" component={ProfileScreen} options={{title: "Perfil"}}/>
            <Tab.Screen name="Settings" component={SettingsScreen} options={{title: "Ajustes"}}/>
        </Tab.Navigator>
    );
}

function RootNavigator() {
    const { user } = useContext(AuthContext);
    return user ? <AppNavigator /> : <AuthNavigator />;
}

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    return (
        <AuthContext.Provider value={{ user, login: setUser, logout: () => setUser(null) }}>
            {children}
        </AuthContext.Provider>
    );
};

const ThemeProvider = ({ children }) => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const toggleTheme = () => setIsDarkMode(!isDarkMode);
    const theme = isDarkMode ? DarkTheme : DefaultTheme;
    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, isDarkMode }}>
            {children}
        </ThemeContext.Provider>
    );
};

const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    const addItemToCart = (product) => {
        setCartItems(prevItems => {
            const itemExists = prevItems.find(item => item.id === product.id);
            if (itemExists) {
                return prevItems.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevItems, { ...product, quantity: 1 }];
        });
    };
    
    const getTotalPrice = () => {
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
    }

    return (
        <CartContext.Provider value={{ cartItems, addItemToCart, getTotalPrice }}>
            {children}
        </CartContext.Provider>
    );
};

export default function App() {
    return (
        <AuthProvider>
            <ThemeProvider>
                <CartProvider>
                    <Main />
                </CartProvider>
            </ThemeProvider>
        </AuthProvider>
    );
}

function Main() {
    const { theme } = useContext(ThemeContext);
    return (
        <NavigationContainer theme={theme}>
            <StatusBar barStyle={theme.dark ? 'light-content' : 'dark-content'} />
            <RootNavigator />
        </NavigationContainer>
    );
}

const getStyles = (theme) => StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: theme.colors.background, paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 },
    title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: theme.colors.text },
    input: { height: 50, borderColor: 'gray', borderWidth: 1, marginBottom: 12, padding: 10, borderRadius: 8, color: theme.colors.text, backgroundColor: theme.colors.card },
    button: { backgroundColor: '#ff6347', padding: 15, borderRadius: 8, alignItems: 'center' },
    buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
    errorText: { color: 'red', marginBottom: 10, textAlign: 'center' },
    card: { padding: 16, margin: 8, borderRadius: 8, backgroundColor: theme.colors.card, alignItems: 'center', flex: 1, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.22, shadowRadius: 2.22, elevation: 3},
    cardText: { fontSize: 18, fontWeight: 'bold', color: theme.colors.text },
    priceText: { fontSize: 16, color: 'green', marginTop: 5 },
    addButton: { backgroundColor: '#4682b4', padding: 10, borderRadius: 5, marginTop: 10 },
    cartItem: { flexDirection: 'row', justifyContent: 'space-between', padding: 10, borderBottomWidth: 1, borderBottomColor: '#ccc' },
    totalContainer: { padding: 16, borderTopWidth: 1, borderTopColor: '#ccc' },
    totalText: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
    emptyText: { textAlign: 'center', marginTop: 20, color: theme.colors.text },
    settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%' },
    mapImage: { width: '100%', height: 300, borderRadius: 8 },
});