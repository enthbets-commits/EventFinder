import { createContext, useContext, useState } from 'react';

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  function addFavorite(event) {
    setFavorites((currentFavorites) => {
      const alreadyExists = currentFavorites.some(
        (favorite) => favorite.id === event.id
      );

      if (alreadyExists) {
        return currentFavorites;
      }

      return [...currentFavorites, event];
    });
  }

  function removeFavorite(eventId) {
    setFavorites((currentFavorites) =>
      currentFavorites.filter((event) => event.id !== eventId)
    );
  }

  function isFavorite(eventId) {
    return favorites.some((event) => event.id === eventId);
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}