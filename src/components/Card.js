import React from 'react';
import { useLocalStorage } from '@uidotdev/usehooks';
import { Link } from 'react-router-dom';

function Card({ id, original_title, overview, poster_path, release_date, vote_count }) {
  const [wishlist, setWishlist] = useLocalStorage('wishlist', []);

  const handleAddToWishlist = () => {
    const movie = { id, original_title, overview, poster_path, release_date, vote_count };
    const movieExists = wishlist.some((item) => item.id === id);

    if (movieExists) {
      alert(`${original_title} is already in your wishlist.`);
    } else {
      setWishlist([...wishlist, movie]);
      alert(`${original_title} was added to your wishlist.`);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
      {/* Movie Poster */}
      <img
        src={
          poster_path == null
            ? 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMmyTPv4M5fFPvYLrMzMQcPD_VO34ByNjouQ&s'
            : `https://image.tmdb.org/t/p/w500${poster_path}`
        }
        alt={original_title}
        className="w-full h-64 object-cover"
      />

      {/* Movie Details */}
      <div className="p-4">
        <h2 className="text-xl font-semibold mb-2">{original_title}</h2>
        <p className="text-gray-600 text-sm mb-4">{overview.substring(0, 100)}...</p>
        <p className="text-gray-600 text-sm">Release Date: {release_date}</p>
        <p className="text-gray-600 text-sm">Price: ${(vote_count / 100).toFixed(2)}</p>

        {/* Buttons */}
        <div className="mt-4 flex justify-between items-center">
          <Link
            to={`/movie/${id}`}
            className="text-blue-600 hover:text-blue-700 underline"
          >
            See More
          </Link>

          {/* Wishlist Button */}
          <button
            onClick={handleAddToWishlist}
            className="text-red-500 hover:text-red-600 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Card;