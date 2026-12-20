// ✏️ EDIT EVERYTHING IN THIS FILE TO PERSONALISE THE SITE

export const CONFIG = {
  name: "Bianca",
  // Who is this from? Shown in the footer + gift card
  from: "Nash",
  nickname: "Bonita",

  // Birthday: month is 1-12, day is the day of month
  birthdayMonth: 1,
  birthdayDay: 22,

  // Shown inside the gift box when the birthday arrives 🎁
  giftTitle: "Happy Birthday, Bianca! 🎉",
  giftMessage:
    "Your gift is waiting for you — I hope this year brings you every finish line you're chasing, every long run that feels easy, and all the breakfasts after. Love you, twin! 💗",
  giftHint: "Message me and I'll tell you where to pick it up 😉",

  // Intro line on top
  tagline: "Something pink, yellow and very you is on its way.",

  // Photos in /public/media
  photos: [
    { src: "/media/photo-1.jpg", caption: "Race day, tutu on" },
    { src: "/media/photo-2.jpg", caption: "Pink & ready" },
    { src: "/media/photo-3.jpg", caption: "#CelebrateHer" },
    { src: "/media/photo-4.jpg", caption: "Fairy mode, half done" },
    { src: "/media/photo-5.jpg", caption: "Trail day, big smile" },
  ],

  video: { src: "/media/bianca.mp4", caption: "A little moment worth replaying" },
};

// Returns the next birthday date (local time, midnight).
// If today IS the birthday, that day still counts as "birthday".
export function getBirthdayInfo(now = new Date()) {
  const { birthdayMonth: m, birthdayDay: d } = CONFIG;
  const thisYear = new Date(now.getFullYear(), m - 1, d, 0, 0, 0);
  const endOfDay = new Date(now.getFullYear(), m - 1, d, 23, 59, 59);

  if (now >= thisYear && now <= endOfDay) {
    return { isBirthday: true, target: thisYear };
  }
  const target = now < thisYear ? thisYear : new Date(now.getFullYear() + 1, m - 1, d, 0, 0, 0);
  return { isBirthday: false, target };
}
