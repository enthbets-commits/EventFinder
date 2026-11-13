import { Link } from 'react-router-dom';
import { useFavorites } from '../contexts/FavoritesContext';
import './EventCard.css';

function EventCard({ event }) {
  const venue = event._embedded?.venues?.[0];

  const {
    addFavorite,
    removeFavorite,
    isFavorite,
  } = useFavorites();

  const favorite = isFavorite(event.id);

  function handleFavoriteClick() {
    if (favorite) {
      removeFavorite(event.id);
    } else {
      addFavorite(event);
    }
  }

  return (
    <div className="event-card">
      <img
        src={event.images?.[0]?.url}
        alt={event.name}
        className="event-image"
      />

      <div className="event-info">
        <h3 className="event-title">{event.name}</h3>

        <p className="event-date">
          📅 {event.dates.start.localDate}
        </p>

        <p className="event-venue">
          📍 {venue?.name || 'Venue information unavailable'}
        </p>

        <Link to={`/events/${event.id}`} className="view-button">
          View Details
        </Link>

        <button
          onClick={handleFavoriteClick}
          className="favorite-button"
        >
          {favorite ? '❤️ Remove Favorite' : '🤍 Add to Favorites'}
        </button>
      </div>
    </div>
  );
}

export default EventCard;