/* Deixei comentado porque o jest não funciona no Snack
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';

const mockCategories = [{ id: '1', title: 'Lanches' }];
const mockNavigation = { navigate: jest.fn() };

const HomeScreen = ({ navigation }) => (
  <TouchableOpacity testID="category-lanches" onPress={() => navigation.navigate('Products', { categoryId: '1', categoryTitle: 'Lanches' })}>
    <Text>Lanches</Text>
  </TouchableOpacity>
);

describe('InfnetFood App', () => {
  
  it('deve renderizar a lista de categorias na HomeScreen', () => {
    const { getByText } = render(<HomeScreen navigation={mockNavigation} />);
    
    const categoryItem = getByText('Lanches');
    expect(categoryItem).toBeTruthy();
  });

  it('deve navegar para a tela de produtos ao clicar em uma categoria', () => {
    const { getByTestId } = render(
      <NavigationContainer>
        <HomeScreen navigation={mockNavigation} />
      </NavigationContainer>
    );

    const categoryButton = getByTestId('category-lanches');
    fireEvent.press(categoryButton);

    expect(mockNavigation.navigate).toHaveBeenCalledWith('Products', {
      categoryId: '1',
      categoryTitle: 'Lanches',
    });
  });
});*/
