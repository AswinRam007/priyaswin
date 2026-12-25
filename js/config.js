/*
  ALL INVITE CONTENT LIVES HERE.
  Change names, times, links and contacts in this file only — the page reads everything from it.
  Times are India time (IST). Leave a link as null to show it as "pending".
*/
window.INVITE = {
  couple: {
    shortNames: "Shanmu & Aswin",
    bride: "Dr. Shanmugapriya",
    brideDegrees: "MBBS, MEM",
    groom: "Aswin Ramnath",
    groomDegrees: "BTech, MBA",
    hashtag: "#PriyasWin"
  },

  invocation: { tamil: "ஸ்ரீ வாசவி துணை", english: "Sri Vasavi Thunai" },
  datesLabel: "24 & 25 FEBRUARY 2027",

  intro: "We're counting the days. Come be part of the prayers, the feasting and the celebration — our families can't wait to welcome you.",

  // The countdown runs to the first event.
  countdownTo: "2027-02-24T10:00:00+05:30",

  // Paste the Google Apps Script web app URL here once it is deployed.
  // While empty, the RSVP form and blessings work in preview mode and save nothing.
  backendUrl: "https://script.google.com/macros/s/AKfycbyikGqUXZTT9HfltlPC4EWdo0hBXhPICUfNkgxSzy5x4iS0Y10i-KVFi00u3NGKkfLJ/exec",

  venues: [
    {
      id: "gobi",
      name: "Bhuvana Bhavanam",
      bannerName: "BHUVANA BHAVANAM · GOBICHETTIPALAYAM",
      bannerDate: "24 & 25 Feb",
      region: "Gobichettipalayam, Tamil Nadu",
      mapUrl: "https://www.google.com/maps/place/Bhuvana+Bhavanam/@11.4569667,77.4248104,17z/data=!3m1!4b1!4m6!3m5!1s0x3ba93da01cdb11d5:0x4ae057f342bdd422!8m2!3d11.4569667!4d77.4248104!16s%2Fg%2F1tk6yydr",
      hospitality: "Traditional meals served across both days",
      menus: [
        { label: "Day One Menu", menu: "d1" },
        { label: "Day Two Menu", menu: "d2" }
      ],
      days: [
        {
          label: "DAY ONE · WEDNESDAY 24 FEBRUARY",
          events: [
            { title: "Welcoming the Bridegroom", start: "2027-02-24T10:00", end: "2027-02-24T11:00", time: "10.00 am", attire: "Festive ethnic · the grand entrance" },
            { title: "Engagement Ceremony", start: "2027-02-24T11:00", end: "2027-02-24T12:30", time: "11.00 am", attire: "Festive ethnic · wear something that photographs well" },
            { title: "Reception & Dinner", start: "2027-02-24T18:00", end: "2027-02-24T21:30", time: "6.00 pm onwards", attire: "Evening elegance · the first party of many" }
          ]
        },
        {
          label: "DAY TWO · THURSDAY 25 FEBRUARY",
          events: [
            { title: "Muhurtham", kicker: "THE MAIN CEREMONY", main: true, start: "2027-02-25T10:30", end: "2027-02-25T11:30", time: "10.30 am – 11.30 am", attire: "Traditional silk · the one that counts" }
          ]
        }
      ],
      // Google Calendar can hold one entry per link, so it gets both days as one all-day entry.
      calendar: {
        title: "Shanmu & Aswin's Wedding",
        allDay: { start: "2027-02-24", endExclusive: "2027-02-26" }
      },
      streams: {
        title: "Watch days one & two",
        links: [
          { label: "Day one stream", url: null },
          { label: "Muhurtham stream", url: null }
        ]
      }
    },
    {
      id: "trichy",
      name: "S.R Kalyana Mahal",
      bannerName: "S.R KALYANA MAHAL · TRICHY",
      bannerDate: "7 March",
      region: "Tiruchirappalli, Tamil Nadu",
      mapUrl: "https://www.google.com/maps/place/S.R+Kalyana+Mahal+A%2FC/@10.8537713,78.6888557,17z/data=!3m1!4b1!4m6!3m5!1s0x3baaf5da455b3b33:0x503094ba6a5f426!8m2!3d10.8537713!4d78.6888557!16s%2Fg%2F1hdzy29zg",
      hospitality: "Meals through the day and a grand buffet dinner",
      menus: [{ label: "Reception Menu", menu: "r" }],
      days: [
        {
          label: "SUNDAY 7 MARCH 2027",
          events: [
            { title: "Wedding Reception", start: "2027-03-07T18:30", end: "2027-03-07T22:00", time: "6.30 pm onwards", attire: "Festive attire · one last excuse to dress up" }
          ]
        }
      ],
      calendar: { title: "Shanmu & Aswin's Wedding Reception" },
      streams: {
        title: "Watch the reception",
        links: [{ label: "Stream", url: null }]
      }
    }
  ],

  contacts: {
    enabled: true,
    title: "Any Questions?",
    subtitle: "Happy to help with anything you need",
    groups: [
      {
        title: "Gobichettipalayam",
        note: "24 & 25 Feb · Engagement & Muhurtham",
        people: [
          { name: "Mr. GD Ramalingam", relation: "Uncle of the bride", phone: "+919344557557", display: "+91 93445 57557" },
          { name: "Mr. Badri Ganesh", relation: "Uncle of the bride", phone: "+919626959063", display: "+91 96269 59063" }
        ]
      },
      {
        title: "Trichy",
        note: "7 March · Wedding Reception",
        people: [
          { name: "Mr. Baskaran", relation: "Father of the groom", phone: "+919442827650", display: "+91 94428 27650" }
        ]
      }
    ]
  },

  rsvp: {
    options: [
      { value: "all", label: "Attending all functions", tag: "ALL FUNCTIONS" },
      { value: "gobi", label: "Gobichettipalayam only · 24 & 25 Feb", tag: "GOBI ONLY" },
      { value: "trichy", label: "Trichy reception only · 7 Mar", tag: "TRICHY ONLY" },
      { value: "afar", label: "Blessings from afar", tag: "FROM AFAR" }
    ]
  }
};
