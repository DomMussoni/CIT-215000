# MTG Guild Colors

CIT 21500 Web Design, Final Project

Name: Dom Mussoni

## About the project

In Magic: The Gathering, each guild stands for a pair of colors. This page shows the ten guild symbols as buttons. Clicking a symbol drops down that guild's pro, con and how it plays, right under its row. A new guild can be added with the Add a guild button, and any guild can be edited or deleted.

## Planning

Each guild is an object with these properties: `name`, `image`, `color1`, `color2`, `pro`, `con` and `playstyle`.

This wireframe shows the plan for the page:

![Wireframe of the page](wireframe.svg)

## Process

1. Wrote the guild objects in an array in `js/guilds.js`, with a function that returns the array. Each object holds the file name of its symbol picture.

2. Cut the ten guild symbols out of one picture and saved each one in the `images` folder, named after its guild (for example `Azorius.png`).

3. Made `index.html` with a message area, an Add a guild button with a hidden form, and an empty `div` for the guilds, and linked jQuery 3.7.1.

4. Used jQuery to make a button with the symbol on it for each guild, plus an information box that stays hidden until the button is clicked.

5. Used a CSS grid to put the symbols five across and to make the information box open right under the row that was clicked.

6. Added Create: the form builds a new object from what is typed and pushes it onto the array.

7. Added Edit and Delete.

8. Added `console.log` lines so each step can be followed in the browser console (F12), and a short check in `index.html` that names a script file or the images folder if it does not load.

## The data

The data is in its own file, `js/guilds.js`. Only the first two guilds are shown here.

```js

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

];

const getAllGuildsAPI = () => {

  return guildData;

};

```

## Read all

When the page is ready, `setUp` calls `getAllGuildsAPI()` to get the array, draws the guilds, fills the color drop-downs of the add form and connects the buttons.

```js

const setUp = () => {

  console.log("in setUp");

  guilds = getAllGuildsAPI();

  console.log(guilds);

  showGuilds();

  $("#addForm select").html(colorOptions);

  clearAddForm();

  $("#showAdd").on("click", toggleAddForm);

  $("#addButton").on("click", addGuild);

  $("#cancelAdd").on("click", cancelAdd);

  $("#guildList").on("click", ".pick", openGuild);

  $("#guildList").on("click", ".edit", editGuild);

  $("#guildList").on("click", ".save", saveGuild);

  $("#guildList").on("click", ".cancel", cancelEdit);

  $("#guildList").on("click", ".delete", deleteGuild);

};

```

`showGuilds` empties the list, then uses `forEach` to make one symbol button and one hidden information box for each guild, and `append` to put them on the page.

```js

const showGuilds = () => {

  $("#guildList").html("");

  guilds.forEach((guild, index) => {

    const item = $(`

      <div class="guild" data-index="${index}">

        <button class="pick">

          ${makeSymbol(guild)}

          <span class="name">${safe(guild.name)}</span>

          <span class="colors">${guild.color1} + ${guild.color2}</span>

        </button>

        <div class="info">

          <h2>${safe(guild.name)}</h2>

          <p class="pro"><b>Pro:</b> ${safe(guild.pro)}</p>

          <p class="con"><b>Con:</b> ${safe(guild.con)}</p>

          <p><b>How it plays:</b> ${safe(guild.playstyle)}</p>

          <button class="edit">Edit</button>

          <button class="delete">Delete</button>

        </div>

      </div>

    `);

    $("#guildList").append(item);

  });

};

```

The symbols sit in a CSS grid, five across. The information box is told to be as wide as the whole grid (`grid-column: 1 / -1`), and `grid-auto-flow: dense` lets the rest of the row fill in first, so the box opens right under the row of the guild that was clicked. The `.guild` wrapper uses `display: contents` so the button and the box can both be part of the grid.

```css

#guildList {

  display: grid;

  grid-template-columns: repeat(5, minmax(0, 1fr));

  grid-auto-flow: dense;

  gap: 12px;

  box-sizing: border-box;

  max-width: 900px;

  margin: 0 auto;

  padding: 20px 15px;

}

.guild {

  display: contents;

}

.info {

  display: none;

  grid-column: 1 / -1;

  padding: 14px 18px;

  background: white;

  border: 2px solid #222;

  border-radius: 8px;

}

```

## Create

The Add a guild button opens a form with boxes for the name, the two colors, the pro, the con and how it plays. No `prompt` is used. The form is part of `index.html` and stays hidden until the button is clicked.

