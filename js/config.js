/* ==========================================================================
   config.js  —  SAB kuch yahin se badlo (naam, date, venue, time, RSVP, music)
   --------------------------------------------------------------------------
   Is file ke alawa kisi aur file mein naam / date / venue ya text nahi hai.
   Save karo aur browser refresh karo.
   NOTE: Neeche ke saare naam, number aur venue DEMO (random) hain — apne daal do.
   ========================================================================== */
window.INVITE = {
  /* ---- Couple ---- */
  groom: "Ayaan",                         // chhota naam (main page par bade script mein)
  bride: "Inaya",
  groomFull: "Mohd. Ayaan Khan",
  groomParent: "S/o Janab Mohd. Imran Khan",
  brideFull: "Inaya Sheikh",
  brideParent: "D/o Janab Abdul Rasheed Sheikh",
  /* Intro seal ka monogram. Khali ("") chhodo to initials se "R & Z" ban jayega. */
  sealText: "",
  hashtag: "#AyaanWedsInaya",

  /* ---- Main event (countdown isi ka hota hai) ---- */
  eventName: "Walima Reception",
  date: "2027-02-20",                     // YYYY-MM-DD
  startTime: "20:00",                     // 24h HH:MM (countdown + calendar)
  utcOffset: "+05:30",                    // India
  timeText: "8:00 PM",

  /* ---- Venue ---- */
  venueName: "Gulmohar Palace Gardens",
  venueAddress: "VIP Road, Bhopal, Madhya Pradesh",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=VIP+Road+Bhopal",

  /* ---- Saare functions (jitne chahe add/remove karo) ---- */
  events: [
    { name: "Dawat-e-Walima", date: "2027-02-20", time: "8:00 PM", venue: "Gulmohar Palace Gardens, VIP Road, Bhopal", icon: "lantern" }
  ],

  /* ---- R.S.V.P. ---- */
  rsvp: {
    name: "Janab Mohd. Imran Khan",
    address: "H. No. 24, Near Moti Masjid, Shahjahanabad, Bhopal",
    countryCode: "+91",
    phones: ["9876543210", "9123456780"],
    whatsapp: "9876543210",               // WhatsApp button isi number par jayega ("" = button band)
    whatsappText: "Assalamu Alaikum! InshaAllah hum Ayaan & Inaya ke Walima mein zaroor shamil honge."
  },

  /* ---- Music ---- music.mp3 file index.html ke same folder mein rakho. Band karna ho to "" ---- */
  music: "music.mp3",
  musicVolume: 0.7,

  /* ---- Texts ---- */
  text: {
    pageTitle: "Ayaan & Inaya — Walima Invitation",
    invited: "You are cordially invited",
    tapToOpen: "Tap to open",
    eyebrow: "Walima Reception",
    bismillahEn: "In the name of Allah, the Most Gracious, the Most Merciful",
    inviteLead: "With the blessings of the Almighty and the love of our families, we request the honour of your gracious presence at the Walima of",
    groomLabel: "The Groom",
    brideLabel: "The Bride",
    saveTheDate: "Save the Date",
    scratchHint: "Scratch to reveal",
    days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds",
    countdownDone: "Alhamdulillah — the blessed day is here",
    eventsTitle: "Celebration",
    eventsLead: "Join us for the evening",
    venueTitle: "The Venue",
    labelDate: "Date", labelTime: "Time", labelVenue: "Venue",
    viewLocation: "Get Directions",
    addCalendar: "Add to Calendar",
    rsvpTitle: "R.S.V.P.",
    rsvpLead: "Kindly confirm your presence",
    whatsappLabel: "Confirm on WhatsApp",
    footerLine: "With love, prayers & blessings",
    musicOn: "Mute music", musicOff: "Play music"
  }
};
