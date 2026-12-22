/*
 * Every piece of wedding content lives in this file.
 *
 * Sample details for a portfolio example. Names, dates, places and numbers
 * are fictional.
 */

export const couple = {
  groom: 'Arjun',
  bride: 'Ananya',
};

/* The order the names are shown in, as on the printed card. */
export const coupleNames = [couple.groom, couple.bride];

export const weddingDate = {
  /* Muhurtham: between 11:00 and 11:30 AM, Indian Standard Time (+05:30). */
  start: '2027-03-13T11:00:00+05:30',
  end: '2027-03-13T11:30:00+05:30',
  day: '13',
  monthYear: 'March 2027',
  weekday: 'Saturday',
  timeRange: 'Muhurtham 11:00 – 11:30 AM',
  malayalamDate: '1202 Kumbham 29',
  countdownLabel: 'Thalikettu in',
};

export const families = {
  invitationLine:
    'With the blessings of the Almighty and our elders, we joyfully invite you and your family to the wedding of',
  groom: {
    relation: 'S/o',
    parents: 'Gopalan & Saraswathi (Late)',
    address: 'Puthenveedu, Thalassery',
  },
  bride: {
    relation: 'D/o',
    parents: 'Krishnakumar (Babu) & Latha',
    address: 'Ambalathara, Alappuzha',
  },
  closingLine: 'Your presence and blessings will make our day complete.',
};

export const divineUnion = {
  title: 'A Divine Union',
  paragraphs: [
    'Like Shiva and Parvathi, whose bond is the very image of devotion, two hearts now come together in love, trust and lifelong companionship.',
    'As we take our first steps as one, we seek your blessings to light the path ahead of us, today and always.',
  ],
};

/*
 * `mapsQuery` is what "Get Directions" searches for on Google Maps.
 * The printed card carries a QR code for the location; if you have that link,
 * put it in `mapsUrl` and it will be used instead.
 */
export const events = [
  {
    id: 'thalikettu',
    name: 'Thalikettu',
    date: 'Saturday, 13 March 2027',
    time: 'Muhurtham between 11:00 and 11:30 AM',
    venue: 'Lakshmi Auditorium, Guruvayur',
    mapsQuery: 'Lakshmi Auditorium, Guruvayur, Kerala',
    mapsUrl: null,
  },
  {
    id: 'reception',
    name: 'Reception',
    date: 'Saturday, 13 March 2027',
    time: '5:00 PM to 10:00 PM',
    venue: 'At our home — Puthenveedu, Thalassery',
    mapsQuery: 'Thalassery, Kannur, Kerala',
    mapsUrl: null,
  },
];

/* The calendar entry created by the two "Add to … Calendar" buttons. */
export const calendarEvent = {
  title: `${couple.groom} & ${couple.bride} — Wedding`,
  description: `Thalikettu of ${couple.groom} and ${couple.bride}. Muhurtham between 11:00 and 11:30 AM. Reception from 5:00 PM to 10:00 PM at Puthenveedu, Thalassery.`,
  location: events[0].venue,
  start: weddingDate.start,
  end: weddingDate.end,
};

export const wishes = {
  intro: 'A few words from you would mean the world to us. Share your blessings and wishes here.',
  listIntro: 'With gratitude for every blessing sent our way.',
  emptyMessage: 'Be the first to send your wishes to the couple.',
  /*
   * "Send Wish" opens WhatsApp with the guest's name and wish ready to send to
   * this number. Country code first, digits only — no +, spaces or dashes.
   */
  whatsappNumber: '918590003412',
  /* Messages shown before any guest has written. Leave empty to start with none. */
  samples: [],
  /* Optional: a URL that accepts a JSON POST. When null, wishes are kept in this browser only. */
  endpoint: null,
};

export const thankYou = {
  message: 'Thank you for being a part of our story. Your love and blessings make this beginning all the more beautiful.',
  hostsLabel: 'With love,',
  hosts: 'The families of Arjun & Ananya',
  contactLabel: 'For any assistance',
  phones: ['8590003412'],
};

export const share = {
  title: `${couple.groom} & ${couple.bride} — Wedding Invitation`,
  text: `You are warmly invited to the wedding of ${couple.groom} and ${couple.bride} on Saturday, 13 March 2027.`,
};

/*
 * The QR code on the Warm Wishes page, for the wedding photographs.
 *
 * TODO before sharing the site: put the shared album address in `url`
 * (Google Photos, Google Drive, the photographer's gallery…).
 * While it is null the code is only a stand-in that points back at this
 * invitation, so guests scanning it would simply reopen this page.
 */
export const photoAlbum = {
  title: 'Wedding Memories',
  description:
    'Scan the code to view and download the photographs from our wedding day, all in one place.',
  url: null,
  buttonLabel: 'Open the album',
};

/*
 * Background music: save the song as public/music.mp3 and it plays from the
 * moment "Tap to open" is pressed (browsers do not allow sound before a tap).
 * To use another file name, change it here. Set src to null for no music.
 */
export const music = {
  src: `${import.meta.env.BASE_URL}music.mp3`,
  volume: 0.5,
};