```html

  <div id="addArea">

    <button id="showAdd">Add a guild</button>

    <div id="addForm">

      <h2>New guild</h2>

      <label>Name <input type="text" class="nameBox" maxlength="20"></label>

      <label>Color 1 <select class="color1Box"></select></label>

      <label>Color 2 <select class="color2Box"></select></label>

      <label>Pro <textarea class="proBox" maxlength="200"></textarea></label>

      <label>Con <textarea class="conBox" maxlength="200"></textarea></label>

      <label>How it plays <textarea class="playstyleBox" maxlength="200"></textarea></label>

      <button id="addButton">Add guild</button>

      <button id="cancelAdd">Cancel</button>

    </div>

  </div>

```

`toggleAddForm` shows or hides the form. `clearAddForm` empties the boxes and puts the drop-downs back on White and Blue. Cancel empties the form and closes it.

```js

const toggleAddForm = () => {

  $("#addForm").toggle();

};

const clearAddForm = () => {

  $("#addForm input, #addForm textarea").val("");

  $("#addForm .color1Box").val("White");

  $("#addForm .color2Box").val("Blue");

};

const cancelAdd = () => {

  clearAddForm();

  $("#addForm").hide();

};

```

![The form with a new guild typed in](screenshot-add.png)

When Add guild is clicked, `addGuild` creates the new object and adds it to the array:

1. `readBoxes` reads what was typed in the form and returns it as an object. `trim` removes extra spaces.

2. `isFilledIn` checks the object with `if` statements. If a box is empty or both colors are the same, it shows a message and nothing is added.

3. A new guild has no symbol picture, so its `image` is an empty string.

4. `guilds.push(newGuild)` adds the new object to the end of the array.

5. The form is emptied and closed, `showGuilds` draws the whole list again with jQuery, the new guild is opened, and the page scrolls to it.

6. A green message says that the guild was added.

```js

const addGuild = () => {

  const newGuild = readBoxes($("#addForm"));

  if (isFilledIn(newGuild)) {

    newGuild.image = "";

    guilds.push(newGuild);

    console.log("created", newGuild);

    clearAddForm();

    $("#addForm").hide();

    showGuilds();

    const index = guilds.length - 1;

    keepOpen(index);

    showMessage(`${newGuild.name} was added.`, "added");

    $("html, body").animate({ scrollTop: $(".guild").eq(index).find(".pick").offset().top - 80 }, 300);

  }

};

```

`readBoxes` and `isFilledIn` are also used by Update.

```js

const readBoxes = (area) => {

  return {

    name: area.find(".nameBox").val().trim(),

    color1: area.find(".color1Box").val(),

    color2: area.find(".color2Box").val(),

    pro: area.find(".proBox").val().trim(),

    con: area.find(".conBox").val().trim(),

    playstyle: area.find(".playstyleBox").val().trim(),

  };

};

const isFilledIn = (guild) => {

  if (guild.name === "" || guild.pro === "" || guild.con === "" || guild.playstyle === "") {

    showMessage("Please fill in every box.", "error");

    return false;

  }

  if (guild.color1 === guild.color2) {

    showMessage("Please pick two different colors.", "error");

    return false;

  }

  return true;

};

```

A guild with no picture is drawn as a round symbol split into its two colors, so `showGuilds` calls `makeSymbol` for every guild. Typed text goes through `safe` before it is put into the page, so characters like `<` and `"` show up as plain text and cannot change the page.

```js

const makeSymbol = (guild) => {

  if (guild.image) {

    return `<img src="${guild.image}" alt="${safe(guild.name)} symbol">`;

  }

  return `<span class="blank"><span class="${guild.color1}"></span><span class="${guild.color2}"></span></span>`;

};

const safe = (text) => {

  return String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

};

```

```css

.blank {

  display: flex;

  box-sizing: border-box;

  width: 80px;

  height: 80px;

  overflow: hidden;

  border: 2px solid #222;

  border-radius: 50%;

}

.blank span {

  flex: 1;

}

```

![The new guild at the end of the list, open, with a message](screenshot-added.png)

## Read one

Clicking a symbol finds that guild and drops down its information with `slideToggle`. `slideUp` closes any other open guild, and the `open` class puts a dark border around the symbol that was clicked. `keepOpen` opens one guild again after the list has been drawn again.

```js

const getGuild = (event) => {

  return $(event.target).closest(".guild");

};

const openGuild = (event) => {

  const item = getGuild(event);

  const info = item.find(".info");

  const symbol = item.find(".pick");

  console.log("viewing", guilds[item.data("index")]);

  $(".info").not(info).slideUp();

  $(".pick").not(symbol).removeClass("open");

  symbol.toggleClass("open");

  info.slideToggle();

};

const keepOpen = (index) => {

  const item = $(".guild").eq(index);

  item.find(".info").show();

  item.find(".pick").addClass("open");

};

```

## Update

