// One WhatsApp number for every call to action. Digits only, international format.
export const WA_NUMBER = "919172712982"
export const wa = (text: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`
export const WA_GENERAL = "Hello Darjeeling Tours, I’d like help planning a trip to Northeast India. Could you suggest an itinerary?"
