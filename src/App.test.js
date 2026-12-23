import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import ShopContextProvider from './content/ShopContext';
import { CART_KEY, ORDER_KEY } from './lib/shop';

function renderAt(path, savedCart = []) {
  window.history.replaceState({}, '', path);
  localStorage.setItem(CART_KEY, JSON.stringify(savedCart));
  return render(<ShopContextProvider><App /></ShopContextProvider>);
}
beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  window.scrollTo = jest.fn();
});

test('product requires size selection and adds a size-specific item to the saved bag', () => {
  renderAt('/product/1');
  fireEvent.click(screen.getByRole('button', { name: /add to bag/i }));
  expect(screen.getByRole('alert')).toHaveTextContent('Please choose a size');
  fireEvent.click(screen.getByRole('radio', { name: 'M' }));
  fireEvent.click(screen.getByRole('button', { name: /add to bag/i }));
  expect(screen.getByTestId('bag-count')).toHaveTextContent('1');
  expect(JSON.parse(localStorage.getItem(CART_KEY))).toEqual([{ id: 1, size: 'M', quantity: 1 }]);
});

test('different sizes restore separately; quantity and removal update the bag', () => {
  renderAt('/cart', [{ id: 1, size: 'M', quantity: 1 }, { id: 1, size: 'S', quantity: 2 }]);
  expect(screen.getByTestId('bag-count')).toHaveTextContent('3');
  fireEvent.click(screen.getByRole('button', { name: /increase quantity.*size M/i }));
  expect(screen.getByTestId('bag-count')).toHaveTextContent('4');
  fireEvent.click(screen.getByRole('button', { name: /remove.*size S/i }));
  expect(screen.getByTestId('bag-count')).toHaveTextContent('2');
  expect(JSON.parse(localStorage.getItem(CART_KEY))).toEqual([{ id: 1, size: 'M', quantity: 2 }]);
});

test('unknown product shows a recovery page rather than crashing', () => {
  renderAt('/product/999');
  expect(screen.getByRole('heading', { name: /this piece isn’t here/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /explore the collection/i })).toHaveAttribute('href', '/shop');
});

test('catalogue search, price filter and load more respond to user input', () => {
  renderAt('/shop');
  expect(screen.getAllByRole('article')).toHaveLength(12);
  fireEvent.click(screen.getByRole('button', { name: /show more pieces/i }));
  expect(screen.getAllByRole('article')).toHaveLength(24);
  fireEvent.change(screen.getByRole('searchbox', { name: 'Search clothing' }), { target: { value: 'blouse' } });
  fireEvent.click(screen.getByRole('button', { name: 'Search clothing' }));
  expect(screen.getAllByRole('article')).toHaveLength(12);
  fireEvent.change(screen.getByLabelText('Price'), { target: { value: '60' } });
  expect(screen.getAllByRole('article')).toHaveLength(2);
  fireEvent.change(screen.getByLabelText('Sort by'), { target: { value: 'price-desc' } });
  const cards = screen.getAllByRole('article');
  expect(within(cards[0]).getByText('$60.00')).toBeInTheDocument();
});

test('demo checkout clears bag and retains order totals without contact information', () => {
  renderAt('/checkout', [{ id: 1, size: 'M', quantity: 2 }]);
  for (const [label, value] of [['Full name', 'Alex Example'], ['Email address', 'alex@example.com'], ['Street address', '12 Sample Street'], ['City', 'Lagos'], ['State / region', 'Lagos'], ['Country', 'Nigeria']]) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
  }
  fireEvent.click(screen.getByRole('checkbox'));
  fireEvent.click(screen.getByRole('button', { name: /place demo order/i }));
  expect(screen.getByRole('heading', { name: /that’s a wrap/i })).toBeInTheDocument();
  expect(screen.getByTestId('bag-count')).toHaveTextContent('0');
  const order = JSON.parse(sessionStorage.getItem(ORDER_KEY));
  expect(order.total).toBe(108);
  expect(JSON.stringify(order)).not.toMatch(/Alex Example|alex@example.com|12 Sample Street/);
  expect(JSON.parse(localStorage.getItem(CART_KEY))).toEqual([]);
});
