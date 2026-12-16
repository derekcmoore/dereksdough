import heroLoaf from "../assets/photos/hero-loaf.webp";
import classicCrumb from "../assets/photos/classic-crumb.webp";
import blueberryLoaf from "../assets/photos/blueberry-loaf.webp";
import blueberryCrumb from "../assets/photos/blueberry-crumb.webp";
import jalapenoLoaf from "../assets/photos/jalapeno-loaf.webp";
import jalapenoCrumb from "../assets/photos/jalapeno-crumb.webp";
import crackersBaked from "../assets/photos/crackers-baked.webp";
import crackersSnap from "../assets/photos/crackers-snap.webp";
import stepFolds from "../assets/photos/step-folds.webp";
import stepShaping from "../assets/photos/step-shaping.webp";
import stepBanneton from "../assets/photos/step-banneton.webp";
import stepScoring from "../assets/photos/step-scoring.webp";
import stepLamination from "../assets/photos/step-lamination.webp";

type Photo = { src: string; alt: string };

type Ingredient = {
  name: string;
  grams: number;
  note?: string;
  /** Counts toward total flour for baker's percentages. */
  flour?: boolean;
};

type Step = {
  title: string;
  body: string;
  time?: string;
  photo?: Photo;
};

export type Recipe = {
  slug: string;
  name: string;
  summary: string;
  photo: Photo;
  crumb: Photo;
  makes: { count: number; unit: string; plural: string };
  totalTime: string;
  handsOn: string;
  showBakersPercent: boolean;
  ingredients: Ingredient[];
  steps: Step[];
  notes: string[];
};

const bannetonPhoto: Photo = {
  src: stepBanneton,
  alt: "A floured banneton flipped over onto the board",
};

