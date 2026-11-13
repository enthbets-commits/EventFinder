import EventCard from '../components/EventCard';
import { useFavorites } from '../contexts/FavoritesContext';

function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div className="page">
      <h1>My Favorite Events</h1>

      {favorites.length === 0 ? (
        <p>You haven't saved any favorite events yet.</p>
      ) : (
        <div className="events-grid">
          {favorites.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;