import { useLocalStorage } from '@uidotdev/usehooks';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Orders() {
  const [orders, setOrders] = useLocalStorage('orders', []);
  const [myOrders, setMyOrders] = useState([]);
  const [loggedInUser, setLoggedInUser] = useLocalStorage('user', {});
  const [isLoggedIn, setIsLoggedIn] = useLocalStorage('isLoggedIn');
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to login if user is not logged in
    if (!isLoggedIn) {
      navigate('/login');
      return; // Exit early to avoid unnecessary processing
    }

    // Filter orders for the logged-in user
    const userOrders = orders.filter((order) => order.user.email === loggedInUser.email);
    setMyOrders(userOrders);
  },[]); // Optimized dependencies

  return (
    <div className="container mx-auto my-12 p-6 bg-gray-50 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold mb-8">Your Orders</h1>

      {myOrders.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg shadow-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase">
                  #
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase">
                  User
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase">
                  Movies
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {myOrders.map((order, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-700">{index + 1}</td>
                  {console.log("ss", order)}
                  <td className="px-6 py-4 text-sm text-gray-700">
                    <p className="font-semibold">{order.user.username}</p>
                    <p className="text-gray-500">{order.user.email}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    <ul className="list-disc list-inside">
                      {order.items.map((item) => (
                        <li key={item.id} className="mb-2">
                          {item.original_title}
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-gray-600 text-center">You have no orders yet.</p>
      )}
    </div>
  );
}

export default Orders;