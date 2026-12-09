// Edit this file only: every name, date and venue on the card comes from here.
export const wedding = {
  groom: "Akash",
  bride: "Drashti",
  heroDate: "14 February 2027, Surat",
  shloka: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
  invite:
    "With immense joy, the Pathak family invites you and your family to celebrate the wedding of their beloved son",
  groomParents: "S/o Shri Rajmani Pathak & Smt. Ambika Pathak",
  brideParents: "D/o Shri Ramesh Shah & Smt. Meena Shah",
  date: "2027-02-14T18:00:00+05:30", // countdown target
  // Photos: put files in /public/images and write the path, e.g. "/images/groom.jpg". Empty = elegant placeholder.
  groomPhoto: "",
  bridePhoto: "",
  gallery: [], // e.g. ["/images/1.jpg", "/images/2.jpg"]
  music: "/music.mp3", // put your file at /public/music.mp3
  events: [
    { icon: "🌼", name: "Haldi & Mehendi", when: "12 February 2027, Friday", time: "4 PM onwards", place: "Surat, Gujarat" },
    { icon: "🎶", name: "Sangeet Night", when: "13 February 2027, Saturday", time: "7 PM onwards", place: "Surat, Gujarat" },
    { icon: "🔥", name: "Wedding", when: "14 February 2027, Sunday", time: "6 PM onwards", place: "Surat, Gujarat" },
    { icon: "🥂", name: "Reception", when: "15 February 2027, Monday", time: "8 PM onwards", place: "Surat, Gujarat" },
  ],
  venue: {
    name: "Your Venue Name",
    address: "Street, Area, Surat, Gujarat",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=21.1702,72.8311",
  },
  whatsapp: "919999999999", // RSVP goes to this number (country code + number)
};
