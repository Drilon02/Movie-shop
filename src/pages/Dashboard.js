import { useLocalStorage } from '@uidotdev/usehooks';
import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Dashboard() {
  const [loggedInUser, setLoggedInUser] = useLocalStorage('user', {});
  const [orders, setOrders] = useLocalStorage('orders', []);
  const [isLoggedIn, setIsLoggedIn] = useLocalStorage('isLoggedIn');
  const navigate = useNavigate();

  // Redirect to login if user is not logged in
  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
    }
  }, [isLoggedIn, navigate]);

  // Get the number of orders for the logged-in user
  const userOrders = orders.filter((order) => order.user.email === loggedInUser.email);

  return (
    <div className="container mx-auto my-12 p-6 bg-gray-50 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      {/* Welcome Message */}
      <div className="mb-8">
        <p className="text-xl">
          Welcome back, <span className="font-semibold">{loggedInUser.username}</span>!
        </p>
        <p className="text-gray-600">Here's a quick overview of your account.</p>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Orders Card */}
        <Link
          to="/orders"
          className="p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-4 rounded-full">
              <svg
                className="h-8 w-8 text-blue-600"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 576 512"
              >
                <path
                  fill="currentColor"
                  d="M0 24C0 10.7 10.7 0 24 0L69.5 0c22 0 41.5 12.8 50.6 32l411 0c26.3 0 45.5 25 38.6 50.4l-41 152.3c-8.5 31.4-37 53.3-69.5 53.3l-288.5 0 5.4 28.5c2.2 11.3 12.1 19.5 23.6 19.5L488 336c13.3 0 24 10.7 24 24s-10.7 24-24 24l-288.3 0c-34.6 0-64.3-24.6-70.7-58.5L77.4 54.5c-.7-3.8-4-6.5-7.9-6.5L24 48C10.7 48 0 37.3 0 24zM128 464a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zm336-48a48 48 0 1 1 0 96 48 48 0 1 1 0-96z"
                />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-semibold">Orders</h2>
              <p className="text-gray-600">
                You have <span className="font-bold">{userOrders.length}</span> orders.
              </p>
            </div>
          </div>
        </Link>

        {/* Profile Card */}
        <Link
          to="/profile"
          className="p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center gap-4">
            <div className="bg-green-100 p-4 rounded-full">
              <svg
                className="h-8 w-8 text-green-600"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 448 512"
              >
                <path
                  fill="currentColor"
                  d="M224 256A128 128 0 1 0 224 0a128 128 0 1 0 0 256zm-45.7 48C79.8 304 0 383.8 0 482.3C0 498.7 13.3 512 29.7 512l388.6 0c16.4 0 29.7-13.3 29.7-29.7C448 383.8 368.2 304 269.7 304l-91.4 0z"
                />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-semibold">Profile</h2>
              <p className="text-gray-600">Manage your account details.</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;