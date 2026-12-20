/* =========================================================
   data.js — Attraction data for the Chefchaouen City Guide
   ---------------------------------------------------------
   Every attraction is a plain JavaScript object. The pages
   never hard-code attraction cards: script.js reads this
   array and builds the cards with DOM methods, so adding a
   new place only means adding one object here.
   ========================================================= */

const ATTRACTIONS = [
  {
    id: "outa-el-hammam",
    name: "Outa el Hammam Square",
    category: "culture",
    area: "Medina (old town) centre",
    image: "images/outa-el-hammam.webp",
    alt: "Outa el Hammam square with café umbrellas and a tall pine tree, blue houses and a green mountain behind",
    summary:
      "The lively heart of the medina, lined with cafés and shaded by trees, where locals and visitors gather from morning to late evening.",
    details: [
      "The main square of the old town, with the kasbah on one side and the Grand Mosque next to it.",
      "A good place to start a walk: most of the medina's lanes lead back here.",
      "Café terraces around the square serve mint tea and tagines, and the square is busiest at sunset."
    ],
    tip: "Grab a terrace seat in the late afternoon to watch the square fill up."
  },
  {
    id: "kasbah",
    name: "Kasbah Museum & Garden",
    category: "museum",
    area: "Outa el Hammam Square",
    image: "images/kasbah.webp",
    alt: "The reddish-brown walls and square tower of the Chefchaouen kasbah",
    summary:
      "A 15th-century fortress with a peaceful Andalusian-style garden, a small ethnographic museum and views over the blue rooftops from its tower.",
    details: [
      "Built soon after the town was founded in 1471 and later rebuilt; its earth-red walls stand out against the blue streets.",
      "Inside are a shaded garden, old prison cells and a small museum of local crafts, costumes and history.",
      "Climb the tower for one of the best views across the medina's rooftops."
    ],
    tip: "There is a small entrance fee. Check opening hours locally, as they can change."
  },
  {
    id: "grand-mosque",
    name: "Grand Mosque",
    category: "landmark",
    area: "Outa el Hammam Square",
    image: "images/grand-mosque.webp",
    alt: "The tall minaret of the Grand Mosque rising above red-tiled roofs and the market stalls of the medina",
    summary:
      "A 15th-century mosque known for its unusual eight-sided minaret, one of the most recognisable sights in the old town.",
    details: [
      "The octagonal minaret is unusual in Morocco, where most minarets are square.",
      "It stands beside the kasbah on the main square and is easy to photograph from the café terraces.",
      "As in most of Morocco, the inside of the mosque is open to Muslims only."
    ],
    tip: "Be respectful during prayer times and admire the minaret from the square."
  },
  {
    id: "spanish-mosque",
    name: "Spanish Mosque Viewpoint",
    category: "landmark",
    area: "Hillside east of the medina",
    image: "images/spanish-mosque.webp",
    alt: "The small white Spanish Mosque standing alone on a green hillside above Chefchaouen",
    summary:
      "A whitewashed mosque on the hill above town, built in the 1920s, and the classic spot to watch the sun set over the blue city.",
    details: [
      "Built during the Spanish period in the 1920s and never used for worship, it stood empty for decades and was later restored.",
      "Reach it on a 20–30 minute uphill path that starts near Ras el Maa.",
      "From the terrace you can see the whole of the medina below, with the Rif mountains behind."
    ],
    tip: "Set off about an hour before sunset, and bring water and good shoes."
  },
  {
    id: "ras-el-maa",
    name: "Ras el Maa Spring",
    category: "park",
    area: "Eastern edge of the medina",
    image: "images/ras-el-maa.webp",
    alt: "Clear mountain water rushing over large white rocks at Ras el Maa",
    summary:
      "The mountain spring that gave the town its water supply: a cool, shady spot with small waterfalls and a traditional washhouse.",
    details: [
      "Fresh water from the mountains flows out here and down past the old town.",
      "Local women still use the stone washing basins by the stream, so please ask before taking photos of people.",
      "It is a natural rest stop and the start of the path to the Spanish Mosque."
    ],
    tip: "Cool off here on a hot afternoon. Paths can be slippery when wet."
  },
  {
    id: "akchour",
    name: "Akchour Waterfalls & God's Bridge",
    category: "park",
    area: "Talassemtane National Park (about 30 km away)",
    image: "images/akchour.webp",
    alt: "A waterfall pouring into a deep green pool between rocky cliffs at Akchour",
    summary:
      "A day trip into the Rif mountains to emerald river pools, waterfalls and a huge natural rock arch known as God's Bridge.",
    details: [
      "Akchour is in Talassemtane National Park, an area of cedar and fir forest in the Rif mountains.",
      "Trails follow the river to a large waterfall in one direction and to God's Bridge (Pont de Dieu) in the other.",
      "Shared taxis and organised trips leave from Chefchaouen; the walk itself takes most of a day."
    ],
    tip: "Wear shoes with grip, and go early in summer to avoid the crowds."
  },
  {
    id: "medina-lanes",
    name: "Blue Medina Lanes",
    category: "landmark",
    area: "Medina (old town), entered by Bab el-Ain gate",
    image: "images/medina-lanes.webp",
    alt: "Stone steps leading under an arch into a lane of blue- and white-washed houses",
    summary:
      "The winding, blue-washed lanes and stairways of the old town, the sight that made Chefchaouen famous.",
    details: [
      "Most visitors enter the medina through Bab el-Ain, the main gate on its western side.",
      "Every wall, door and step is painted in shades of blue, and residents repaint them regularly.",
      "The lanes are steep and car-free, so the best way to explore is simply to wander."
    ],
    tip: "Explore early in the morning, before the day-trip crowds arrive, for quiet streets and soft light."
  },
  {
    id: "medina-souks",
    name: "Medina Souks & Artisan Shops",
    category: "shopping",
    area: "Lanes around Outa el Hammam",
    image: "images/medina-souk.webp",
    alt: "Sacks of brightly coloured powder pigment, including Chefchaouen blue, with scoops for selling",
    summary:
      "Narrow blue lanes full of small shops selling woven blankets, leather goods, pottery, spices and powdered blue pigment.",
    details: [
      "Look for wool blankets, rugs and the striped cloth worn by women from the surrounding Rif villages.",
      "Many shops are also workshops, so you can watch weavers and leatherworkers at work.",
      "Bargaining is normal: agree on a price before you buy, and keep it friendly."
    ],
    tip: "Carry small notes and coins in Moroccan dirhams (MAD) for easier shopping."
  },
  {
    id: "goat-cheese",
    name: "Local Food, Spices & Goat Cheese",
    category: "food",
    area: "Souk stalls and medina cafés",
    image: "images/local-food.webp",
    alt: "Jars of spices and herbs on blue shelves above open sacks of coloured powders at a medina stall",
    summary:
      "Taste the region: spice stalls in the souk, fresh goat's cheese from the Rif mountains, slow-cooked tagines and sweet mint tea.",
    details: [
      "Chefchaouen is known for its soft fresh goat's cheese, often sold by women from nearby villages.",
      "Try a tagine or bissara (a warming fava-bean soup) at the small restaurants in the medina.",
      "Mint tea is served everywhere and is a sign of welcome."
    ],
    tip: "Visit the local market in the morning for the freshest cheese, bread and fruit."
  }
];

/* Display names for each category, used for the badges on the cards
   and the detail view. The keys match the filter buttons' data-category. */
const CATEGORIES = {
  all: "All",
  landmark: "Landmarks",
  museum: "Museums",
  park: "Parks & nature",
  culture: "Culture",
  food: "Food",
  shopping: "Shopping"
};