export const recipes: Recipe[] = [
  {
    slug: "classic-sourdough",
    name: "Classic sourdough",
    summary:
      "The everyday loaf. Mostly bread flour with a little whole wheat, a long cold proof, and a very hot Dutch oven.",
    photo: { src: heroLoaf, alt: "Round sourdough loaf with a tall ear and leaf scoring" },
    crumb: { src: classicCrumb, alt: "Classic sourdough cut in half, showing an open crumb" },
    makes: { count: 1, unit: "loaf", plural: "loaves" },
    totalTime: "About 24 hours",
    handsOn: "About 1 hour",
    showBakersPercent: true,
    ingredients: [
      { name: "Bread flour", grams: 450, flour: true },
      { name: "Whole wheat flour", grams: 50, flour: true },
      { name: "Water", grams: 375, note: "Hold back 25 g for the salt" },
      { name: "Active starter", grams: 100, note: "Bubbly and at its peak" },
      { name: "Salt", grams: 10 },
    ],
    steps: [
      {
        title: "Feed the starter",
        time: "4 to 8 h",
        body: "Feed it so it peaks when you're ready to mix. It should double, smell sweet and sour, and a spoonful should float in water.",
      },
      {
        title: "Mix flour and water",
        time: "1 h rest",
        body: "Stir both flours with 350 g of the water until there are no dry bits. Cover and let it sit for an hour.",
      },
      {
        title: "Add the starter",
        time: "30 min rest",
        body: "Dimple the starter into the dough and squeeze it through with a wet hand until it comes back together.",
      },
      {
        title: "Add the salt",
        body: "Sprinkle the salt over with the last 25 g of water and squeeze it in until the dough stops feeling wet.",
      },
      {
        title: "Stretch and fold",
        time: "2 h",
        body: "Four sets, 30 minutes apart. Grab one side, stretch it up, fold it over, turn the bowl, and repeat until you've gone all the way around.",
        photo: { src: stepFolds, alt: "Hands folding dough on a floured board" },
      },
      {
        title: "Let it rise",
        time: "4 to 6 h total",
        body: "Leave it covered until it has grown by half to three quarters, looks domed, and jiggles when you shake the bowl. Count from when you added the starter. A cool kitchen takes longer.",
      },
      {
        title: "Shape",
        body: "Tip it onto a lightly floured board and round it loosely. Rest 20 minutes, then shape it tight, dragging it toward you so the top pulls taut.",
        photo: { src: stepShaping, alt: "Hands shaping a round of dough" },
      },
      {
        title: "Cold proof",
        time: "12 to 16 h",
        body: "Dust the banneton with rice flour, set the dough in seam side up, cover, and put it in the fridge overnight.",
        photo: bannetonPhoto,
      },
      {
        title: "Preheat",
        time: "45 to 60 min",
        body: "Put a Dutch oven in the oven and heat it to 500°F (260°C).",
      },
      {
        title: "Flip and score",
        body: "Turn the cold dough out onto parchment. Make one deep, slightly angled cut along one side for the ear, then keep any decorative cuts shallow.",
        photo: { src: stepScoring, alt: "Proofed dough with a leaf pattern scored into it" },
      },
      {
        title: "Bake",
        time: "40 to 45 min",
        body: "Lid on for 20 minutes at 500°F. Take the lid off, drop to 450°F (230°C), and bake another 20 to 25 minutes until the crust is deep brown.",
      },
      {
        title: "Cool",
        time: "1 h or more",
        body: "Let it cool on a rack before cutting. The inside is still setting, and cutting early makes it gummy.",
      },
    ],
    notes: [
      "Rice flour in the banneton keeps the dough from sticking far better than wheat flour.",
      "If the loaf spreads flat, end the rise sooner or shape tighter.",
      "The ear comes from a steep blade angle and a cold, well-proofed dough.",
    ],
  },
  {
    slug: "blueberry-sourdough",
    name: "Blueberry sourdough",
    summary:
      "Blueberries folded in during the rise. They burst in the oven and turn the whole crumb purple.",
    photo: { src: blueberryLoaf, alt: "Blueberry sourdough loaf with a cross score" },
    crumb: { src: blueberryCrumb, alt: "Blueberry sourdough cut open, with a purple crumb" },
    makes: { count: 1, unit: "loaf", plural: "loaves" },
    totalTime: "About 24 hours",
    handsOn: "About 1 hour",
    showBakersPercent: true,
    ingredients: [
      { name: "Bread flour", grams: 450, flour: true },
      { name: "Whole wheat flour", grams: 50, flour: true },
      { name: "Water", grams: 340, note: "Less than usual, the berries add moisture" },
      { name: "Active starter", grams: 100 },
      { name: "Salt", grams: 10 },
      { name: "Blueberries", grams: 150, note: "Fresh or frozen. Pat frozen ones dry" },
    ],
    steps: [
      {
        title: "Feed the starter",
        time: "4 to 8 h",
        body: "Same as any loaf: mix when it has doubled and is at its peak.",
      },
      {
        title: "Mix the dough",
        time: "30 min rest",
        body: "Mix the flours, water, and starter until there are no dry bits. Cover and rest.",
      },
      {
        title: "Add the salt",
        body: "Sprinkle it over and squeeze it through the dough.",
      },
      {
        title: "Fold in the blueberries",
        body: "On the second set of folds, scatter the berries over the dough and fold them in. Some will burst, which is where the color comes from.",
        photo: { src: stepFolds, alt: "Purple dough with whole blueberries being folded" },
      },
      {
        title: "Finish the folds and let it rise",
        time: "4 to 6 h total",
        body: "Two more gentle sets of folds, 30 minutes apart, then leave it until it has grown by about half.",
      },
      {
        title: "Shape and cold proof",
        time: "12 to 16 h",
        body: "Shape it tight, set it in a rice-floured banneton, and refrigerate overnight. Push any berries poking out back under the surface.",
        photo: bannetonPhoto,
      },
      {
        title: "Score",
        body: "A simple cross works well here. The dough is softer with fruit in it, so cut confidently in one pass.",
      },
      {
        title: "Bake",
        time: "40 to 45 min",
        body: "Lid on for 20 minutes at 500°F (260°C), then lid off at 450°F (230°C) for 20 to 25 minutes. Berries near the crust darken fast, so check at 15.",
      },
      {
        title: "Cool",
        time: "1 h or more",
        body: "Let it cool completely. The berries are molten when it comes out.",
      },
    ],
    notes: [
      "Frozen berries bleed more than fresh, which means more purple.",
      "A teaspoon of lemon zest in the mix goes well with it.",
    ],
  },
  {
    slug: "jalapeno-cheddar",
    name: "Jalapeño cheddar",
    summary:
      "Sharp cheddar and fresh jalapeño stretched into the dough, so every slice has pockets of both.",
    photo: { src: jalapenoLoaf, alt: "Golden jalapeño cheddar loaf with parallel scores" },
    crumb: { src: jalapenoCrumb, alt: "Jalapeño cheddar loaf cut open, flecked with cheese and pepper" },
    makes: { count: 1, unit: "loaf", plural: "loaves" },
    totalTime: "About 24 hours",
    handsOn: "About 1 hour",
    showBakersPercent: true,
    ingredients: [
      { name: "Bread flour", grams: 450, flour: true },
      { name: "Whole wheat flour", grams: 50, flour: true },
      { name: "Water", grams: 360 },
      { name: "Active starter", grams: 100 },
      { name: "Salt", grams: 10 },
      { name: "Sharp cheddar", grams: 150, note: "Shredded, or in small cubes" },
      { name: "Jalapeños", grams: 60, note: "About 2, seeded and diced" },
    ],
    steps: [
      {
        title: "Feed the starter",
        time: "4 to 8 h",
        body: "Mix when it has doubled and is at its peak.",
      },
      {
        title: "Mix the dough",
        time: "30 min rest",
        body: "Mix the flours, water, and starter, rest, then squeeze in the salt.",
      },
      {
        title: "Stretch in the cheese and jalapeño",
        body: "After the first set of folds, wet the counter and stretch the dough out into a thin rectangle. Scatter the cheese and jalapeño over it, then fold it up in thirds one way and in thirds the other.",
        photo: { src: stepLamination, alt: "Dough stretched thin and covered in shredded cheddar" },
      },
      {
        title: "Fold and let it rise",
        time: "4 to 6 h total",
        body: "Three more gentle sets of folds, 30 minutes apart, then leave it until it looks puffy and has grown by about half.",
      },
      {
        title: "Shape and cold proof",
        time: "12 to 16 h",
        body: "Shape it tight and tuck any exposed cheese underneath, since cheese on the outside burns. Banneton, then the fridge overnight.",
        photo: bannetonPhoto,
      },
      {
        title: "Score",
        body: "A few parallel slashes across the top.",
      },
      {
        title: "Bake",
        time: "40 to 45 min",
        body: "Lid on for 20 minutes at 475°F (245°C), then lid off at 450°F (230°C) for 20 to 25 minutes.",
      },
      {
        title: "Cool",
        time: "1 h or more",
        body: "The cheese pockets are molten for a while. Worth the wait.",
      },
    ],
    notes: [
      "Keep the jalapeño seeds in if you want real heat.",
      "Cubes give bigger cheese pockets than shreds.",
    ],
  },
  {
    slug: "discard-crackers",
    name: "Discard crackers",
    summary:
      "What to do with leftover starter. Spread it thin, score a grid, bake until golden, and snap them apart.",
    photo: { src: crackersBaked, alt: "A sheet of golden crackers scored into a grid" },
    crumb: { src: crackersSnap, alt: "Snapping a cracker off the sheet" },
    makes: { count: 1, unit: "sheet pan", plural: "sheet pans" },
    totalTime: "About 1 hour",
    handsOn: "15 minutes",
    showBakersPercent: false,
    ingredients: [
      { name: "Sourdough discard", grams: 200, note: "Unfed starter, straight from the fridge is fine" },
      { name: "Whole wheat flour", grams: 60 },
      { name: "Olive oil", grams: 40 },
      { name: "Salt", grams: 4 },
      { name: "Black pepper or seeds", grams: 5, note: "Or everything seasoning" },
    ],
    steps: [
      {
        title: "Heat the oven",
        body: "Heat it to 350°F (175°C) and line a sheet pan with parchment.",
      },
      {
        title: "Mix",
        body: "Stir everything together into a thick, spreadable paste.",
      },
      {
        title: "Spread it thin",
        body: "Spread it across the parchment as thin as you can get it, about 2 mm, with an offset spatula.",
      },
      {
        title: "Score a grid",
        body: "Cut a grid with a pizza cutter or bench scraper before baking so the crackers snap cleanly.",
      },
      {
        title: "Bake",
        time: "25 to 35 min",
        body: "Bake until golden and crisp in the middle. The edges go first, so pull any dark ones early.",
        photo: { src: crackersBaked, alt: "Baked crackers, golden and scored into squares" },
      },
      {
        title: "Snap apart",
        body: "Let them cool on the pan, then break them along the lines.",
      },
    ],
    notes: [
      "They keep for about a week in an airtight jar.",
      "Any flour works. Rye or whole wheat gives the most flavor.",
    ],
  },
];

export function findRecipe(slug: string | undefined) {
  return recipes.find((recipe) => recipe.slug === slug);
}
