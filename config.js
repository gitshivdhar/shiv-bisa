/**
 * Wedding Invitation Configuration
 * -------------------------------------------------------------
 * Edit the values below to update couple details, event timings,
 * venue address, and Google Maps link.
 */
window.INVITE_CONFIG = {
  couple: {
    bride: "Shivdhar Das",
    groom: "Bisakha Chowdhury",
    monogram: "S & B",
    hashtag: "#ShivdharWedsBisakha",
    blessingLine: "॥ श्री गणेशाय नमः ॥",
    introText: "Together with our families, we joyfully invite you to celebrate the union of"
  },
  datesSummary: "21 – 23 April 2027",
  // ISO timestamp used for the live countdown (YYYY-MM-DDTHH:MM:SS+05:30)
  weddingIsoDate: "2027-04-23T19:00:00+05:30",
  heroPortrait: {
    src: "brideGroom/pic2.jpeg",
    alt: "Shivdhar Das and Bisakha Chowdhury smiling together",
    zoom: 1.32,
    origin: "53% 21%"
  },
  couplePhotos: [
    {
      src: "brideGroom/pic3.jpeg",
      caption: "Festive Hues & Forever",
      alt: "Couple dressed in traditional festive attire celebrating together",
      featured: true,
      objectPosition: "48% 22%",
      zoom: 1.28,
      origin: "48% 22%"
    },
    {
      src: "brideGroom/pic2.jpeg",
      caption: "Side by Side",
      alt: "Couple smiling closely in an evening portrait",
      featured: false,
      objectPosition: "53% 20%",
      zoom: 1.34,
      origin: "53% 21%"
    },
    {
      src: "brideGroom/pic1.jpeg",
      caption: "Promises for a Lifetime",
      alt: "Playful couple portrait holding pinky fingers",
      featured: false,
      objectPosition: "47% 54%",
      zoom: 1.16,
      origin: "47% 54%"
    }
  ],
  venue: {
    name: "The Royal Heritage Courtyard",
    addressLine1: "Grand Celebration Lawn & Mandap",
    city: "Update City & Address in config.js",
    mapsUrl: "https://maps.google.com/?q=India",
    hospitalityNote: "Valet parking and guest welcome refreshments will be available at the main gate."
  },
  events: [
    {
      id: "haldi",
      title: "Haldi Ceremony",
      subtitle: "Rays of Turmeric & Joy",
      dateDisplay: "Wednesday, 21 April 2027",
      timeDisplay: "10:30 AM Onwards",
      isoStart: "2027-04-21T10:30:00+05:30",
      isoEnd: "2027-04-21T14:00:00+05:30",
      venue: "Courtyard Poolside Lawn",
      dressCode: "Shades of Yellow, Marigold & Ivory",
      theme: "haldi",
      image: "images/haldi.jpg",
      imageAlt: "Brass urli bowl filled with golden turmeric paste and marigold petals in a sunlit courtyard",
      description: "An afternoon of turmeric blessings, floral showers, folk melodies, and joyful beginnings."
    },
    {
      id: "mehandi",
      title: "Mehandi & Sangeet",
      subtitle: "Henna, Music & Celebration",
      dateDisplay: "Thursday, 22 April 2027",
      timeDisplay: "4:00 PM Onwards",
      isoStart: "2027-04-22T16:00:00+05:30",
      isoEnd: "2027-04-22T22:30:00+05:30",
      venue: "Garden Pavilion",
      dressCode: "Mehendi Green, Emerald & Festive Pastels",
      theme: "mehandi",
      image: "images/mehandi.jpg",
      imageAlt: "Traditional bridal henna patterns adorned with gold and emerald bangles beside brass lanterns",
      description: "Intricate henna artistry followed by an evening of dance, music, and warm celebration."
    },
    {
      id: "wedding",
      title: "Shubh Vivah",
      subtitle: "The Sacred Wedding Ceremony",
      dateDisplay: "Friday, 23 April 2027",
      timeDisplay: "7:00 PM Onwards",
      isoStart: "2027-04-23T19:00:00+05:30",
      isoEnd: "2027-04-24T00:30:00+05:30",
      venue: "The Grand Mandap Hall",
      dressCode: "Traditional Crimson, Gold & Silk Attire",
      theme: "wedding",
      image: "images/wedding.jpg",
      imageAlt: "Grand floral wedding mandap with crimson roses, jasmine strings, and ceremonial varmala garlands",
      description: "Join us as we take our sacred vows beneath the mandap, followed by wedding feast & blessings."
    }
  ]
};
