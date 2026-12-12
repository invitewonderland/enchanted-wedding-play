/*  ENCHANTED — EVENT DETAILS
    Edit the text between the quotes, save, and refresh. No rebuild needed.
    Anything left empty ("") is shown to guests as "to be announced" and the
    matching button stays switched off. Nothing is ever invented for you.      */
window.ENCHANTED_CONFIG = {
  couple: {
    bride: "Isabella",                 // e.g. "Aanya"
    groom: "Alexander",                 // e.g. "Rehan"
    families: ""               // optional, e.g. "Together with the Sharma and Khan families"
  },
  event: {
    start: "2026-12-27T19:00:00+05:30",                 // ISO date-time WITH offset, e.g. "2027-01-16T19:00:00+05:30"
    end: "2026-12-27T23:00:00+05:30",                   // optional, same format (defaults to start + 4 hours)
    dateText: "",              // optional override of how the date reads
    timeText: "",              // optional override of how the time reads
    venue: "The Crystal Palace",                 // venue name
    address: "Winter Wonderland Estate, Shimla, Himachal Pradesh, India",               // full postal address
    mapUrl: "",                // optional exact map link; otherwise built from venue + address
    dressCode: ""              // optional
  },
  rsvp: {
    url: "",                   // a form link (https://…)
    whatsapp: "",              // digits with country code, e.g. "919800000000"
    email: "rsvp@example.com",
    by: "23 December 2026"                     // e.g. "5 January"
  },
  wish: {
    endpoint: "",              // https URL that accepts a JSON POST {name, wish}. Empty = symbolic lantern.
    destination: ""            // who receives it, shown to guests, e.g. "the couple's private guestbook"
  },
  brand: {
    url: "",                   // Invite Wonderland website
    instagram: ""              // full profile URL
  },
  media: {
    couple: "media/couple.jpg",
    introVideo: "media/intro.mp4",            // e.g. "media/intro.mp4"  (Veo clip 1, <= 10 s)
    danceVideo: "media/dance.mp4",            // e.g. "media/dance.mp4"  (Veo clip 2, <= 10 s)
    memories: [
      { src: "media/m1.jpg", caption: "Side by side" },
      { src: "media/m2.jpg", caption: "Hand in hand" },
      { src: "media/m3.jpg", caption: "Heart to heart" },
      { src: "media/m4.jpg", caption: "Her quiet smile" }
    ]
  },
  edition: "winter",           // "winter" (Christmas) or "classic" (year-round: no festive ornaments or sleigh bells)
  publicUrl: ""                // address where the invitation is hosted (used for sharing)
};
