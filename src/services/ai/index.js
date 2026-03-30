/**
 * AI service placeholder.
 *
 * Swap the mock implementations here for real API calls (Claude, OpenAI, Gemini, etc.)
 * when the AI features are introduced in Features 8 and 12.
 */

/**
 * Generate a day-by-day itinerary for a trip.
 *
 * @param {object} tripContext - Destination, dates, interests, pace, budget, travelers
 * @returns {Promise<object>} Structured itinerary (days + activities)
 */
export async function generateItinerary(_tripContext) {
  throw new Error('generateItinerary: not implemented yet — wire up a real AI provider in Feature 8.')
}

/**
 * Send a chat message to the trip-scoped AI assistant.
 *
 * @param {Array<{role: string, text: string}>} messages - Conversation history
 * @param {object} tripContext - Active trip details for grounding the assistant
 * @returns {Promise<string>} Assistant reply text
 */
export async function sendChatMessage(_messages, _tripContext) {
  throw new Error('sendChatMessage: not implemented yet — wire up a real AI provider in Feature 12.')
}
