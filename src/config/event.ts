export const event = {
  couple: {
    bride: "Shreya",
    groom: "Kratarth",
    short: "Kratarth & Shreya",
  },
  title: "The Beginning of Forever",
  type: "The Engagement Ceremony",
  date: {
    iso: "2027-02-26",
    display: "26 February 2027",
  },
  venue: {
    name: "Bikaner Express Hotel",
    address: "Bikaner Express Hotel, Awas Vikas Colony, Mainpuri",
    time: "12 PM onwards",
    city: "Mainpuri",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Bikaner+Express+Hotel,+Awas+Vikas+Colony,+Mainpuri",
  },
  copy: {
    auspicious: "॥ श्री गणेशाय नमः ॥",
    invitationEn:
      "With the blessings of our families, we joyfully invite you to celebrate the beginning of a beautiful new chapter in the lives of Kratarth and Shreya.",
    invitationHi:
      "परिवारजनों के स्नेह एवं आशीर्वाद के साथ, शुभ सगाई समारोह के इस मंगल अवसर पर आपकी उपस्थिति सादर आमंत्रित है।",
    closingEn:
      "Your presence, blessings and good wishes will make our celebration even more special.",
    closingHi: "आपका स्नेह और आशीर्वाद हमारे लिए अनमोल है।",
  },
} as const;

export const eventDate = new Date(`${event.date.iso}T12:00:00`);
export const weekday = new Intl.DateTimeFormat("en", { weekday: "long" }).format(eventDate);
