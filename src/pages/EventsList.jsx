import { useState, useEffect } from 'react';
import EventCard from '../components/EventCard';
import { getEvents } from '../services/ticketmaster';
import './EventsList.css';

function EventsList() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError('');

      const data = await getEvents();
      setEvents(data);
    } catch (error) {
      console.error('Error fetching events:', error);
      setError('Unable to load events. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading events...</div>;
  }

  if (error) {
    return (
      <div className="events-page">
        <h1>Upcoming Events</h1>
        <p className="error-message">{error}</p>

        <button onClick={fetchEvents}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="events-page">
      <div className="page-header">
        <h1>Upcoming Events</h1>
        <p>Showing {events.length} events in New York</p>
      </div>

      <div className="events-container">
        <aside className="sidebar">
          <div className="filter-section">
            <h2>Filters</h2>
            <p className="filter-note">Category filters coming soon!</p>
          </div>
        </aside>

        <main className="events-grid">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </main>
      </div>
    </div>
  );
}

export default EventsList;