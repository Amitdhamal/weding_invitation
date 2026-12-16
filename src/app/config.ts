// ✏️ EDIT THIS FILE to personalise the invitation.
const createEvent = (
  name: string,
  en: string,
  date: string,
  startTime: string,
  endTime: string,
  startAt: string,
  endAt: string,
  image: string,
) => ({
  name,
  en,
  startTime,
  endTime,
  startAt,
  endAt,
  when: `${date}, ${startTime}`,
  image,
});

export const WEDDING = {
  header: 'शुभविवाह आमंत्रण पत्रिका',
  groom: 'रोहन',
  bride: 'तनुजा',
  groomEn: 'Rohan',
  brideEn: 'Tanuja',
  groomParents: 'कै. राजेंद्र बाजीराव यादव',
  brideParents: 'सौ. उज्ज्वला व श्री. राजेंद्र एकनाथ तळेकर',
  date: '2027-02-28T16:26:00+05:30',       // Muhurat date & time
  end_date: '2027-02-28T17:00:00+05:30',       // Muhurat date & time
  groomInfo: {
    photo: './assets/photos/people/groom.jpeg',
    // photo: 'assets/people/groom.jpg',
    grandparents: 'कै. बाजीराव धोंडिबा यादव यांचा नातू',
    parents: 'श्रीमती विजया व कै. राजेंद्र बाजीराव यादव यांचे सुपुत्र',
    education: 'बी.ई. (संगणक अभियांत्रिकी)',
    profession: 'मुंबई पोलीस, मुंबई',
    about: 'शांत, मनमिळावू आणि कुटुंबवत्सल. प्रवास, क्रिकेट आणि संगीताची आवड.',
    address: 'मु. केसुर्डी, पो. नायगाव, ता. खंडाळा, जि. सातारा.',
  },
  brideInfo: {
    photo: './assets/photos/people/bride.jpg',
    grandparents: 'कै. एकनाथ श्रीपती तळेकर पाटील यांची नात',
    parents: 'सौ. उज्ज्वला व श्री. राजेंद्र एकनाथ तळेकर पाटील यांची द्वितीय कन्या',
    education: 'एम.कॉम.',
    profession: 'अकाउंटंट, पुणे',
    about: 'हसतमुख, जिद्दी आणि कलाप्रेमी. चित्रकला, नृत्य आणि वाचनाची आवड.',
    address: 'मु. पो. विंग, ता. खंडाळा, जि. सातारा.',
  },
  credit: { textLine2: `© ${new Date().getFullYear()} All rights reserved.`, textLine1: 'Designed with ❤️ by', name: 'GuruWebs', url: 'https://guruwebs.netlify.app/' },  // add a website link in url to make the name clickable
  venue: 'विराज मल्टीपर्पज हॉल',
  address: 'मु. पो. पारगांव , तालुका खंडाळा , जिल्हा सातारा . बेंगलोर हायवे शेजारी',
  mapLink: 'https://maps.app.goo.gl/CyTvsHJmjzoB4vmM9',  // paste your Google Maps link
  liveStreamUrl: '', // Optional YouTube video/live URL (watch, live, youtu.be, or embed); blank shows a placeholder.
  rsvpWhatsApp: '918379993629',              // country code + number, no +
  contactPeople: [
    { name: 'श्री. गणेश दत्ताराम तळेकर (पाटील).', phone: '9004221059', iswhatapp: true },
    { name: 'श्री. सागर रामचंद्र तळेकर (पाटील).', phone: '9096865083', iswhatapp: true },
    { name: 'कु. श्रीनिवास (गोविंद) राजेंद्र तळेकर (पाटील).', phone: '7709325269', iswhatapp: true },
    // { name: 'श्री. राजेंद्र एकनाथ तळेकर.', phone: '8379993629', iswhatapp: true },
  ],
  events: [
    // createEvent('उटणे कार्यक्रम', 'Utane', '२७ फेब्रुवारी', 'सायं ६:००', 'सायं ७:००', '2027-02-27T18:00:00+05:30', '2027-02-27T19:00:00+05:30', './assets/icons/utane.png'),
    createEvent('सुपारी साखरपुडा', 'Engagement', '२८ फेब्रुवारी', 'सकाळी ११:००', 'दुपारी १२:३०', '2027-02-28T11:00:00+05:30', '2027-02-28T12:30:00+05:30', './assets/icons/betel-nut.svg'),
    createEvent('हळदी समारंभ', 'Haldi ceremony', '२८ फेब्रुवारी', 'दुपारी १:००', 'दुपारी २:३०', '2027-02-28T13:00:00+05:30', '2027-02-28T14:30:00+05:30', './assets/icons/haldi.png'),
    createEvent('स्नेहभोजन', 'Bhojan Samarambha', '२८ फेब्रुवारी', 'दुपारी १२:००', 'दुपारी ३:००', '2027-02-28T12:00:00+05:30', '2027-02-28T15:00:00+05:30', './assets/icons/thali.png'),
    createEvent('लग्न ', 'Muhurat', '२८ फेब्रुवारी', 'सायं ४:२६', 'सायं ५:००', '2027-02-28T16:26:00+05:30', '2027-02-28T17:00:00+05:30', './assets/icons/muhurta.png'),
    // { name: 'स्वागत समारंभ', en: 'Reception', when: '१४ फेब्रुवारी, सायं ७:००' },
  ],
  // Add photos and videos to the matching story book below.
  feather: 'assets/feather.png',   // your peacock feather image (see src/assets/README.txt)
  heroImage: '', // Optional separate hero background; do not use a gallery photo.
  albums: [
    {
      title: 'कुंकू कार्यक्रम',
      subtitle: 'Kunku ceremony',
      photos: ['./assets/photos/Kun_1.jpeg', './assets/photos/Kun_2.jpeg', './assets/photos/Kun_3.jpeg', './assets/photos/Kun_4.jpeg', './assets/photos/Kun_5.jpeg', './assets/photos/Kun_6.jpeg', './assets/photos/Kun_7.jpeg','./assets/photos/Kun_8.jpeg', './assets/photos/Kun_9.jpeg', './assets/photos/Kun_10.jpeg'],
      videos: ['./assets/videos/engagement_1_vid_1.mp4'],
      isNewasset: true,  // optional; shows a "New" badge on the book
    },
    // {
    //   title: 'प्री-वेडिंग शूट',
    //   subtitle: 'Pre-wedding shoot',
    //   photos: [],
    //   videos: [],
    //   isNewasset: false,
    // },
     {
      title: 'केळवण',
      subtitle: 'Pre-wedding feast',
      photos: [],
      videos: [],
      isNewasset: false,
    },
    {
      title: 'घाणा व मुहूर्तवेढ',
      subtitle: 'Bangles ceremony',
      photos: [],
      videos: [],
      isNewasset: false,
    },
    {
      title: 'मेहंदी',
      subtitle: 'Mehndi ceremony',
      photos: [],
      videos: [],
      isNewasset: false,
    }
  ],
};
