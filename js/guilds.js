const guildData = [

  {

    name: "Azorius",

    image: "images/Azorius.png",

    color1: "White",

    color2: "Blue",

    pro: "Great at stopping the opponent's best cards.",

    con: "Wins slowly, so fast decks can run it over.",

    playstyle: "Defends and counters spells, then wins late with flyers.",

  },

  {

    name: "Dimir",

    image: "images/Dimir.png",

    color1: "Blue",

    color2: "Black",

    pro: "Makes the opponent throw away their cards.",

    con: "Slow to get creatures onto the battlefield.",

    playstyle: "Uses discard, counterspells and sneaky attackers.",

  },

  {

    name: "Rakdos",

    image: "images/Rakdos.png",

    color1: "Black",

    color2: "Red",

    pro: "Very good at destroying creatures early on.",

    con: "Often pays its own life to get an effect.",

    playstyle: "Attacks fast and burns whatever gets in the way.",

  },

  {

    name: "Gruul",

    image: "images/Gruul.png",

    color1: "Red",

    color2: "Green",

    pro: "Puts big, hard-hitting creatures out early.",

    con: "Has no counterspells to protect its team.",

    playstyle: "Ramps up and charges in with huge attackers.",

  },

  {

    name: "Selesnya",

    image: "images/Selesnya.png",

    color1: "Green",

    color2: "White",

    pro: "Fills the board with lots of creature tokens.",

    con: "One board wipe can destroy its whole army.",

    playstyle: "Builds a wide team that grows stronger together.",

  },

  {

    name: "Orzhov",

    image: "images/Orzhov.png",

    color1: "White",

    color2: "Black",

    pro: "Excellent at removing the opponent's creatures.",

    con: "Gets very little extra mana to speed up.",

    playstyle: "Drains the opponent's life while gaining its own.",

  },

  {

    name: "Izzet",

    image: "images/Izzet.png",

    color1: "Blue",

    color2: "Red",

    pro: "Draws lots of cards to keep its options open.",

    con: "Its creatures are usually small and fragile.",

    playstyle: "Casts lots of instants and sorceries for big turns.",

  },

  {

    name: "Golgari",

    image: "images/Golgari.png",

    color1: "Black",

    color2: "Green",

    pro: "Brings its best cards back from the graveyard.",

    con: "Cards that exile graveyards can shut it down.",

    playstyle: "Trades creatures, recycles them and wins long games.",

  },

  {

    name: "Boros",

    image: "images/Boros.png",

    color1: "Red",

    color2: "White",

    pro: "Attacks quickly and makes its team stronger.",

    con: "Weak at drawing cards, so it fades late.",

    playstyle: "Floods the board with attackers and swings early.",

  },

  {

    name: "Simic",

    image: "images/Simic.png",

    color1: "Green",

    color2: "Blue",

    pro: "Gets extra mana to cast big spells sooner.",

    con: "Struggles to destroy the opponent's creatures.",

    playstyle: "Grows its creatures with counters and extra cards.",

  },

];

const getAllGuildsAPI = () => {

  return guildData;

};