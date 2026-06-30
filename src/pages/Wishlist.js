import React from 'react';
import { useLocalStorage } from '@uidotdev/usehooks';
import { Link } from 'react-router-dom';

function Wishlist() {
  const [wishlist, setWishlist] = useLocalStorage('wishlist', []);

  const handleRemoveFromWishlist = (id) => {
    const updatedWishlist = wishlist.filter((item) => item.id !== id);
    setWishlist(updatedWishlist);
    alert('Movie removed from wishlist.');
  };

  return (
    <div className="container mx-auto my-12 p-6 bg-gray-50 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold mb-8">Your Wishlist</h1>
      {wishlist.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map((movie) => (
            <div
              key={movie.id}
              className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-4"
            >
              <img
                src={
                  movie.poster_path == null
                    ? 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMmyTPv4M5fFPvYLrMzMQcPD_VO34ByNjouQ&s'
                    : `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                }
                alt={movie.original_title}
                className="w-full h-auto rounded-lg"
              />
              <h2 className="text-xl font-semibold mt-4">{movie.original_title}</h2>
              <p className="text-gray-600 mt-2">{movie.overview.substring(0, 100)}...</p>
              <button
                onClick={() => handleRemoveFromWishlist(movie.id)}
                className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Remove from Wishlist
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-600 text-center">Your wishlist is empty.</p>
      )}
      <div className="mt-8">
        <Link
          to="/shop"
          className="text-blue-600 hover:text-blue-700 underline"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default Wishlist;