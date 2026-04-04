/**
 * Travel preference select-option arrays.
 *
 * Each export is an array of { value, label } objects consumed by
 * <FormSelect> in ProfilePage and future trip-creation forms.
 */

export const BUDGET_STYLE_OPTIONS = [
  { value: '', label: 'Select budget style…' },
  { value: 'backpacker', label: '🎒  Backpacker — keep it cheap' },
  { value: 'budget', label: '💰  Budget — affordable comfort' },
  { value: 'mid-range', label: '🏨  Mid-range — solid quality' },
  { value: 'luxury', label: '✨  Luxury — go all out' },
  { value: 'ultra-luxury', label: '💎  Ultra-luxury — money is no object' },
]

export const TRIP_TYPE_OPTIONS = [
  { value: '', label: 'Select trip type…' },
  { value: 'adventure', label: '🧗  Adventure' },
  { value: 'beach', label: '🏖️  Beach & relaxation' },
  { value: 'city-break', label: '🏙️  City break' },
  { value: 'cultural', label: '🎭  Cultural & historical' },
  { value: 'food-wine', label: '🍷  Food & wine' },
  { value: 'nature', label: '🌿  Nature & wildlife' },
  { value: 'road-trip', label: '🚗  Road trip' },
  { value: 'wellness', label: '🧘  Wellness & spa' },
  { value: 'family', label: '👨‍👩‍👧  Family-friendly' },
  { value: 'solo', label: '🎒  Solo exploration' },
]

export const PACE_OPTIONS = [
  { value: '', label: 'Select preferred pace…' },
  { value: 'slow', label: '🐢  Slow — savour every moment' },
  { value: 'moderate', label: '🚶  Moderate — balanced schedule' },
  { value: 'fast', label: '⚡  Fast — pack everything in' },
]

export const TRANSPORT_PREFERENCE_OPTIONS = [
  { value: '', label: 'Select transport preference…' },
  { value: 'public', label: '🚌  Public transport' },
  { value: 'rental-car', label: '🚗  Rental car' },
  { value: 'taxi-rideshare', label: '🚕  Taxi / ride-share' },
  { value: 'cycling', label: '🚲  Cycling' },
  { value: 'walking', label: '🚶  Walking (when possible)' },
  { value: 'mixed', label: '🔀  Mixed — whatever fits' },
]
