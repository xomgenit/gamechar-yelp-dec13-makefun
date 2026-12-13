// One-line Yelp review, written by the character about their player.
import { mkdirSync, writeFileSync } from "node:fs";

const stars = "★★☆☆☆ ";
const sting = "\"Died to the same spike pit 47 times, blamed lag each time.";
const warmth = " Still, he named me after his grandma, so I keep showing up.\"";

const entry = stars + sting + warmth;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
