import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useLocalStorage } from '@uidotdev/usehooks';

function Movie() {
  const [cart, setCart] = useLocalStorage('cart', []);
  const [wishlist, setWishlist] = useLocalStorage('wishlist', []); // Wishlist state
  const [movie, setMovie] = useState();
  const [qty, setQty] = useState(1);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(
        `https://api.themoviedb.org/3/movie/${id}?api_key=3e52e2f5350ae60de5e2fc58e818d2a0`
      )
      .then((response) => {
        console.log(response);
        if (response.status === 200) {
          setMovie(response.data);
        }
      })
      .catch((error) => {
        navigate('/shop');
      });
  }, [id, navigate]);

  const handleAddToCart = (e) => {
    e.preventDefault();

    if (cart.length > 0) {
      const movie_exists = cart.filter((item) => item.id == movie.id).length;

      if (movie_exists) {
        setCart([
          ...cart.map((item) => {
            if (item.id == movie.id) {
              return { ...item, qty: item.qty + qty };
            } else {
              return { ...item };
            }
          }),
        ]);
      } else {
        setCart([...cart, { ...movie, qty: qty }]);
      }
    } else {
      setCart([{ ...movie, qty: qty }]);
    }

    alert(`${movie.original_title} was added to cart`);
  };

  const handleAddToWishlist = () => {
    const movieExists = wishlist.some((item) => item.id === movie.id);

    if (movieExists) {
      alert(`${movie.original_title} is already in your wishlist.`);
    } else {
      setWishlist([...wishlist, movie]);
      alert(`${movie.original_title} was added to your wishlist.`);
    }
  };

  return (
    <div className="container mx-auto my-12">
      {movie && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Movie Poster */}
          <img
            src={
              movie.poster_path == null
                ? 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMmyTPv4M5fFPvYLrMzMQcPD_VO34ByNjouQ&s'
                : `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            }
            alt={movie.original_title}
            className="w-full h-auto rounded-lg shadow-md"
          />

          {/* Movie Details */}
          <div>
            <h1 className="text-2xl uppercase font-bold">{movie.original_title}</h1>
            <p className="my-6 text-gray-700">{movie.overview}</p>
            <p className="my-6 text-gray-700">
              Release date: {movie.release_date}
            </p>
            <hr className="my-6" />

            {/* Price and Add to Cart */}
            <div className="mt-6 flex gap-6 items-center">
              <h3 className="text-2xl text-red-300">Price: ${movie.vote_count / 100}</h3>
              <form onSubmit={handleAddToCart} className="flex gap-4 items-center">
                <input
                  type="number"
                  className="px-4 py-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring"
                  value={qty}
                  onChange={(e) => setQty(parseInt(e.target.value))}
                  min={1}
                />
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Add to cart
                </button>
              </form>
            </div>

            {/* Add to Wishlist Button */}
            <div className="mt-6">
              <button
                onClick={handleAddToWishlist}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                Add to Wishlist
              </button>
            </div>

            {/* Link to Wishlist Page */}
            <div className="mt-6">
              <Link
                to="/wishlist"
                className="text-blue-600 hover:text-blue-700 underline"
              >
                View Wishlist
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Movie;