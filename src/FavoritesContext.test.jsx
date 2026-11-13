import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import {
  FavoritesProvider,
  useFavorites,
} from './contexts/FavoritesContext';

function TestComponent() {
  const {
    favorites,
    addFavorite,
    removeFavorite,
  } = useFavorites();

  const testEvent = {
    id: 'test-event-1',
    name: 'Test Concert',
  };

  return (
    <div>
      <p>Favorites: {favorites.length}</p>

      <button onClick={() => addFavorite(testEvent)}>
        Add Favorite
      </button>

      <button onClick={() => removeFavorite(testEvent.id)}>
        Remove Favorite
      </button>
    </div>
  );
}

describe('FavoritesContext', () => {
  it('adds and removes a favorite event', () => {
    render(
      <FavoritesProvider>
        <TestComponent />
      </FavoritesProvider>
    );

    expect(screen.getByText('Favorites: 0')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Add Favorite'));
    expect(screen.getByText('Favorites: 1')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Remove Favorite'));
    expect(screen.getByText('Favorites: 0')).toBeInTheDocument();
  });
});