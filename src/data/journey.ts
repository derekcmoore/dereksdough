import day01 from "../assets/photos/day-01.webp";
import day03 from "../assets/photos/day-03.webp";
import day05 from "../assets/photos/day-05.webp";
import day06 from "../assets/photos/jalapeno-loaf.webp";
import day10 from "../assets/photos/day-10.webp";
import day14 from "../assets/photos/day-14.webp";
import day17 from "../assets/photos/crackers-baked.webp";
import day21 from "../assets/photos/day-21.webp";
import day26 from "../assets/photos/blueberry-loaf.webp";
import day36 from "../assets/photos/hero-loaf.webp";

type JourneyBake = {
  day: number;
  date: string;
  photo: string;
  note: string;
  recipeSlug?: string;
};

export const journey: JourneyBake[] = [
  { day: 1, date: "Apr 11", photo: day01, note: "First loaf. A dark crust and one cross." },
  { day: 3, date: "Apr 13", photo: day03, note: "Lighter crust, tighter crumb." },
  { day: 5, date: "Apr 15", photo: day05, note: "First try at decorative scoring." },
  {
    day: 6,
    date: "Apr 16",
    photo: day06,
    note: "Jalapeño cheddar, the first loaf with something folded in.",
    recipeSlug: "jalapeno-cheddar",
  },
  { day: 10, date: "Apr 20", photo: day10, note: "Wheat stalk scoring and a darker bake." },
  { day: 14, date: "Apr 24", photo: day14, note: "A leaf pattern across the top." },
  {
    day: 17,
    date: "Apr 27",
    photo: day17,
    note: "Discard crackers, so the extra starter stops going in the trash.",
    recipeSlug: "discard-crackers",
  },
  { day: 21, date: "May 1", photo: day21, note: "Crosshatch scoring." },
  {
    day: 26,
    date: "May 6",
    photo: day26,
    note: "Blueberry. Purple all the way through.",
    recipeSlug: "blueberry-sourdough",
  },
  {
    day: 36,
    date: "May 16",
    photo: day36,
    note: "The best one yet: tall, open, and a big ear.",
    recipeSlug: "classic-sourdough",
  },
];
