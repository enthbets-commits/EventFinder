import {
  describe,
  it,
  expect,
  vi,
  afterEach,
} from 'vitest';

import {
  getEvents,
  getEventById,
} from './ticketmaster';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('Ticketmaster API', () => {

  it('successfully retrieves events', async () => {
    const mockEvents = [
      { id: '1', name: 'Concert One' },
      { id: '2', name: 'Concert Two' },
    ];

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          _embedded: {
            events: mockEvents,
          },
        }),
      })
    );

    const events = await getEvents();

    expect(events).toEqual(mockEvents);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('returns an empty array when no events exist', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({}),
      })
    );

    const events = await getEvents();

    expect(events).toEqual([]);
  });

  it('handles API errors when retrieving events', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
      })
    );

    await expect(getEvents()).rejects.toThrow(
      'Failed to fetch events'
    );
  });

  it('successfully retrieves an individual event', async () => {
    const mockEvent = {
      id: '123',
      name: 'Test Concert',
    };

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockEvent,
      })
    );

    const event = await getEventById('123');

    expect(event).toEqual(mockEvent);
  });

  it('handles errors when retrieving event details', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
      })
    );

    await expect(getEventById('123')).rejects.toThrow(
      'Failed to fetch event details'
    );
  });

});