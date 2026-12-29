import fs from "node:fs";
const concerts = JSON.parse(fs.readFileSync("src/_data/concerts.json", "utf8"));
// One page per concert per language
export default ["en", "es"].flatMap((lang) =>
  concerts.map((c, i) => ({ lang, c, prev: concerts[i - 1], next: concerts[i + 1] }))
);
