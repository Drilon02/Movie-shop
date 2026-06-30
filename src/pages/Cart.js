import { useLocalStorage } from '@uidotdev/usehooks';
import React from 'react';

function Cart() {
  const [cart, setCart] = useLocalStorage('cart', []);
  const [orders, setOrders] = useLocalStorage('orders', []);
  const [loggedInUser, setLoggedInUser] = useLocalStorage('user', {});
  const [currentUser, setCurrentUser] = useLocalStorage('isLoggedIn');

  const handleQtyDec = (e) => {
    const id = e.target.getAttribute('movie-id');

    setCart(
      cart.map((item) => {
        if (item.id == id) {
          if (item.qty > 1) return { ...item, qty: item.qty - 1 };
          return {};
        } else {
          return item;
        }
      })
    );
  };

  const handleQtyInc = (e) => {
    const id = e.target.getAttribute('movie-id');

    setCart(
      cart.map((item) => {
        if (item.id == id) return { ...item, qty: item.qty + 1 };
        return item;
      })
    );
  };

  const handleCheckout = () => {
    const order = {
      user: loggedInUser,
      items: cart.filter((item) => item?.id),
    };

    setOrders([...orders, order]);
    setCart([]);
    alert(`Order was completed successfully.`);
  };

  return (
    <div className="container mx-auto my-12 p-6 bg-gray-50 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
      {cart.filter((item) => item?.id).length > 0 ? (
        <div className="space-y-6">
          {cart.map((item) => {
            if (item?.id) {
              return (
                <div
                  key={item.id}
                  className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center p-4 bg-white rounded-lg shadow-sm"
                >
                  {/* Product Image */}
                  <div className="md:col-span-1">
                    <img
                      src={
                        item.poster_path == null
                          ? 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMmyTPv4M5fFPvYLrMzMQcPD_VO34ByNjouQ&s'
                          : `https://image.tmdb.org/t/p/w500${item.poster_path}`
                      }
                      alt={item.original_title}
                      className="w-full h-auto rounded-lg"
                    />
                  </div>

                  {/* Product Title */}
                  <div className="md:col-span-2">
                    <h4 className="text-xl font-semibold">{item.original_title}</h4>
                    <p className="text-gray-600">${(item.vote_count / 100).toFixed(2)}</p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-4">
                    <button
                      onClick={handleQtyDec}
                      movie-id={item.id}
                      className="bg-gray-200 text-gray-700 rounded-full w-8 h-8 flex items-center justify-center hover:bg-gray-300 transition-colors"
                    >
                      -
                    </button>
                    <span className="text-lg">{item.qty}</span>
                    <button
                      onClick={handleQtyInc}
                      movie-id={item.id}
                      className="bg-gray-200 text-gray-700 rounded-full w-8 h-8 flex items-center justify-center hover:bg-gray-300 transition-colors"
                    >
                      +
                    </button>
                  </div>

                  {/* Total Price */}
                  <div className="text-right">
                    <p className="text-lg font-semibold">
                      ${((item.vote_count / 100) * item.qty).toFixed(2)}
                    </p>
                  </div>
                </div>
              );
            }
          })}

          {/* Cart Total */}
          <div className="flex justify-end p-4 bg-white rounded-lg shadow-sm">
            <div className="text-right">
              <p className="text-xl font-bold">
                Total: $
                {cart
                  .filter((item) => item?.id)
                  .reduce((total, item) => total + item.qty * (item.vote_count / 100), 0)
                  .toFixed(2)}
              </p>
            </div>
          </div>

          {currentUser && (
            <div className="flex justify-end">
              <button
                onClick={handleCheckout}
                className="mt-6 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Checkout
              </button>
            </div>
          )}
        </div>
      ) : (
        <p className="text-gray-600 text-center">Your cart is empty.</p>
      )}
    </div>
  );
}

export default Cart;