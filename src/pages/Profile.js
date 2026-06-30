import { useLocalStorage } from '@uidotdev/usehooks';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Profile() {
  const [users, setUsers] = useLocalStorage('users', []);
  const [loggedInUser, setLoggedInUser] = useLocalStorage('user', {});
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to login if user is not logged in
    if (!loggedInUser.email) {
      navigate('/login');
    }
  }, [loggedInUser, navigate]);

  const handleUpdateProfile = (e) => {
    e.preventDefault();

    const data = new FormData(e.target);
    const username = data.get('username');
    const password = data.get('password');
    const passwordConfirmation = data.get('passwordConfirmation');

    // Validate password match
    if (password !== passwordConfirmation) {
      setError('Passwords must match!');
      return;
    }

    // Update user profile
    const updatedUsers = users.map((user) => {
      if (user.email === loggedInUser.email) {
        const updatedUser = { ...user, username, password };
        setLoggedInUser(updatedUser); // Update logged-in user in localStorage
        return updatedUser;
      }
      return user;
    });

    setUsers(updatedUsers); // Update users in localStorage
    setError('');
    alert('Profile updated successfully!');
    e.target.reset();
  };

  return (
    <div className="container mx-auto my-12 p-6 bg-gray-50 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold mb-8">Update Profile</h1>

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      {/* Profile Update Form */}
      <form onSubmit={handleUpdateProfile} className="max-w-2xl mx-auto">
        <div className="grid grid-cols-1 gap-6">
          {/* Username Field */}
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700">
              Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              defaultValue={loggedInUser.username}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          {/* Password Field */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          {/* Password Confirmation Field */}
          <div>
            <label
              htmlFor="passwordConfirmation"
              className="block text-sm font-medium text-gray-700"
            >
              Confirm Password
            </label>
            <input
              type="password"
              id="passwordConfirmation"
              name="passwordConfirmation"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-6">
          <button
            type="submit"
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Update Profile
          </button>
        </div>
      </form>
    </div>
  );
}

export default Profile;