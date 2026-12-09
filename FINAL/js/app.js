let guilds;

const colorOptions = `

  <option>White</option>

  <option>Blue</option>

  <option>Black</option>

  <option>Red</option>

  <option>Green</option>

`;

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

const safe = (text) => {

  return String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

};

const makeSymbol = (guild) => {

  if (guild.image) {

    return `<img src="${guild.image}" alt="${safe(guild.name)} symbol">`;

  }

  return `<span class="blank"><span class="${guild.color1}"></span><span class="${guild.color2}"></span></span>`;

};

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

const deleteGuild = (event) => {

  const index = getGuild(event).data("index");

  const removed = guilds.splice(index, 1)[0];

  console.log("deleted", removed);

  showGuilds();

  showMessage(`${removed.name} was deleted.`, "deleted");

};

const showMessage = (text, type) => {

  $("#message").text(text).attr("class", type).show();

};

$(document).ready(setUp);