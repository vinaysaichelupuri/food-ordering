import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_FOODS, GET_ORDERS } from './graphql/queries';
import { PLACE_ORDER } from './graphql/mutations';

interface Food {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  isAvailable: boolean;
}

interface OrderItem {
  id: string;
  name: string;
  price: number;
}

interface Order {
  id: string;
  customerName: string;
  items: OrderItem[];
  totalAmount: number;
}

function App() {
  const { loading: loadingFoods, error: errorFoods, data: dataFoods } = useQuery<{ foods: Food[] }>(GET_FOODS);
  const { loading: loadingOrders, error: errorOrders, data: dataOrders } = useQuery<{ orders: Order[] }>(GET_ORDERS);

  const [placeOrder, { loading: loadingMutation }] = useMutation(PLACE_ORDER, {
    refetchQueries: [{ query: GET_ORDERS }],
  });

  const [customerName, setCustomerName] = useState('');
  const [selectedFoodIds, setSelectedFoodIds] = useState<string[]>([]);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleToggleSelect = (foodId: string) => {
    setSelectedFoodIds(prev => 
      prev.includes(foodId) ? prev.filter(id => id !== foodId) : [...prev, foodId]
    );
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage('');
    setErrorMessage('');

    if (!customerName.trim()) {
      setErrorMessage('Please enter a customer name.');
      return;
    }

    if (selectedFoodIds.length === 0) {
      setErrorMessage('Please select at least one food item.');
      return;
    }

    try {
      await placeOrder({
        variables: {
          customerName: customerName.trim(),
          foodIds: selectedFoodIds,
        },
      });

      setSuccessMessage(`Order placed successfully for ${customerName}!`);
      setCustomerName('');
      setSelectedFoodIds([]);
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred while placing the order.');
    }
  };

  const selectedFoods = dataFoods?.foods.filter((f: Food) => selectedFoodIds.includes(f.id)) || [];
  const totalPrice = selectedFoods.reduce((acc: number, f: Food) => acc + f.price, 0);

  if (loadingFoods && !dataFoods) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading mouth-watering food menu...</p>
      </div>
    );
  }

  if (errorFoods) {
    return (
      <div className="app-container">
        <div className="alert alert-error">
          Error loading food menu: {errorFoods.message}
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header>
        <h1>Antigravity Cravings</h1>
        <p>Gourmet delights delivered right to your browser</p>
      </header>

      <main className="main-grid">
        {/* Left column: Food Menu */}
        <section className="panel">
          <h2 className="section-title">Explore Our Menu</h2>
          <div className="menu-grid">
            {dataFoods?.foods.map((food: Food) => {
              const isSelected = selectedFoodIds.includes(food.id);
              return (
                <div 
                  key={food.id} 
                  className={`food-card ${food.isAvailable ? '' : 'unavailable'} ${isSelected ? 'selected' : ''}`}
                >
                  <div>
                    <div className="food-card-header">
                      <span className="food-category">{food.category}</span>
                      <span className={`food-status ${food.isAvailable ? 'status-available' : 'status-unavailable'}`}>
                        {food.isAvailable ? 'Available' : 'Sold Out'}
                      </span>
                    </div>
                    <h3 className="food-name">{food.name}</h3>
                    <p className="food-description">{food.description}</p>
                  </div>
                  
                  <div className="food-card-footer">
                    <span className="food-price">${food.price.toFixed(2)}</span>
                    <button
                      type="button"
                      className={`select-btn ${isSelected ? 'active' : ''}`}
                      disabled={!food.isAvailable}
                      onClick={() => handleToggleSelect(food.id)}
                    >
                      {isSelected ? '✓ Added' : 'Add to Order'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Right column: Customer Info and Cart Checkout */}
        <aside className="panel checkout-panel">
          <h2 className="section-title">Your Order Details</h2>

          {successMessage && (
            <div className="alert alert-success">
              <span>✓</span> {successMessage}
            </div>
          )}

          {errorMessage && (
            <div className="alert alert-error">
              <span>⚠</span> {errorMessage}
            </div>
          )}

          <form onSubmit={handlePlaceOrder} className="checkout-panel">
            <div className="form-group">
              <label htmlFor="customer-name" className="form-label">
                Customer Name
              </label>
              <input
                id="customer-name"
                type="text"
                className="form-input"
                placeholder="Enter name for order"
                value={customerName}
                onChange={e => setCustomerName(e.target.value)}
                disabled={loadingMutation}
              />
            </div>

            <div className="selected-items-summary">
              <h3 className="summary-title">Order Summary</h3>
              {selectedFoods.length === 0 ? (
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  No items selected yet. Select items from the menu to build your order!
                </p>
              ) : (
                <>
                  <ul className="summary-list">
                    {selectedFoods.map((food: Food) => (
                      <li key={food.id} className="summary-item">
                        <span className="summary-item-name">{food.name}</span>
                        <span>${food.price.toFixed(2)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="summary-total">
                    <span>Total Amount</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                </>
              )}
            </div>

            <button
              type="submit"
              className="place-order-btn"
              disabled={loadingMutation || selectedFoodIds.length === 0 || !customerName.trim()}
            >
              {loadingMutation ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>
        </aside>

        {/* Full width lower section: Placed Orders */}
        <section className="panel orders-section">
          <h2 className="section-title">All Placed Orders</h2>
          {loadingOrders && !dataOrders ? (
            <div className="loading-container" style={{ minHeight: '100px' }}>
              <div className="spinner" style={{ width: '24px', height: '24px' }}></div>
              <p style={{ fontSize: '0.9rem' }}>Fetching order ledger...</p>
            </div>
          ) : errorOrders ? (
            <div className="alert alert-error">Error loading orders: {errorOrders.message}</div>
          ) : dataOrders?.orders.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>No orders placed yet.</p>
          ) : (
            <div className="orders-list">
              {[...(dataOrders?.orders || [])].reverse().map(order => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <span className="order-customer">{order.customerName}</span>
                    <span className="order-id">#{order.id}</span>
                  </div>
                  <div className="order-items-list">
                    {order.items.map((item: OrderItem, idx: number) => (
                      <div key={`${order.id}-${item.id}-${idx}`} className="order-item-row">
                        <span className="order-item-name">{item.name}</span>
                        <span>${item.price.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="order-total-row">
                    <span className="order-total-label">Total Amount</span>
                    <span className="order-total-amount">${order.totalAmount.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
