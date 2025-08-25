const fsNode = require("fs");
const createStars = JSON.parse(
  fsNode.readFileSync("./dono/media/comandos.json"),
);
const createAndSave = (setGroupIDFor) => {
  const GroupCommands = {
    groupId: setGroupIDFor,
    comandos: [],
  };
  const groupCommands = GroupCommands;
  createStars.push(groupCommands);
  fsNode.writeFileSync(
    "./dono/media/comandos.json",
    JSON.stringify(createStars),
  );
};
const fetchCommandG = (findStarGroup) => {
  let groupIdFromSt = false;
  Object.keys(createStars).forEach((starGroupId) => {
    if (createStars[starGroupId].groupId === findStarGroup) {
      groupIdFromSt = starGroupId;
    }
  });
  if (groupIdFromSt !== false) {
    return createStars[groupIdFromSt].groupId;
  }
};
const addNewCommand = (groupId, _createStars) => {
  let starNameByID = false;
  Object.keys(createStars).forEach((findStarById) => {
    if (createStars[findStarById].groupId === groupId) {
      starNameByID = findStarById;
    }
  });
  if (starNameByID !== false) {
    createStars[starNameByID].comandos.push(_createStars);
    fsNode.writeFileSync(
      "./dono/media/comandos.json",
      JSON.stringify(createStars),
    );
  }
};
const removeCommand = (commandToOmit, _removeCommand) => {
  let groupIdKey = false;
  Object.keys(createStars).forEach((groupIdPtr) => {
    if (createStars[groupIdPtr].groupId === commandToOmit) {
      groupIdKey = groupIdPtr;
    }
  });
  if (groupIdKey !== false) {
    createStars[groupIdKey].comandos.splice(_removeCommand, 1);
    fsNode.writeFileSync(
      "./dono/media/comandos.json",
      JSON.stringify(createStars),
    );
  }
};
const getGroupComm = (findCommands) => {
  let _groupId = false;
  Object.keys(createStars).forEach((currentStarID) => {
    if (createStars[currentStarID].groupId === findCommands) {
      _groupId = currentStarID;
    }
  });
  if (_groupId !== false) {
    return createStars[_groupId].comandos;
  }
};
const CommandListMg = {
  addComandosId: createAndSave,
  deleteComandos: removeCommand,
  getComandoBlock: getGroupComm,
  getComandos: fetchCommandG,
  addComandos: addNewCommand,
};
module.exports = CommandListMg;