Edit changes the open guild into text boxes that already hold its values. No `prompt` is used. `colorOptions` is the list of five colors used in the drop-downs.

```js

const editGuild = (event) => {

  const item = getGuild(event);

  const guild = guilds[item.data("index")];

  console.log("editing", guild);

  item.find(".info").html(`

    <label>Name <input type="text" class="nameBox" maxlength="20"></label>

    <label>Color 1 <select class="color1Box">${colorOptions}</select></label>

    <label>Color 2 <select class="color2Box">${colorOptions}</select></label>

    <label>Pro <textarea class="proBox" maxlength="200"></textarea></label>

    <label>Con <textarea class="conBox" maxlength="200"></textarea></label>

    <label>How it plays <textarea class="playstyleBox" maxlength="200"></textarea></label>

    <button class="save">Save</button>

    <button class="cancel">Cancel</button>

  `);

  item.find(".nameBox").val(guild.name);

  item.find(".color1Box").val(guild.color1);

  item.find(".color2Box").val(guild.color2);

  item.find(".proBox").val(guild.pro);

  item.find(".conBox").val(guild.con);

  item.find(".playstyleBox").val(guild.playstyle);

};

```

Save reads the boxes with `readBoxes`, checks them with `isFilledIn`, puts the new values into the object in the array and draws the list again with that guild open. Cancel draws the list again without changing anything.

```js

const saveGuild = (event) => {

  const item = getGuild(event);

  const index = item.data("index");

  const guild = guilds[index];

  const changed = readBoxes(item);

  if (isFilledIn(changed)) {

    guild.name = changed.name;

    guild.color1 = changed.color1;

    guild.color2 = changed.color2;

    guild.pro = changed.pro;

    guild.con = changed.con;

    guild.playstyle = changed.playstyle;

    console.log("updated", guild);

    showGuilds();

    keepOpen(index);

    showMessage(`${guild.name} was updated.`, "updated");

  }

};

const cancelEdit = (event) => {

  const index = getGuild(event).data("index");

  showGuilds();

  keepOpen(index);

};

```

## Delete

Delete removes one object from the array with `splice`, then draws the list again.

```js

const deleteGuild = (event) => {

  const index = getGuild(event).data("index");

  const removed = guilds.splice(index, 1)[0];

  console.log("deleted", removed);

  showGuilds();

  showMessage(`${removed.name} was deleted.`, "deleted");

};

```

## Messages

A message at the top of the page shows when a guild is added, updated or deleted, or when something is wrong.

```js

const showMessage = (text, type) => {

  $("#message").text(text).attr("class", type).show();

};

```

Each kind of message has its own color:

```css

.added { background: #c8e6c9; }

.updated { background: #bbdefb; }

.deleted { background: #ffcdd2; }

.error { background: #ffe0b2; }

```

## Testing

These were checked in a Chromium browser:

- Passed: The page opens with ten symbol buttons, each with its own picture, and the form hidden.

- Passed: Clicking a symbol drops its information down under its row, and clicking again closes it.

- Passed: Opening one guild closes the others.

- Passed: Add a guild opens the form, and Cancel empties it and closes it.

- Passed: Add guild with an empty box, a name of only spaces, or the same color twice shows a message and adds nothing.

- Passed: A new guild is pushed onto the end of the array, shown as a new symbol, opened, and a message says it was added.

- Passed: A new guild can be opened, edited and deleted like the others.

- Passed: Typed `<`, `&` and quotes show up as plain text.

- Passed: Edit then Save changes the guild, and Cancel leaves it alone.

- Passed: Save with an empty box, or the same color twice, shows a message and changes nothing.

- Passed: Delete removes only the chosen guild and shows a message.

- Passed: A missing script file or images folder is named on the page.

- Passed: The text stays readable even when a browser is in dark mode.

- Passed: The page, the form and a guild with a very long name fit on a phone screen, with the symbols two across.

## Finished page

![The finished page with one guild open](screenshot.png)

## Running it

Open `index.html` in a browser. Keep the `images` folder next to `index.html`. jQuery loads from code.jquery.com, so an internet connection is needed. Refreshing the page brings back the original ten guilds, because added, edited and deleted guilds are only kept in the array while the page is open.

## Sources

- [jQuery 3.7.1](https://jquery.com/)

- Guild information: [MTG Wiki](https://mtg.wiki/page/Ravnican_guild)

- Color strengths and weaknesses: [Draftsim](https://draftsim.com/mtg-color-wheel/)

- Guild symbols: cut from a picture of the ten guild symbols that I was given for this project.

This is an unofficial fan project. It is not approved or endorsed by Wizards of the Coast, who own Magic: The Gathering and the guild names and symbols.
