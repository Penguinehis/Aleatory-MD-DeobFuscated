const {
  default: WhatsAppWebAP,
  downloadContentFromMessage: downloadWhats,
  emitGroupParticipantsUpdate: notifyChatMob,
  emitGroupUpdate: broadcastChat,
  makeInMemoryStore: TemporaryWhos,
  prepareWAMessageMedia: prepareMediaS,
  MediaType: mediaType,
  WAMessageStatus: WAMessageSts,
  AuthenticationState: authState,
  GroupMetadata: groupChatInfo,
  initInMemoryKeyStore: keyValueStore,
  MiscMessageGenerationOptions: RuleBasedMsg,
  useSingleFileAuthState: checkFacebook,
  BufferJSON: jsonBuffer,
  WAMessageProto: whatsAppWebIn,
  MessageOptions: groupMessageS,
  WAFlag: isAuthentic,
  WANode: messagingNode,
  WAMetric: whatsAppMetRI,
  ChatModification: modifyChat,
  DisconectReason: ReasonForLeav,
  MessageTypeProto: messageTypes,
  WALocationMessage: LocationMsg,
  ReconnectMode: ReconnectCond,
  WAContextInfo: chatContext,
  proto: groupChat,
  WAGroupMetadata: extractWhatsa,
  ProxyAgent: messageBridge,
  waChatKey: whatsappAuth,
  MimetypeMap: MediaTypeMime,
  MediaPathMap: ChatMediaPath,
  WAContactMessage: contactWhats,
  WAContactsArrayMessage: sendContacts,
  WAGroupInviteMessage: sendWAGroupCh,
  WATextMessage: msg,
  WAMessageContent: whatsAppWebA2,
  WAMessage: WhatsAppText,
  BaileysError: errorHandler,
  WA_MESSAGE_STATUS_TYPE: messageStatus,
  MediaConnInfo: MediaConnData,
  URL_REGEX: createStyledC,
  WAUrlInfo: whatsAppGroup,
  WA_DEFAULT_EPHEMERAL: tempStatus,
  WAMediaUpload: uploadMediaTo,
  mentionedJid: targetUser,
  processTime: calculateTask,
  Browser: browserType,
  MessageType: MessageClass,
  Presence: statusManager,
  WA_MESSAGE_STUB_TYPES: whatsappMsgSt,
  Mimetype: mimeTypeMap,
  relayWAMessage: groupChatMemb,
  Browsers: supportedBrow,
  GroupSettingChange: updateGroupCh,
  AnyMessageContent: whatsappGroup,
  delay: awaitMessageS,
  DisconnectReason: leftReason,
  WASocket: chatWebSocket,
  getStream: whatsAppChatM,
  WAProto: GroupChatMsgC,
} = require("@adiwajshing/baileys");
const fsModule = require("fs");
const osModule = require("os");
const whatsappRelay = require("hxz-api");
const TermColor = require("chalk");
const _updateGroupCh = require("yt-search");
const encryptionKey = require("crypto");
const GroupChatUtil = require("util");
const { Boom: _groupChat } = require("@hapi/boom");
const GroupChatTool = require("axios");
const _whatsAppGroup = require("pino");
const __whatsAppGroup = require("encodeurl");
const generateChatT = require("linkifyjs");
const sendWhatsAppT = require("request");
const domManip = require("cheerio");
const ffm = require("fluent-ffmpeg");
const imageBuffer = require("imgbb-uploader");
const fetchGoogleIm = require("g-i-s");
const fetchOnlineSn = require("google-it");
const groupChatRef = require("node-fetch");
const imageToBase64 = require("image-to-base64");
const fetchUserData = require("textmaker-thiccy");
const { webp2gifFile: convertWebPTo } = require("./armor/js/gif.js");
const imageVideoEnc = require("./armor/js/webp_mp4.js");
const { EmojiAPI: emojiTranslGb } = require("emoji-api");
const openTerminalQ = require("qrcode-terminal");
const emojiEmoji = new emojiTranslGb();
const {
  exec: groupChatPart,
  spawn: __groupChat,
  execSync: executeShell,
} = require("child_process");
const dateHandler = require("moment-timezone");
const chatMessageHl = (isGreenable, _isGreenable) => {
  if (!_isGreenable) {
    return TermColor.green(isGreenable);
  } else {
    return TermColor.keyword(_isGreenable)(isGreenable);
  }
};
const getTimestamp = dateHandler.tz("America/Sao_Paulo").format("HH:mm:ss");
const eventTimestam = dateHandler.tz("America/Sao_Paulo").format("HH:mm:ss");
const eventDate = dateHandler.tz("America/Sao_Paulo").format("DD/MM/YY");
const getMessageBuf = require("./armor/getbuffer");
const { convertSticker: whatsappStick } = require("./armor/swm.js");
const { recognize: processChatEm } = require("./armor/js/ocr");
const {
  fetchJson: fetchGroupCha,
  fetchText: getGroupChatT,
  getBase64: exportBase64,
  createExif: generateExif,
} = require("./armor/fetcher");
const {
  insert: convertAndAdd,
  response: chatResponse,
} = require("./armor/simi.js");
const {
  addLimit: setMaxMessage,
  getLimit: rateLimit,
} = require("./armor/js/limit.js");
const {
  y2mateV: y2mateAudioTo,
  y2mateA: generateFibon,
  wikiSearch: wikipediaLook,
  jagoKata: processGroupJ,
} = require("./armor/y2mate");
const {
  yta: runShellCmd,
  ytv: videoThumbnol,
  igdl: _convertWebPTo,
  uploadImages: uploadGroupCh,
  buffer2Stream: groupMessage,
  ytsr: videoDataUrl,
  baseURI: baseURL,
  stream2Buffer: streamToArray,
  noop: voidFunction,
  cmdy: languageEmoji,
} = require("./armor/ytdl");
const { mediafireDl: downloadMedia } = require("./armor/js/mediafire.js");
const { upload: sendFileToCha, nit: highlightChat } = require("./armor/tourl");
const {
  addBanned,
  unBanned: reinstateUser,
  BannedExpired: isUserBanExpn,
  cekBannedUser: isUserBanned,
} = require("./armor/js/banned.js");
const {
  isFiltered: isGroupChatSh,
  addFilter: enhanceGroupA,
} = require("./armor/js/antispam.js");
const {
  validmove: checkForAppro,
  setGame: configureGame,
} = require("./armor/tictactoe");
const {
  addComandosId: generateUniqe,
  deleteComandos: deleteChatCom,
  getComandoBlock: fetchBlocking,
  getComandos: fetchChatComm,
  addComandos: addChatCommad,
} = require("./armor/js/addcmd.js");
const {
  palavrasANA: textAnalysis,
  quizanime: GroupChatTims,
  quizanimais: animalQuizRun,
} = require("./armor/jogo/jogos.js");
const {
  getLevelingXp: getRequiredXp,
  getLevelingLevel: getUserLevel,
  getLevelingId,
  addLevelingXp: updatePlayerX,
  addLevelingLevel: updateUserLev,
  addLevelingId: _generateUniqe,
  bayarLimit: chatMessageBa,
  limitAdd: enforceRateLb,
  addATM: attachMediaTo,
  addKoinUser: registerChatK,
  checkATMuser: checkATMAcces,
  getRegisteredRandomId: generateUserO,
  addRegisteredUser: joinChatGroup,
  createSerial: generateChatU,
  checkRegisteredUser: verifyUserReg,
  confirmATM,
  cekafk: sendMessage,
  isAfk: isUserAway,
  runtime: setSaoPauloBT,
  addafk: sendAFKNotice,
  getpc: getCurrentMil,
  supre: formatDateAsH,
} = require("./armor/js/consts.js");
const {
  addTTTId: addGroupChatT,
  addTTTwin: createGroupCh,
  addTTTdefeat: addDefeatMsg,
  addTTTtie: addTrendingTK,
  addTTTpoints: addTikTokVote,
  getTTTId: getChatTTTId,
  getTTTwins: fetchMessageD,
  getTTTdefeats: max,
  getTTTties: _getGroupChatT,
  getTTTpoints,
} = require("./armor/js/tictactoe.js");
const {
  WinnerX: highestScoreW,
  WinnerO: highlightWinn,
  Tie: mergeMessages,
  IA: mergeAndSumSr,
  IAmove1: _sendMessage,
  IAalter: configureData,
  priorityC: HighPriorityM,
} = require("./tttexp.js");
const {
  wait: delayScript,
  getExtension: getMessageExt,
  h2k: banHandler,
  generateMessageID: __generateUniqe,
  getGroupAdmins: getGroupAdmIn,
  getRandom: randomItem,
  banner: groupChatRepr,
  banner2: GroupChatBann,
  banner3: welcomeBanner,
  info: _groupChatInfo,
  success: chatResponseA,
  close: closeGroupChn,
  temporizador: chatActionLim,
  cmdadd: groupCommandA,
  addMetadata: attachMetaToB,
  chyt: enhanceChatEx,
} = require("./armor/functions.js");
const {
  pSmoky: groupChatName,
  pOuro: ___generateUniqe,
  pSemi: groupChatSemi,
  pFogo: processFIGO,
  pShadow: shadowRegion,
  pRomantic: manageRomance,
  pSmoke: sendSmokeSign,
  pBurnPapper: SpamFilterCle,
  pNaruto: isUserMember,
  pLoveMsg: sendLoveGreet,
  pMsgGrass: groupChatCrev,
  pDoubleHeart: parseData,
  pCoffeCup: getChatInfo,
  pCoffe2: filterEmojis,
  pLoveText: sendGroupLove,
  pHarryPotter: isValidJQuery,
  pAwolfMetal: awesomeApi,
  pCup: initiateCupIn,
  pCaptain: groupChatComm,
  pButterfly: addButterflyE,
  pGooglesg: InitiateDrive,
  pNeon2: TextAnalyzer,
  p8Bit: binaryEncode,
  pMadeira: madeiraPiece,
  pWooden: teamChatLog,
  pGold: isGoldStatusA,
  Ttoxic: sendToxicChat,
} = require("./armor/js/photooxy");
const unusedCodeSni = JSON.parse(
  fsModule.readFileSync("./datab/grupos/adeuscara.json"),
);
const welcomeGroup = JSON.parse(
  fsModule.readFileSync("./datab/grupos/welcomegp.json"),
);
const _groupChatMemb = JSON.parse(
  fsModule.readFileSync("./datab/grupos/tabelagp.json"),
);
const handleChatLea = JSON.parse(
  fsModule.readFileSync("./datab/grupos/byegp.json"),
);
const welcomeNewGu4 = JSON.parse(
  fsModule.readFileSync("./datab/grupos/welcomegp2.json"),
);
const _handleChatLea = JSON.parse(
  fsModule.readFileSync("./datab/grupos/byegp2.json"),
);
const userVoting = JSON.parse(fsModule.readFileSync("./armor/voting.json"));
const handleError = JSON.parse(fsModule.readFileSync("./armor/sotoy.json"));
const { addVote: sendVote, delVote: removeVote } = require("./armor/js/vote");
const { infovotacao: calculateBubb } = require("./armor/js/infovotacao.js");
const messageCount = JSON.parse(
  fsModule.readFileSync("./datab/grupos/countmsg.json"),
);
const ChatOps = JSON.parse(fsModule.readFileSync("./dono/media/comandos.json"));
const joinAndWelcom = JSON.parse(
  fsModule.readFileSync("./datab/usuarios/vacilo.json"),
);
const manageUserExM = JSON.parse(
  fsModule.readFileSync("./datab/grupos/brincadeiras.json"),
);
const isContentRat4 = JSON.parse(
  fsModule.readFileSync("./datab/grupos/nsfw.json"),
);
const ensureUniqueD = JSON.parse(
  fsModule.readFileSync("./datab/grupos/antiviewonce.json"),
);
const assignDailyCh = JSON.parse(
  fsModule.readFileSync("./datab/usuarios/diario.json"),
);
const handleChatRoy = JSON.parse(
  fsModule.readFileSync("./dono/nescessario.json"),
);
const newUserWelder = JSON.parse(
  fsModule.readFileSync("./datab/grupos/welkom.json"),
);
const handlePremium = JSON.parse(
  fsModule.readFileSync("./datab/usuarios/premium.json"),
);
const enforceTimeLm = JSON.parse(
  fsModule.readFileSync("./datab/usuarios/flood.json"),
);
const _rateLimit = JSON.parse(
  fsModule.readFileSync("./datab/usuarios/antiflood.json"),
);
const manageGroupCh = JSON.parse(
  fsModule.readFileSync("./datab/usuarios/simi.json"),
);
const mergeGroupCha = JSON.parse(fsModule.readFileSync("./armor/simi.json"));
const playerLevelup = JSON.parse(
  fsModule.readFileSync("./datab/usuarios/leveling.json"),
);
const intensityCalc = JSON.parse(
  fsModule.readFileSync("./datab/usuarios/level.json"),
);
let banMemberBypL = JSON.parse(
  fsModule.readFileSync("./datab/grupos/banchat.json"),
);
const preventFuture = JSON.parse(
  fsModule.readFileSync("./datab/usuarios/anticall.json"),
);
const banUserGroup = JSON.parse(
  fsModule.readFileSync("./datab/usuarios/banned.json"),
);
const { infocontador: getGroupChatM } = require("./armor/js/infocontador.js");
const { databoton: _manageGroupCh } = require("./armor/js/databoton.js");
const { infobemvindo: welcomeNewMut } = require("./armor/js/infobv.js");
const {
  infolistanegra: userChatInfo,
} = require("./armor/js/infolistanegra.js");
const { infopalavrao: isUserInGroup } = require("./armor/js/infopalavrao.js");
const { alteradores: groupChatAltr } = require("./menus/alteradores.js");
const { infobancarac: bankInfo } = require("./armor/js/infobancarac.js");
const { menu: renderMenu } = require("./menus/menu.js");
const { configbot: configureBot } = require("./menus/configurar.js");
const { hospedar: GroupChatHosp } = require("./menus/hospedar-heroku.js");
const { cmd_termux: termuxCommand } = require("./menus/comandos-termux.js");
const { menudono: GroupChatMenu } = require("./menus/dono.js");
const { infodono: EventChatInfo } = require("./menus/infodono.js");
const { adms: adminGroupCha } = require("./menus/adms.js");
const { efeitos: abilities } = require("./menus/efeitos.js");
const { menulogos: ChatMenuPresE } = require("./menus/menulogos.js");
const { menuprem: groupChatMenu } = require("./menus/menuprem.js");
const { brincadeiras: groupGames } = require("./menus/brincadeiras.js");
const {
  destrava: determineConc,
  destrava2: processGroupM,
} = require("./armor/destrava.js");
const { gitdobot: GitChatMonit } = require("./dono/gitdobot.js");
const { tabela: __groupChatMemb } = require("./armor/js/tabela");
const saveChatGroup = JSON.parse(fsModule.readFileSync("./dono/settings.json"));
const displayLogoEm = JSON.parse(fsModule.readFileSync("./logos/logos.json"));
const { conselhob: chatInteractG } = require("./armor/js/conselhob.js");
const { palavras: chatMessageWC } = require("./armor/js/conselhos.js");
const sanitizeLinks = JSON.parse(
  fsModule.readFileSync("./datab/ants/antilink.json"),
);
const postUniqueIds = JSON.parse(
  fsModule.readFileSync("./datab/ants/antifake.json"),
);
const uniqueGroupSh = JSON.parse(
  fsModule.readFileSync("./datab/ants/antilinkhard.json"),
);
const restrictImage = JSON.parse(
  fsModule.readFileSync("./datab/ants/antiimg.json"),
);
const filterStickCh = JSON.parse(
  fsModule.readFileSync("./datab/ants/antisticker.json"),
);
const removeUnwarrB = JSON.parse(
  fsModule.readFileSync("./datab/ants/antinotas.json"),
);
const antiSpamChat = JSON.parse(
  fsModule.readFileSync("./datab/ants/antictt.json"),
);
const Antidoc = JSON.parse(fsModule.readFileSync("./datab/ants/antidoc.json"));
const chatAccessLim = JSON.parse(
  fsModule.readFileSync("./datab/ants/antiloc.json"),
);
const convertToCSV = JSON.parse(
  fsModule.readFileSync("./datab/usuarios/antipv.json"),
);
const checkMessageH = JSON.parse(
  fsModule.readFileSync("./datab/ants/antivideo.json"),
);
const AudioContentF = JSON.parse(
  fsModule.readFileSync("./datab/ants/antiaudio.json"),
);
const wordInText = JSON.parse(
  fsModule.readFileSync("./datab/grupos/palavras.json"),
);
const validateInput = JSON.parse(
  fsModule.readFileSync("./datab/grupos/palavrão.json"),
);
const { ttthelp: resolveHelpIU } = require("./datab/ttt/TTTconfig/ttthelp");
const { tttme: tttTimerEnded } = require("./datab/ttt/TTTconfig/tttme");
var initializeCha = require("./datab/ttt/TTTconfig/tttset.json");
var chatRuleEnfor = require("./datab/ttt/TTTconfig/tttframe.json");
prefix = saveChatGroup.prefix;
crtt = handleChatRoy.crtt;
cdd = handleChatRoy.cdd;
logo = displayLogoEm.logo;
NomeDoBot = saveChatGroup.NomeDoBot;
NickDono = saveChatGroup.NickDono;
forwarding = handleChatRoy.forwarding;
numerodono = saveChatGroup.numerodono;
imgnazista = handleChatRoy.imgnazista;
verificado = handleChatRoy.verificado;
gifmenu = handleChatRoy.gifmenu;
imggay = handleChatRoy.imggay;
imgcorno = handleChatRoy.imgcorno;
imggostosa = handleChatRoy.imggostosa;
imggostoso = handleChatRoy.imggostoso;
imgfeio = handleChatRoy.imgfeio;
imggado = handleChatRoy.imggado;
imgvesgo = handleChatRoy.imgvesgo;
imgbebado = handleChatRoy.imgbebado;
fundo1 = handleChatRoy.fundo1;
fundo2 = handleChatRoy.fundo2;
linklogos = handleChatRoy.linklogos;
limitefl = enforceTimeLm.limitefl;
banChats = handleChatRoy.banChats;
dono2 = handleChatRoy.dono2;
dono3 = handleChatRoy.dono3;
dono4 = handleChatRoy.dono4;
dono5 = handleChatRoy.dono5;
offline = false;
numbernye = "0";
blocked = [];
hitt = [];
alekey = "ale652";
function secondsToHms(_processGroupM) {
  function padAddZeroIfL(placeholder) {
    return (placeholder < 10 ? "0" : "") + placeholder;
  }
  var ___fetchUserData = Math.floor(_processGroupM / 3600);
  var remainingHour = Math.floor((_processGroupM % 3600) / 60);
  var _processGroupM = Math.floor(_processGroupM % 60);
  return (
    padAddZeroIfL(___fetchUserData) +
    " Horas " +
    padAddZeroIfL(remainingHour) +
    " Minutos " +
    padAddZeroIfL(_processGroupM) +
    " Segundos"
  );
}
const filterUndelim = TemporaryWhos({
  logger: _whatsAppGroup().child({
    level: "debug",
    stream: "store",
  }),
});
filterUndelim.readFromFile("./baileys_store_multi.json");
setInterval(() => {
  filterUndelim.writeToFile("./baileys_store_multi.json");
}, 10000);
const { state: setStateWithE, saveState: _saveChatGroup } = checkFacebook(
  "./auth_info_multi.json",
);
const startAleGame = async () => {
  console.log(welcomeBanner.string);
  const whatsAppWebCh = WhatsAppWebAP({
    logger: _whatsAppGroup({
      level: "silent",
    }),
    printQRInTerminal: true,
    auth: setStateWithE,
  });
  filterUndelim.bind(whatsAppWebCh.ev);
  whatsAppWebCh.ev.on("chats.set", () => {
    console.log("Tem conversas", filterUndelim.chats.all());
  });
  whatsAppWebCh.ev.on("contacts.set", () => {
    console.log("Tem contatos", Object.values(filterUndelim.contacts));
  });
  const _handleGroupCh = async (
    { info: ______groupChatInfo },
    { jid: ___________chatGroupId },
  ) => {
    await whatsAppWebCh.presenceSubscribe(jid);
    await awaitMessageS(500);
    await whatsAppWebCh.sendPresenceUpdate("composing", jid);
    await awaitMessageS(2000);
    await whatsAppWebCh.sendPresenceUpdate("paused", jid);
    await whatsAppWebCh.sendMessage(jid, _groupChatInfo);
  };
  whatsAppWebCh.ev.on("creds.update", _saveChatGroup);
  whatsAppWebCh.ev.on(
    "group-participants.update",
    async (____groupChatInfo) => {
      const _whatsAppWebCh = await whatsAppWebCh.groupMetadata(
        ____groupChatInfo.id,
      );
      const _________groupChatId = await whatsAppWebCh.groupMetadata(
        ____groupChatInfo.id,
      );
      const ___whatsAppGroup = await _whatsAppWebCh.desc;
      const groupFilePath = JSON.parse(
        fsModule.readFileSync("./datab/grupos/adeuscara.json"),
      );
      const groupChatIds = [];
      for (i = 0; i < groupFilePath.length; ++i) {
        groupChatIds.push(groupFilePath[i].groupId);
      }
      console.log(____groupChatInfo);
      if (groupChatIds.indexOf(____groupChatInfo.id) >= 0) {
        if (____groupChatInfo.action == "add") {
          num = ____groupChatInfo.participants[0];
          var _____groupChatInfo = groupChatIds.indexOf(____groupChatInfo.id);
          if (
            groupFilePath[_____groupChatInfo].actived &&
            groupFilePath[_____groupChatInfo].number.indexOf(
              num.split("@")[0],
            ) >= 0
          ) {
            await whatsAppWebCh.sendMessage(_________groupChatId.id, {
              text: "*Olha quem deu as cara por aqui, sente o poder do ban cabaço*",
            });
            whatsAppWebCh.groupParticipantsUpdate(
              _________groupChatId.id,
              [____groupChatInfo.participants[0]],
              "remove",
            );
            return;
          }
        }
      }
      if (postUniqueIds.includes(____groupChatInfo.id)) {
        if (
          ____groupChatInfo.action === "add" &&
          !____groupChatInfo.participants[0].startsWith(55)
        ) {
          num = ____groupChatInfo.participants[0];
          whatsAppWebCh.sendMessage(_________groupChatId.id, {
            text: " ⛹️⛹️Bye Bye Estrangeiro...👋🏌️",
          });
          await awaitMessageS(1000);
          whatsAppWebCh.groupParticipantsUpdate(
            _________groupChatId.id,
            [____groupChatInfo.participants[0]],
            "remove",
          );
        }
      }
      if (!newUserWelder.includes(____groupChatInfo.id)) {
        return;
      }
      try {
        try {
          ppimg = await whatsAppWebCh.profilePictureUrl(
            ____groupChatInfo.participants[0],
          );
        } catch {
          ppimg = "https://telegra.ph/file/b5427ea4b8701bc47e751.jpg";
        }
        try {
          ppgp = await whatsAppWebCh.profilePictureUrl(_________groupChatId.id);
        } catch {
          ppgp = "https://image.flaticon.com/icons/png/512/124/124034.png";
        }
        shortpc = await GroupChatTool.get(
          "https://tinyurl.com/api-create.php?url=" + ppimg,
        );
        shortgc = await GroupChatTool.get(
          "https://tinyurl.com/api-create.php?url=" + ppgp,
        );
        const groupJids = [];
        const uniqueJids = [];
        for (let forEachWelcom of welcomeGroup) {
          groupJids.push(forEachWelcom.jid);
        }
        for (let selectJidInd of handleChatLea) {
          uniqueJids.push(selectJidInd.jid);
        }
        const isParticipant =
          uniqueJids.indexOf(____groupChatInfo.id) >= 0 ? true : false;
        const isPartOfGroup =
          groupJids.indexOf(____groupChatInfo.id) >= 0 ? true : false;
        if (____groupChatInfo.action === "add") {
          if (isPartOfGroup) {
            var _____groupChatInfo = groupJids.indexOf(____groupChatInfo.id);
            teks = welcomeGroup[_____groupChatInfo].msg
              .replace("#hora#", getTimestamp)
              .replace("#nomedogp#", _________groupChatId.subject)
              .replace(
                "#numerodele#",
                "@" + ____groupChatInfo.participants[0].split("@")[0],
              )
              .replace("#numerobot#", whatsAppWebCh.user.id)
              .replace("#prefixo#", prefix)
              .replace("#descrição#", ___whatsAppGroup);
          } else {
            teks = welcome(
              ____groupChatInfo.participants[0].split("@")[0],
              _________groupChatId.subject,
            );
          }
          let ImageBuffer = await getMessageBuf(ppimg);
          ran = randomItem(".jpg");
          await fsModule.writeFileSync(ran, ImageBuffer);
          fsModule.unlinkSync(ran);
          imgbuff = await getMessageBuf(
            "https://aleatoryapi.herokuapp.com/welcome?titulo=BEM%20VINDO(A)&nome=" +
              ____groupChatInfo.participants[0].split("@")[0] +
              "&perfil=" +
              shortpc.data +
              "&fundo=" +
              fundo1 +
              "&grupo=BEM VINDO AO GRUPO " +
              __whatsAppGroup(_________groupChatId.subject),
          );
          const imageMetadata = {
            image: imgbuff,
            mentions: ____groupChatInfo.participants,
            caption: teks,
          };
          whatsAppWebCh.sendMessage(_________groupChatId.id, imageMetadata);
        } else if (____groupChatInfo.action === "remove") {
          mem = ____groupChatInfo.participants[0];
          try {
            ppimg = await whatsAppWebCh.profilePictureUrl(
              mem.split("@")[0] + "@c.us",
            );
          } catch {
            ppimg = "https://telegra.ph/file/b5427ea4b8701bc47e751.jpg";
          }
          if (isParticipant) {
            var _____groupChatInfo = uniqueJids.indexOf(____groupChatInfo.id);
            teks = handleChatLea[_____groupChatInfo].msg
              .replace("#hora#", getTimestamp)
              .replace("#nomedogp#", _________groupChatId.subject)
              .replace(
                "#numerodele#",
                ____groupChatInfo.participants[0].split("@")[0],
              )
              .replace("#numerobot#", whatsAppWebCh.user.id)
              .replace("#prefixo#", prefix)
              .replace("#descrição#", ___whatsAppGroup);
          } else {
            teks = bye(____groupChatInfo.participants[0].split("@")[0]);
          }
          let firstParticip = await getMessageBuf(ppimg);
          ran = randomItem(".jpg");
          fsModule.writeFileSync(ran, firstParticip);
          imgbuff = await getMessageBuf(
            "https://aleatoryapi.herokuapp.com/welcome?titulo=Adeus&nome=" +
              ____groupChatInfo.participants[0].split("@")[0] +
              "&perfil=" +
              shortpc.data +
              "&fundo=" +
              fundo1 +
              "&grupo=SAIU DE " +
              __whatsAppGroup(_________groupChatId.subject),
          );
          const uniqueGroupCh = {
            image: imgbuff,
            caption: teks,
            mentions: ____groupChatInfo.participants,
          };
          whatsAppWebCh.sendMessage(_________groupChatId.id, uniqueGroupCh);
          fsModule.unlinkSync(ran);
        }
      } catch (_________errorMessage) {
        console.log(_________errorMessage);
      }
    },
  );
  whatsAppWebCh.ev.on("creds.update", _saveChatGroup);
  whatsAppWebCh.ev.on("group-participants.update", async (__whatsAppWebCh) => {
    const groupChatDesc = await whatsAppWebCh.groupMetadata(__whatsAppWebCh.id);
    const _______groupId = await whatsAppWebCh.groupMetadata(
      __whatsAppWebCh.id,
    );
    const chatDetails = await groupChatDesc.desc;
    if (!joinAndWelcom.includes(__whatsAppWebCh.id)) {
      return;
    }
    try {
      const jidList = [];
      const incomingChatJ = [];
      for (let _uniqueUserIds of welcomeNewGu4) {
        jidList.push(_uniqueUserIds.jid);
      }
      for (let collectInChat of _handleChatLea) {
        incomingChatJ.push(collectInChat.jid);
      }
      const participantJD =
        incomingChatJ.indexOf(__whatsAppWebCh.id) >= 0 ? true : false;
      const isUserWhatsAp =
        jidList.indexOf(__whatsAppWebCh.id) >= 0 ? true : false;
      if (__whatsAppWebCh.action === "add") {
        if (isUserWhatsAp) {
          var getUserIndex = jidList.indexOf(__whatsAppWebCh.id);
          teks = welcomeNewGu4[getUserIndex].msg
            .replace("#hora#", getTimestamp)
            .replace("#nomedogp#", _______groupId.subject)
            .replace(
              "#numerodele#",
              "@" + __whatsAppWebCh.participants[0].split("@")[0],
            )
            .replace("#numerobot#", whatsAppWebCh.user.id)
            .replace("#prefixo#", prefix)
            .replace("#descrição#", chatDetails);
        } else {
          teks = welcome(
            __whatsAppWebCh.participants[0].split("@")[0],
            _______groupId.subject,
          );
        }
        const formattedChat = {
          text: teks,
        };
        const chatParticips = {
          mentions: __whatsAppWebCh.participants,
        };
        whatsAppWebCh.sendMessage(
          _______groupId.id,
          formattedChat,
          chatParticips,
        );
      } else if (__whatsAppWebCh.action === "remove") {
        mem = __whatsAppWebCh.participants[0];
        if (participantJD) {
          var getUserIndex = incomingChatJ.indexOf(__whatsAppWebCh.id);
          teks = _handleChatLea[getUserIndex].msg
            .replace("#hora#", getTimestamp)
            .replace("#nomedogp#", _______groupId.subject)
            .replace(
              "#numerodele#",
              __whatsAppWebCh.participants[0].split("@")[0],
            )
            .replace("#numerobot#", whatsAppWebCh.user.id)
            .replace("#prefixo#", prefix)
            .replace("#descrição#", chatDetails);
        } else {
          teks = bye(__whatsAppWebCh.participants[0].split("@")[0]);
        }
        const formattedMess = {
          text: teks,
        };
        const participants = {
          mentions: __whatsAppWebCh.participants,
        };
        whatsAppWebCh.sendMessage(
          _______groupId.id,
          formattedMess,
          participants,
        );
        fsModule.unlinkSync(ran);
      }
    } catch (errorLog) {
      console.log(errorLog);
    }
  });
  whatsAppWebCh.ev.on("CB:action,,battery", (checkBattery) => {
    const currentBatter = checkBattery[2][0][1].value;
    const batteryLevel = parseInt(currentBatter);
    battre = batteryLevel;
    if (checkBattery[2][0][1].live == "true") {
      charging = true;
    }
    if (checkBattery[2][0][1].live == "false") {
      charging = false;
    }
    console.log(checkBattery[2][0][1]);
    console.log(
      chatMessageHl("Carga da bateria: " + batteryLevel + "%", "pink"),
    );
  });
  whatsAppWebCh.ev.on("auth-state.update", () => _saveChatGroup());
  whatsAppWebCh.ev.on(
    "messages.upsert",
    async ({ messages: _____chatMessages }) => {
      try {
        const messageIndex = _____chatMessages[0];
        if (!messageIndex.message) {
          return;
        }
        const messageType = Object.keys(messageIndex.message)[0];
        _saveChatGroup();
        global.prefix;
        global.blocked;
        const stringMessage = JSON.stringify(messageIndex.message);
        const chatTimestamP = require("performance-now");
        const messageSender = messageIndex.key.remoteJid;
        var determineAndP =
          messageType === "conversation"
            ? messageIndex.message.conversation
            : messageType == "imageMessage"
              ? messageIndex.message.imageMessage.caption
              : messageType == "videoMessage"
                ? messageIndex.message.videoMessage.caption
                : messageType == "extendedTextMessage"
                  ? messageIndex.message.extendedTextMessage.text
                  : messageType == "buttonsResponseMessage"
                    ? messageIndex.message.buttonsResponseMessage
                        .selectedButtonId
                    : messageType == "listResponseMessage"
                      ? messageIndex.message.listResponseMessage
                          .singleSelectReply.selectedRowId
                      : messageType == "templateButtonReplyMessage"
                        ? messageIndex.message.templateButtonReplyMessage
                            .selectedId
                        : "";
        if (messageType === "conversation") {
          bady = messageIndex.message.conversation;
        } else if (messageType == "imageMessage") {
          bady = messageIndex.message.imageMessage.caption;
        } else if (messageType == "videoMessage") {
          bady = messageIndex.message.videoMessage.caption;
        } else if (messageType == "extendedTextMessage") {
          bady = messageIndex.message.extendedTextMessage.text;
        } else if (
          messageIndex.message.listResponseMessage &&
          messageIndex.message.listResponseMessage.singleSelectReply
            .selectedRowId
        ) {
          bady =
            messageIndex.message.listResponseMessage.singleSelectReply
              .selectedRowId;
        } else {
          bady = "";
        }
        if (messageType === "conversation") {
          budy = messageIndex.message.conversation;
        } else if (messageType === "extendedTextMessage") {
          budy = messageIndex.message.extendedTextMessage.text;
        } else {
          budy = "";
        }
        if (messageType == "buttonsResponseMessage") {
          button =
            messageIndex.message.buttonsResponseMessage.selectedDisplayText;
        } else {
          button = "";
        }
        if (messageType == "buttonsResponseMessage") {
          button = messageIndex.message.buttonsResponseMessage.selectedButtonId;
        } else {
          button = "";
        }
        if (messageType == "listResponseMessage") {
          listMessage = messageIndex.message.listResponseMessage.title;
        } else {
          listMessage = "";
        }
        const groupchatId = (
          preparesWhats,
          calculateRain,
          formatMessage,
          messagePartSe,
        ) => {
          const convertToMin = {
            title: calculateRain,
            description: formatMessage,
            buttonText: "Escolha aqui",
            footerText: "Selecione",
            listType: 1,
            sections: messagePartSe,
          };
          const rainMessage = {
            listMessage: convertToMin,
          };
          po = whatsAppWebCh.prepareMessageFromContent(
            preparesWhats,
            rainMessage,
            {},
          );
          return whatsAppWebCh.relayWAMessage(po, {
            waitForAck: true,
          });
        };
        if (messageType == "listResponseMessage") {
          listmes = messageIndex.message.listResponseMessage.title;
        } else {
          listmes = "";
        }
        var _messageIndex =
          messageType === "conversation" && messageIndex.message.conversation
            ? messageIndex.message.conversation
            : messageType == "imageMessage" &&
                messageIndex.message.imageMessage.caption
              ? messageIndex.message.imageMessage.caption
              : messageType == "videoMessage" &&
                  messageIndex.message.videoMessage.caption
                ? messageIndex.message.videoMessage.caption
                : messageType == "extendedTextMessage" &&
                    messageIndex.message.extendedTextMessage.text
                  ? messageIndex.message.extendedTextMessage.text
                  : "";
        const arrayIndex =
          Object.keys(messageIndex.message)[0] == "stickerMessage"
            ? messageIndex.message.stickerMessage.fileSha256.toString("base64")
            : "";
        const _userInput = _messageIndex
          .slice(0)
          .trim()
          .split(/ +/)
          .shift()
          .toLowerCase();
        const envelopedData = determineAndP.startsWith(prefix);
        const __messageIndex = envelopedData
          ? determineAndP
              .slice(1)
              .trim()
              .split(/ +/)
              .shift()
              .toLocaleLowerCase()
          : null;
        const __saveChatGroup = determineAndP.substring(
          determineAndP.indexOf(" ") + 1,
        );
        const ___messageIndex = determineAndP.trim().split(/ +/).slice(1);
        const ___saveChatGroup =
          whatsAppWebCh.user.id.split(":")[0] + "@s.whatsapp.net";
        const initialIndex = determineAndP.split(/ +/g);
        const ____messageIndex = determineAndP;
        const _____messageIndex = determineAndP;
        const userInteract = messageIndex.key.remoteJid.endsWith("@g.us");
        const ______messageIndex = ["0@s.whatsapp.net"];
        const ChatMessageCn = ___messageIndex.join(" ");
        const chatMessages = userInteract
          ? messageIndex.key.participant
          : messageIndex.key.remoteJid;
        const messageInfo = messageIndex.pushName ? messageIndex.pushName : "";
        const initiateChat = userInteract
          ? await whatsAppWebCh.groupMetadata(messageSender)
          : "";
        const parseMessage = userInteract ? initiateChat.subject : "";
        const saveChat = userInteract ? initiateChat.desc : "";
        const getMessageByA = userInteract ? initiateChat.participants : "";
        const getTaxonomies = userInteract ? getGroupAdmIn(getMessageByA) : "";
        const _______messageIndex = [
          saveChatGroup.numerodono + "@s.whatsapp.net",
          handleChatRoy.dono1 + "@s.whatsapp.net",
          handleChatRoy.dono2 + "@s.whatsapp.net",
          handleChatRoy.dono3 + "@s.whatsapp.net",
          handleChatRoy.dono4 + "@s.whatsapp.net",
          handleChatRoy.dono5 + "@s.whatsapp.net",
          handleChatRoy.dono6 + "@s.whatsapp.net",
        ];
        const {
          infosorteio: _placeholder,
        } = require("./armor/js/infosorteio.js");
        const { mensagens: processChat } = require("./armor/js/aleatoria.js");
        const { sortear: typeSpecificB } = require("./armor/js/aleatoria.js");
        const ________messageIndex = languageEmoji.includes(chatMessages);
        var _________messageIndex =
          processChat[Math.floor(Math.random() * processChat.length)];
        const chatMessage = {
          espere: "" + _________messageIndex,
          successo: "️❬ ✔ ❭ Sucesso 🖤",
          levelon: "❬ ✔ ❭ *leveling* *ativado*",
          leveloff: "❬ X ❭  *leveling* *desativado*",
          levelnoton: "❬ X ❭ *leveling não ativado*",
          levelnol: "*error* 0 °-°",
          error: {},
          msg: {},
        };
        chatMessage.error.stick = "*falhou, tente novamente ^_^*";
        chatMessage.error.Iv = "Link invalido ☹️";
        chatMessage.msg.grupo =
          "[❗] Este comando só pode ser usado em grupos! ❌";
        chatMessage.msg.premium =
          "[❗] ESTE PEDIDO É SO PARA *USUÁRIOS PREMIUMS*";
        chatMessage.msg.mod =
          "[❗] ESTE PEDIDO É ESPECÍFICO PARA USUARIO MOD " +
          saveChatGroup.NickDono +
          "*";
        chatMessage.msg.banido =
          "❌ Você foi banido de utilizar os comandos, entre em contato com o proprietário pra saber o porque ❌";
        chatMessage.msg.donosmt =
          "[❗] Este é um recurso especial para o proprietário ❌";
        chatMessage.msg.donosmt2 =
          "[❗] Este é um recurso especial para o proprietário ❌";
        chatMessage.msg.adm =
          "[❗] Este comando só pode ser usado por administradores de grupo! ❌";
        chatMessage.msg.Badmin =
          " [❗] Este comando só pode ser usado quando o bot se torna administrador! ❌";
        enviar = chatMessage;
        const createAndSave = messageIndex.quoted
          ? messageIndex.quoted
          : messageIndex;
        const internalIndex = messageIndex.key.fromMe ? true : false;
        const __________messageIndex =
          _______messageIndex.includes(chatMessages) || internalIndex;
        const ___________messageIndex =
          saveChatGroup.numerodono.includes(chatMessages);
        const firstIndex = handlePremium.includes(chatMessages);
        const minifiedPlace = getTaxonomies.includes(___saveChatGroup) || false;
        const encryptedText = getTaxonomies.includes(chatMessages) || false;
        const index = userInteract
          ? joinAndWelcom.includes(messageSender)
          : true;
        const storeChatData = userInteract
          ? userVoting.includes(messageSender)
          : false;
        const secretChatRef = userInteract
          ? manageUserExM.includes(messageSender)
          : true;
        const _messageCount = userInteract
          ? isContentRat4.includes(messageSender)
          : true;
        const firstMessage = userInteract
          ? manageGroupCh.includes(messageSender)
          : false;
        const messageTypePs = userInteract
          ? mergeGroupCha.includes(messageSender)
          : false;
        const _firstMessage = banUserGroup.includes(chatMessages);
        const encoderUnique = userInteract
          ? postUniqueIds.includes(messageSender)
          : false;
        const ____________messageIndex = userInteract
          ? antiSpamChat.includes(messageSender)
          : false;
        const _groupChatPart = userInteract
          ? sanitizeLinks.includes(messageSender)
          : false;
        const chatMessageId = userInteract
          ? _rateLimit.includes(messageSender)
          : false;
        const groupDataTrak = highlightChat.includes(chatMessages);
        const ChatConvoID = userInteract
          ? uniqueGroupSh.includes(messageSender)
          : false;
        const _____________messageIndex = userInteract
          ? AudioContentF.includes(messageSender)
          : false;
        const groupId = userInteract
          ? restrictImage.includes(messageSender)
          : false;
        const encryptedId = userInteract
          ? filterStickCh.includes(messageSender)
          : false;
        const _groupChatMsg = userInteract
          ? removeUnwarrB.includes(messageSender)
          : false;
        const ______________messageIndex = userInteract
          ? Antidoc.includes(messageSender)
          : false;
        const _______________messageIndex = userInteract
          ? chatAccessLim.includes(messageSender)
          : false;
        const messageDecor = userInteract
          ? checkMessageH.includes(messageSender)
          : false;
        const ________________messageIndex =
          enhanceChatEx.includes(chatMessages);
        const messageId = convertToCSV.indexOf("Ativado") >= 0 ? true : false;
        const _messageId = preventFuture.indexOf("Ativado") >= 0 ? true : false;
        const _________________messageIndex = userInteract
          ? validateInput.includes(messageSender)
          : false;
        const __________________messageIndex = messageType == "viewOnceMessage";
        const ___________________messageIndex = userInteract
          ? ensureUniqueD.includes(messageSender)
          : false;
        const ____________________messageIndex = userInteract
          ? newUserWelder.includes(messageSender)
          : false;
        const _____________________messageIndex =
          formatDateAsH.includes(chatMessages);
        const ______________________messageIndex = userInteract
          ? playerLevelup.includes(messageSender)
          : false;
        const _storeChatData = userInteract
          ? banMemberBypL.includes(messageSender)
          : false;
        const _______________________messageIndex = {
          fromMe: false,
          participant: "0@s.whatsapp.net",
          ...(messageSender
            ? {
                remoteJid: "status@broadcast",
              }
            : {}),
        };
        const _chatMessages = {
          key: _______________________messageIndex,
          message: {
            imageMessage: {
              url: "https://mmg.whatsapp.net/d/f/At0x7ZdIvuicfjlf9oWS6A3AR9XPh0P-hZIVPLsI70nM.enc",
              mimetype: "image/jpeg",
              caption: "" + NomeDoBot,
              jpegThumbnail: fsModule.readFileSync("./logos/logo2.jpg"),
            },
          },
        };
        const chatGroupId = async (translateText) => {
          try {
            if (messageType == "imageMessage") {
              return;
            }
            if (messageType == "audioMessage") {
              return;
            }
            if (messageType == "stickerMessage") {
              return;
            }
            const fetchTranslTx = await groupChatRef(
              "https://api.simsimi.net/v2/?text=" + translateText + "&lc=pt",
              {
                method: "GET",
              },
            );
            const translationIs = await fetchTranslTx.json();
            return translationIs.success;
          } catch {
            return;
          }
        };
        const _messageType = async function (_initializeCha) {
          let groupMetadata = [];
          let groupIdsArray = [];
          let emptyGroupIdT = [];
          for (c of _initializeCha) {
            groupIdsArray.push(c.id);
          }
          for (d of groupIdsArray) {
            if (d && d.includes("g.us")) {
              emptyGroupIdT.push(d);
            }
          }
          for (e of emptyGroupIdT) {
            let _groupMetadata = await whatsAppWebCh.groupMetadata(e);
            groupMetadata.push(_groupMetadata);
          }
          return groupMetadata;
        };
        const ________________________messageIndex = (chatThreadAln) => {
          if (generateChatT.find(chatThreadAln)[0]) {
            return true;
          }
          return false;
        };
        const _chatMessageId = dateHandler()
          .tz("America/Sao_Paulo")
          .format("HH:mm:ss");
        if (_chatMessageId > "00:00:00") {
          var morningGreet = "Boa madrugada";
        }
        if (_chatMessageId > "05:30:00") {
          var morningGreet = "Bom dia";
        }
        if (_chatMessageId > "12:00:00") {
          var morningGreet = "Boa tarde";
        }
        if (_chatMessageId > "19:00:00") {
          var morningGreet = "Boa noite";
        }
        const _chatGroupId = (__________whatsAppChatB) => {
          const ___messageData = {
            text: __________whatsAppChatB,
          };
          const messageReferr = {
            quoted: messageIndex,
          };
          whatsAppWebCh.sendMessage(
            messageSender,
            ___messageData,
            messageReferr,
          );
        };
        const _________________________messageIndex = async (
          _______________________placeholder,
          args,
        ) => {
          const _downloadedWha = await downloadWhats(
            _______________________placeholder,
            args,
          );
          let bufferBuilder = Buffer.from([]);
          for await (const dataChunk of _downloadedWha) {
            bufferBuilder = Buffer.concat([bufferBuilder, dataChunk]);
          }
          return bufferBuilder;
        };
        const __________________________messageIndex = (
          whatsAppChatS,
          botSticker,
          chatMessageQu,
        ) => {
          const whatsAppStick = {
            sticker: botSticker,
          };
          const referencedChm = {
            quoted: chatMessageQu,
          };
          whatsAppWebCh.sendMessage(
            whatsAppChatS,
            whatsAppStick,
            referencedChm,
          );
        };
        const anonFunc = (__________whatsAppImage) => {
          const ___________whatsAppImage = {
            image: __________whatsAppImage,
          };
          const _____quoteIndex = {
            quoted: messageIndex,
          };
          whatsAppWebCh.sendMessage(
            messageSender,
            ___________whatsAppImage,
            _____quoteIndex,
          );
        };
        const __handleGroupCh = (whatsappSend, messageText) => {
          const ___whatsAppMsg = {
            text: messageText,
          };
          whatsAppWebCh.sendMessage(whatsappSend, ___whatsAppMsg);
        };
        const ___________________________messageIndex = (
          _____whatsAppChatB,
          userIdsForNew,
          checkMention,
        ) => {
          if (
            checkMention == null ||
            checkMention == undefined ||
            checkMention == false
          ) {
            whatsAppWebCh.sendMessage(messageSender, {
              text: _____whatsAppChatB.trim(),
              mentions: userIdsForNew,
            });
          } else {
            whatsAppWebCh.sendMessage(messageSender, {
              text: _____whatsAppChatB.trim(),
              mentions: userIdsForNew,
            });
          }
        };
        const __groupChatMsg = (
          groupChatText,
          participantQu,
          participantId,
          ____chatMessageId,
        ) => {
          const ________whatsAppGroup = {
            conversation: "" + ____chatMessageId,
          };
          whatsAppWebCh.sendMessage(
            messageSender,
            groupChatText,
            participantQu,
            {
              quoted: {
                key: {
                  fromMe: false,
                  participant: "" + participantId,
                  ...(messageSender
                    ? {
                        remoteJid: messageSender,
                      }
                    : {}),
                },
                message: ________whatsAppGroup,
              },
            },
          );
        };
        const ____________________________messageIndex = [];
        for (let welcomeGroupJ of welcomeGroup) {
          ____________________________messageIndex.push(welcomeGroupJ.jid);
        }
        const UniqueId = [];
        for (let groupIdIndex of _groupChatMemb) {
          UniqueId.push(groupIdIndex.jid);
        }
        const chatGroupInfo = [];
        for (let chatRoomItem of handleChatLea) {
          chatGroupInfo.push(chatRoomItem.jid);
        }
        const placeholderN =
          ____________________________messageIndex.indexOf(messageSender) >= 0
            ? true
            : false;
        const _messageTypeTo =
          chatGroupInfo.indexOf(messageSender) >= 0 ? true : false;
        const _____________________________messageIndex = [];
        for (let chatMemberId of welcomeNewGu4) {
          _____________________________messageIndex.push(chatMemberId.jid);
        }
        const memBasePtr = [];
        for (let extractJids of _handleChatLea) {
          memBasePtr.push(extractJids.jid);
        }
        const ______________________________messageIndex =
          _____________________________messageIndex.indexOf(messageSender) >= 0
            ? true
            : false;
        const saveAndFormat =
          memBasePtr.indexOf(messageSender) >= 0 ? true : false;
        const __placeholder = async (
          whatsAppMsg,
          groupChatTool,
          groupChatCafe,
          originalMsg,
          handleMention,
        ) => {
          console.log("done");
          let contentType = "";
          let chatHeaders = await GroupChatTool.head(groupChatTool);
          contentType = chatHeaders.headers["content-type"];
          if (contentType.split("/")[1] === "gif") {
            const whatsappPlace = {
              quoted: originalMsg,
            };
            return whatsAppWebCh.sendMessage(
              whatsAppMsg,
              {
                video: await getMessageBuf(groupChatTool),
                caption: groupChatCafe,
                gifPlayback: true,
                mentions: handleMention ? handleMention : [],
              },
              whatsappPlace,
            );
          }
          var ContentType = contentType.split("/")[0] + "Message";
          if (contentType === "application/pdf") {
            const groupChatCaTm = {
              quoted: originalMsg,
            };
            return whatsAppWebCh.sendMessage(
              whatsAppMsg,
              {
                document: await getMessageBuf(groupChatTool),
                mimetype: "application/pdf",
                caption: groupChatCafe,
                mentions: handleMention ? handleMention : [],
              },
              groupChatCaTm,
            );
          }
          var ContentType = contentType.split("/")[0] + "Message";
          if (contentType === "application/apk") {
            const ___originalMsg = {
              quoted: originalMsg,
            };
            return whatsAppWebCh.sendMessage(
              whatsAppMsg,
              {
                document: await getMessageBuf(groupChatTool),
                mimetype: "application/apk",
                caption: groupChatCafe,
                mentions: handleMention ? handleMention : [],
              },
              ___originalMsg,
            );
          }
          if (contentType.split("/")[0] === "image") {
            const maintainChatG = {
              quoted: originalMsg,
            };
            return whatsAppWebCh.sendMessage(
              whatsAppMsg,
              {
                image: await getMessageBuf(groupChatTool),
                caption: groupChatCafe,
                mentions: handleMention ? handleMention : [],
              },
              maintainChatG,
            );
          }
          if (contentType.split("/")[0] === "video") {
            const chatMessageRe = {
              quoted: originalMsg,
            };
            return whatsAppWebCh.sendMessage(
              whatsAppMsg,
              {
                video: await getMessageBuf(groupChatTool),
                caption: groupChatCafe,
                mentions: handleMention ? handleMention : [],
              },
              chatMessageRe,
            );
          }
          if (contentType.split("/")[0] === "audio") {
            const originalQuote = {
              quoted: originalMsg,
            };
            return whatsAppWebCh.sendMessage(
              whatsAppMsg,
              {
                audio: await getMessageBuf(groupChatTool),
                caption: groupChatCafe,
                mentions: handleMention ? handleMention : [],
                mimetype: "audio",
              },
              originalQuote,
            );
          }
          if (contentType.split("/")[0] === "aplication") {
            const _originalGroup = {
              quoted: originalMsg,
            };
            return whatsAppWebCh.sendMessage(
              whatsAppMsg,
              {
                audio: await getMessageBuf(groupChatTool),
                caption: groupChatCafe,
                mentions: handleMention ? handleMention : [],
                mimetype: "document",
              },
              _originalGroup,
            );
          }
        };
        const arrayManip = async (
          messageCreatU,
          messageCreatn,
          normalizedMsC = "",
          eventAttendee = [],
        ) => {
          if (eventAttendee.length > 0) {
            normalizedMsC = normalizeMention(
              messageCreatU,
              normalizedMsC,
              eventAttendee,
            );
          }
          const epochTimeInSe = Date.now() / 10000;
          const currentEpoch = epochTimeInSe.toString();
          let _____messageType = "";
          function sendWelcomeCh(groupChatMsg, userIdenties, welcomeMentor) {
            sendWhatsAppT.head(
              groupChatMsg,
              function (userProfile, ___groupChatMemb, groupName) {
                _____messageType = ___groupChatMemb.headers["content-type"];
                sendWhatsAppT(groupChatMsg)
                  .pipe(fsModule.createWriteStream(userIdenties))
                  .on("close", welcomeMentor);
              },
            );
          }
          sendWelcomeCh(messageCreatn, currentEpoch, async function () {
            console.log("done");
            let currentEpochF = fsModule.readFileSync(currentEpoch);
            let constructedIn = _____messageType.split("/")[0] + "Message";
            if (_____messageType === "image/gif") {
              constructedIn = video;
              _____messageType = mimeTypeMap.gif;
            }
            if (_____messageType.split("/")[0] === "audio") {
              _____messageType = mimeTypeMap.mp4Audio;
            }
            const mentionedJid = {
              mentionedJid: eventAttendee,
            };
            const chatEpochMsg = {
              type: currentEpochF,
              mimetype: _____messageType,
              caption: normalizedMsC,
              contextInfo: mentionedJid,
            };
            const ___quotedMessage = {
              quoted: messageIndex,
            };
            whatsAppWebCh.sendMessage(
              messageCreatU,
              chatEpochMsg,
              ___quotedMessage,
            );
            fsModule.unlinkSync(currentEpoch);
          });
        };
        function containsNonAs(userJabberId) {
          for (
            let userJabberIdE = 0, userJabberIdL = userJabberId.length;
            userJabberIdE < userJabberIdL;
            userJabberIdE++
          ) {
            if (userJabberId.charCodeAt(userJabberIdE) > 255) {
              return true;
            }
          }
          return false;
        }
        const conversation = (
          _whatsappChat,
          ______whatsAppChatB,
          whatsappFoot,
          dataArray = [],
          chatGroupInit = {},
        ) => {
          const _ChatMessage = {
            contentText: ______whatsAppChatB,
            footerText: whatsappFoot,
            buttons: dataArray,
            headerType: 1,
          };
          const ________chatMessage = _ChatMessage;
          whatsAppWebCh.sendMessage(
            _whatsappChat,
            ________chatMessage,
            MessageClass.buttonsMessage,
            chatGroupInit,
          );
        };
        const _initialIndex = async (
          chatId,
          _whatsAppChatB,
          chatFooter,
          whatsAppChatG,
          emptyArray = [],
          groupChatStor = {},
        ) => {
          kma = whatsAppChatG;
          if (verificado === true) {
            const chatImageInfo = {
              image: kma,
            };
            const quotedChatMsj = {
              quoted: _chatMessages,
            };
            mhan = await whatsAppWebCh.prepareMessage(
              messageSender,
              chatImageInfo,
              quotedChatMsj,
            );
          } else {
            const ____imageData = {
              image: kma,
            };
            const includedChatM = {
              quoted: messageIndex,
            };
            mhan = await whatsAppWebCh.prepareMessage(
              messageSender,
              ____imageData,
              includedChatM,
            );
          }
          const WhatsAppPrep = {
            imageMessage: mhan.message.imageMessage,
            contentText: _whatsAppChatB,
            footerText: chatFooter,
            buttons: emptyArray,
            headerType: 4,
          };
          const groupChatReq = WhatsAppPrep;
          whatsAppWebCh.sendMessage(
            chatId,
            groupChatReq,
            MessageClass.buttonsMessage,
            groupChatStor,
          );
        };
        const fetchInitialG = async (
          senderId,
          contentText,
          additionalCha,
          chatMediaSink,
          secretKey,
          futureItems = [],
          formData = {},
        ) => {
          media = chatMediaSink;
          kma = secretKey;
          const chatMedia = {
            document: media,
          };
          mhan = await whatsAppWebCh.prepareMessage(
            messageSender,
            chatMedia,
            kma,
          );
          const _whatsappGroup = {
            documentMessage: messageIndex.message.documentMessage,
            contentText: contentText,
            footerText: additionalCha,
            buttons: futureItems,
            headerType: "DOCUMENT",
          };
          const finalMessage = _whatsappGroup;
          whatsAppWebCh.sendMessage(
            senderId,
            finalMessage,
            MessageClass.buttonsMessage,
            formData,
          );
        };
        const _groupChatRef = async (
          toWhatsAppReq,
          ______chatMessage,
          whatsAppFootG,
          preparedVideo,
          _emptyArray = [],
          chatGroupData = {},
        ) => {
          kma = preparedVideo;
          const videoMessage = {
            video: kma,
          };
          mhan = await whatsAppWebCh.prepareMessage(
            messageSender,
            videoMessage,
          );
          const messageObject = {
            videoMessage: mhan.message.videoMessage,
            contentText: ______chatMessage,
            footerText: whatsAppFootG,
            buttons: _emptyArray,
            headerType: 5,
          };
          const messageCompos = messageObject;
          whatsAppWebCh.sendMessage(
            toWhatsAppReq,
            messageCompos,
            MessageClass.buttonsMessage,
            chatGroupData,
          );
        };
        if (!messageIndex.key.remoteJid.endsWith("@g.us") && offline) {
          if (!messageIndex.key.fromMe) {
            if (isUserAway(messageIndex.key.remoteJid)) {
              return;
            }
            sendAFKNotice(messageIndex.key.remoteJid);
            heheh = ms(Date.now() - waktuafk);
            const packedList = {
              text:
                "*Com licença @" +
                saveChatGroup.numerodono +
                " Atualmente offline!*\n\n*Razão :* " +
                alasanafk +
                "\n*Desde as :* " +
                heheh.hours +
                " Hora, " +
                heheh.minutes +
                " Minuto, " +
                heheh.seconds +
                " Segundos atrás\n",
            };
            const targetJids = {
              mentionedJid: [saveChatGroup.numerodono + "@s.whatsapp.net"],
            };
            whatsAppWebCh.sendMessage(messageIndex.key.remoteJid, packedList, {
              quoted: messageIndex,
              contextInfo: targetJids,
            });
          }
        }
        if (messageIndex.key.remoteJid.endsWith("@g.us") && offline) {
          if (!messageIndex.key.fromMe) {
            if (messageIndex.message.extendedTextMessage != undefined) {
              if (
                messageIndex.message.extendedTextMessage.contextInfo !=
                undefined
              ) {
                if (
                  messageIndex.message.extendedTextMessage.contextInfo
                    .mentionedJid != undefined
                ) {
                  for (let userJidsFromT of messageIndex.message
                    .extendedTextMessage.contextInfo.mentionedJid) {
                    if (
                      userJidsFromT ===
                      saveChatGroup.numerodono + "@s.whatsapp.net"
                    ) {
                      if (isUserAway(messageIndex.key.remoteJid)) {
                        return;
                      }
                      sendAFKNotice(messageIndex.key.remoteJid);
                      heheh = ms(Date.now() - waktuafk);
                      const offlineNotice = {
                        text:
                          "*Com licença @" +
                          saveChatGroup.numerodono +
                          " Atualmente offline!*\n\n*Razão :* " +
                          alasanafk +
                          "\n*Desde as :* " +
                          heheh.hours +
                          " Horas, " +
                          heheh.minutes +
                          " Minutos, " +
                          heheh.seconds +
                          " Segundos atrás\n",
                      };
                      const offlineStatus = {
                        mentionedJid: [
                          saveChatGroup.numerodono + "@s.whatsapp.net",
                        ],
                      };
                      whatsAppWebCh.sendMessage(
                        messageIndex.key.remoteJid,
                        offlineNotice,
                        {
                          quoted: messageIndex,
                          contextInfo: offlineStatus,
                        },
                      );
                    }
                  }
                }
              }
            }
          }
        }
        if (_storeChatData && !encryptedText && !__________messageIndex) {
          if (!encryptedText && !__________messageIndex) {
            return;
          }
          if (budy.toLowerCase().startsWith("unbangp")) {
            if (envelopedData && !_storeChatData && !encryptedText) {
              return _chatGroupId(
                "Este grupo esta banido, ou seja não estou ouvindo ninguém",
              );
            }
            let _findAndRemove = banMemberBypL.indexOf(messageSender);
            banMemberBypL.splice(_findAndRemove, 1);
            fsModule.writeFileSync(
              "./datab/grupos/banchat.json",
              JSON.stringify(banMemberBypL),
            );
            _chatGroupId("Grupo desbanido...");
          }
        }
        const _______________________________messageIndex =
          getUserLevel(chatMessages);
        var saveGroupChat = "Bronze I🥉";
        if (_______________________________messageIndex === 1) {
          saveGroupChat = "Bronze  I🥉";
        } else if (_______________________________messageIndex === 2) {
          saveGroupChat = "Bronze II🥉";
        } else if (_______________________________messageIndex === 3) {
          saveGroupChat = "Bronze  III🥉";
        } else if (_______________________________messageIndex === 4) {
          saveGroupChat = "Bronze  IV🥉";
        } else if (_______________________________messageIndex === 5) {
          saveGroupChat = "Bronze  V🥉";
        } else if (_______________________________messageIndex === 6) {
          saveGroupChat = "Prata I🥈";
        } else if (_______________________________messageIndex === 7) {
          saveGroupChat = "Prata II🥈";
        } else if (_______________________________messageIndex === 8) {
          saveGroupChat = "Prata III🥈";
        } else if (_______________________________messageIndex === 9) {
          saveGroupChat = "Prata IV🥈";
        } else if (_______________________________messageIndex === 10) {
          saveGroupChat = "Prata V🥈";
        } else if (_______________________________messageIndex === 11) {
          saveGroupChat = "Ouro I🥇";
        } else if (_______________________________messageIndex === 12) {
          saveGroupChat = "Ouro II🥇";
        } else if (_______________________________messageIndex === 13) {
          saveGroupChat = "Ouro III🥇";
        } else if (_______________________________messageIndex === 14) {
          saveGroupChat = "Ouro IV🥇";
        } else if (_______________________________messageIndex === 15) {
          saveGroupChat = "Ouro V🥇";
        } else if (_______________________________messageIndex === 16) {
          saveGroupChat = "Campeão I🏆";
        } else if (_______________________________messageIndex === 17) {
          saveGroupChat = "Campeão II🏆";
        } else if (_______________________________messageIndex === 18) {
          saveGroupChat = "Campeão III🏆";
        } else if (_______________________________messageIndex === 19) {
          saveGroupChat = "Campeão IV🏆";
        } else if (_______________________________messageIndex === 20) {
          saveGroupChat = "Campeão V🏆";
        } else if (_______________________________messageIndex === 21) {
          saveGroupChat = "Diamante I 💎";
        } else if (_______________________________messageIndex === 22) {
          saveGroupChat = "Diamante II 💎";
        } else if (_______________________________messageIndex === 23) {
          saveGroupChat = "Diamante III 💎";
        } else if (_______________________________messageIndex === 24) {
          saveGroupChat = "Diamante IV 💎";
        } else if (_______________________________messageIndex === 25) {
          saveGroupChat = "Diamante V 💎";
        } else if (_______________________________messageIndex === 26) {
          saveGroupChat = "Mestre I 🐂";
        } else if (_______________________________messageIndex === 27) {
          saveGroupChat = "Mestre II 🐂";
        } else if (_______________________________messageIndex === 28) {
          saveGroupChat = "Mestre III 🐂";
        } else if (_______________________________messageIndex === 29) {
          saveGroupChat = "Mestre IV 🐂";
        } else if (_______________________________messageIndex === 30) {
          saveGroupChat = "Mestre V 🐂";
        } else if (_______________________________messageIndex === 31) {
          saveGroupChat = "Mítico I 🔮";
        } else if (_______________________________messageIndex === 32) {
          saveGroupChat = "Mítico II 🔮";
        } else if (_______________________________messageIndex === 33) {
          saveGroupChat = "Mítico III 🔮";
        } else if (_______________________________messageIndex === 34) {
          saveGroupChat = "Mítico IV 🔮";
        } else if (_______________________________messageIndex === 35) {
          saveGroupChat = "Mítico V 🔮";
        } else if (_______________________________messageIndex === 36) {
          saveGroupChat = "God I🕴";
        } else if (_______________________________messageIndex === 37) {
          saveGroupChat = "God II🕴";
        } else if (_______________________________messageIndex === 38) {
          saveGroupChat = "God III🕴";
        } else if (_______________________________messageIndex === 39) {
          saveGroupChat = "God IV🕴";
        } else if (_______________________________messageIndex === 40) {
          saveGroupChat = "God V🕴";
        } else if (_______________________________messageIndex > 41) {
          saveGroupChat = "🛐Grande Mestre🛐";
        }
        if (userInteract && ______________________messageIndex) {
          const ___messageCount = getUserLevel(chatMessages);
          const userLevelId = getLevelingId(chatMessages);
          try {
            if (___messageCount === undefined && userLevelId === undefined) {
              _generateUniqe(chatMessages);
            }
            const randomCoord = Math.floor(Math.random() * 10) + 500;
            const calculateNext = (Math.pow(2, ___messageCount) - 1) * 5000;
            const currentUserGl = getUserLevel(chatMessages);
            updatePlayerX(chatMessages, randomCoord);
            if (calculateNext <= getRequiredXp(chatMessages)) {
              updateUserLev(chatMessages, 1);
              await _chatGroupId(
                "            ◪ LEVEL UP ◪\n\n├─ ❏ NÚMERO: " +
                  chatMessages.split("@")[0] +
                  ".                                                                                       ├─ ❏ *PATENTE*: " +
                  saveGroupChat +
                  "\n├─ ❏ XP: " +
                  getRequiredXp(chatMessages) +
                  "\n└─ ❏ LEVEL: " +
                  currentUserGl +
                  " -> " +
                  getUserLevel(chatMessages),
              );
            }
          } catch (_____error) {
            console.error(_____error);
          }
        }
        const _groupChatId = (chatLimitRev) => {
          let chatLimitRea = false;
          for (let isChatLimitEx of _limit) {
            if (isChatLimitEx.id === chatLimitRev) {
              let remainingChat = limitawal - isChatLimitEx.limit;
              const chatLimitRepl = {
                text:
                  "[👾] *LIMIT ESGOTADO*\n\n_Nota : para obter mais limit compre usando *" +
                  prefix +
                  "buylimit* ou suba de nível...",
              };
              const ChatLimitExha = {
                sendEphemeral: true,
                contextInfo: {
                  forwardingScore: 50,
                  isForwarded: true,
                },
                quoted: messageIndex,
              };
              if (remainingChat <= 0) {
                return whatsAppWebCh.sendMessage(
                  messageSender,
                  chatLimitRepl,
                  ChatLimitExha,
                );
              }
              const _replyMessage = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: jrpl.limitcount(remainingChat),
                },
                _replyMessage,
              );
              chatLimitRea = true;
            }
          }
          if (chatLimitRea === false) {
            const chatLimit = {
              id: chatLimitRev,
              limit: 0,
            };
            let _chatLimit = chatLimit;
            _limit.push(_chatLimit);
            fsModule.writeFileSync(
              "./datab/grupos/limit.json",
              JSON.stringify(_limit),
            );
            const _________________________________________________________________messageIndex =
              {
                quoted: messageIndex,
              };
            whatsAppWebCh.sendMessage(
              messageSender,
              {
                text: jrpl.limitcount(limitCounts),
              },
              _________________________________________________________________messageIndex,
            );
          }
        };
        const getMessageAt = (updateGroupLb) => {
          if (_____________________messageIndex) {
            return false;
          }
          let isGroupLimitS = false;
          for (let findByUpdateL of _limit) {
            if (findByUpdateL.id === updateGroupLb) {
              let messageLimit = findByUpdateL.limit;
              if (messageLimit >= limitawal) {
                isGroupLimitS = true;
                const temporaryForw = {
                  sendEphemeral: true,
                  contextInfo: {
                    forwardingScore: 50,
                    isForwarded: true,
                  },
                  quoted: messageIndex,
                };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  {
                    text: jrpl.limitend(messageInfo),
                  },
                  temporaryForw,
                );
                return true;
              } else {
                _limit;
                isGroupLimitS = true;
                return false;
              }
            }
          }
          if (isGroupLimitS === false) {
            const LowBatteryMon = {
              id: updateGroupLb,
              limit: 0,
            };
            const GroupLbMon = LowBatteryMon;
            _limit.push(GroupLbMon);
            fsModule.writeFileSync(
              "./datab/grupos/limit.json",
              JSON.stringify(_limit),
            );
            return false;
          }
        };
        const ________________________________messageIndex = async (
          operationLog,
          __________groupChatId,
        ) => {
          var currentTimeIn = Date.now() / 10000;
          function manageChatAnd(groupChatItem, userInput, statusCharFor) {
            sendWhatsAppT.head(
              groupChatItem,
              function (groupRoleItem, titleLevelMap, masterTitle) {
                sendWhatsAppT(groupChatItem)
                  .pipe(fsModule.createWriteStream(userInput))
                  .on("close", statusCharFor);
              },
            );
          }
          manageChatAnd(
            __________groupChatId,
            "./sticker" + currentTimeIn + ".png",
            async function () {
              console.log("enviando sticker");
              let isUserProfile = "./sticker" + currentTimeIn + ".png";
              let stickerWebpS3 = "./sticker" + currentTimeIn + ".webp";
              groupChatPart(
                "ffmpeg -i " +
                  isUserProfile +
                  " -vcodec libwebp -filter:v fps=fps=15 -lossless 1 -loop 0 -preset default -an -vsync 0 -s 800:800 " +
                  stickerWebpS3,
                (whatsappDataP) => {
                  let webpData = fsModule.readFileSync(stickerWebpS3);
                  const stickerWebP = {
                    sticker: webpData,
                  };
                  const forwardedEphM = {
                    sendEphemeral: true,
                    contextInfo: {
                      forwardingScore: 50,
                      isForwarded: true,
                    },
                    quoted: messageIndex,
                  };
                  whatsAppWebCh.sendMessage(
                    operationLog,
                    stickerWebP,
                    forwardedEphM,
                  );
                  fsModule.unlinkSync(isUserProfile);
                  fsModule.unlinkSync(stickerWebpS3);
                },
              );
            },
          );
        };
        if (
          userInteract &&
          fsModule.existsSync("./armor/anagrama-" + messageSender + ".json")
        ) {
          let originalWord = JSON.parse(
            fsModule.readFileSync(
              "./armor/anagrama-" + messageSender + ".json",
            ),
          );
          if (
            budy.slice(0, 4).toUpperCase() ==
              originalWord.original.slice(0, 4).toUpperCase() &&
            budy.toUpperCase() != originalWord.original
          ) {
            return _chatGroupId("está perto");
          }
          xp = Math.floor(Math.random() * 14) + 3000;
          if (budy.toUpperCase() == originalWord.original) {
            const gameMsg = {
              text:
                "parabéns " +
                messageInfo +
                " 🥳 você ganhou o jogo\nPalavra : " +
                originalWord.original +
                "\nIniciando o proximo jogo em 5 segundos...",
            };
            const ___mentionedUser = {
              mentionedJid: [chatMessages],
            };
            whatsAppWebCh.sendMessage(messageSender, gameMsg, ___mentionedUser);
            fsModule.unlinkSync("./armor/anagrama-" + messageSender + ".json");
            updatePlayerX(chatMessages, xp);
            recompensa = "🎉🎉RECOMPENSA🎉🎉\nVocê ganhou " + xp + " em *xp*";
            _chatGroupId(recompensa);
            setTimeout(async () => {
              fsModule.writeFileSync(
                "./armor/anagrama-" + messageSender + ".json",
                "" +
                  JSON.stringify(
                    textAnalysis[
                      Math.floor(Math.random() * textAnalysis.length)
                    ],
                  ),
              );
              let anagramAnalyz = JSON.parse(
                fsModule.readFileSync(
                  "./armor/anagrama-" + messageSender + ".json",
                ),
              );
              const whatsAppAnagr = {
                text:
                  "\n╭─────≽「 👾 ANAGRAMA 👾 」\n│➽ DESCUBRA A PALAVRA\n│➽ ANAGRAMA: " +
                  anagramAnalyz.embaralhada +
                  "\n│➽ DICA: " +
                  anagramAnalyz.dica +
                  "\n╰────────────────────────\n",
              };
              whatsAppWebCh.sendMessage(messageSender, whatsAppAnagr);
            }, 5000);
          }
        }
        if (
          userInteract &&
          fsModule.existsSync("./armor/quizanime-" + messageSender + ".json")
        ) {
          let originalQuizG = JSON.parse(
            fsModule.readFileSync(
              "./armor/quizanime-" + messageSender + ".json",
            ),
          );
          if (
            budy.slice(0, 4).toUpperCase() ==
              originalQuizG.original.slice(0, 4).toUpperCase() &&
            budy.toUpperCase() != originalQuizG.original
          ) {
            return _chatGroupId("está perto");
          }
          if (budy.toUpperCase() == originalQuizG.original) {
            const localEvacuate = {
              text:
                "Parabéns " +
                messageInfo +
                " você acertou\n" +
                originalQuizG.original +
                "\nProximo em 5 segundos...",
            };
            const mentionedChat = {
              mentionedJid: [chatMessages],
            };
            whatsAppWebCh.sendMessage(
              messageSender,
              localEvacuate,
              mentionedChat,
            );
            fsModule.unlinkSync("./armor/quizanime-" + messageSender + ".json");
            setTimeout(async () => {
              fsModule.writeFileSync(
                "./armor/quizanime-" + messageSender + ".json",
                "" +
                  JSON.stringify(
                    GroupChatTims[
                      Math.floor(Math.random() * GroupChatTims.length)
                    ],
                  ),
              );
              let ___whatsAppChatB = JSON.parse(
                fsModule.readFileSync(
                  "./armor/quizanime-" + messageSender + ".json",
                ),
              );
              imagemtexto = "                             「❓Quiz❓」";
              wew = await getMessageBuf("" + ___whatsAppChatB.foto);
              const quizImageInfo = {
                image: wew,
                caption: imagemtexto,
                thumbnail: wew,
              };
              const latestChatQuo = {
                quoted: _chatMessages,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                quizImageInfo,
                latestChatQuo,
              );
            }, 5000);
          }
        }
        if (
          userInteract &&
          fsModule.existsSync("./armor/quizanim-" + messageSender + ".json")
        ) {
          let quizanimFile = JSON.parse(
            fsModule.readFileSync(
              "./armor/quizanim-" + messageSender + ".json",
            ),
          );
          if (
            budy.slice(0, 4).toUpperCase() ==
              quizanimFile.original.slice(0, 4).toUpperCase() &&
            budy.toUpperCase() != quizanimFile.original
          ) {
            return _chatGroupId("está perto");
          }
          if (budy.toUpperCase() == quizanimFile.original) {
            const correctAnswer = {
              text:
                "Parabéns " +
                messageInfo +
                " você acertou\n" +
                quizanimFile.original +
                "\nProximo em 5 segundos...",
            };
            const mentionedUser = {
              mentionedJid: [chatMessages],
            };
            whatsAppWebCh.sendMessage(
              messageSender,
              correctAnswer,
              mentionedUser,
            );
            fsModule.unlinkSync("./armor/quizanim-" + messageSender + ".json");
            setTimeout(async () => {
              fsModule.writeFileSync(
                "./armor/quizanim-" + messageSender + ".json",
                "" +
                  JSON.stringify(
                    animalQuizRun[
                      Math.floor(Math.random() * animalQuizRun.length)
                    ],
                  ),
              );
              let imageTextData = JSON.parse(
                fsModule.readFileSync(
                  "./armor/quizanim-" + messageSender + ".json",
                ),
              );
              imagemtexto = "                             「❓Quiz❓」";
              wew = await getMessageBuf("" + imageTextData.foto);
              if (verificado === true) {
                const ___________chatMessage = {
                  image: wew,
                  caption: imagemtexto,
                  thumbnail: wew,
                };
                const previousConvo = {
                  quoted: _chatMessages,
                };
                await whatsAppWebCh.sendMessage(
                  messageSender,
                  ___________chatMessage,
                  previousConvo,
                );
              } else {
                const _messageObject = {
                  image: wew,
                  caption: imagemtexto,
                  thumbnail: wew,
                };
                const lastMessageSn = {
                  quoted: messageIndex,
                };
                await whatsAppWebCh.sendMessage(
                  messageSender,
                  _messageObject,
                  lastMessageSn,
                );
              }
            }, 5000);
          }
        }
        const ___placeholder = messageType == "imageMessage";
        const elementIndex = messageType == "videoMessage";
        const messages = messageType == "audioMessage";
        const typeIndex = messageType == "stickerMessage";
        const ____saveChatGroup = messageType == "contactMessage";
        const __groupChatId = messageType == "locationMessage";
        const messagePlace = messageType == "productMessage";
        const _index =
          messageType === "imageMessage" ||
          messageType === "videoMessage" ||
          messageType === "audioMessage";
        typeMessage = determineAndP.substr(0, 50).replace(/\n/g, "");
        if (___placeholder) {
          typeMessage = "Image";
        } else if (elementIndex) {
          typeMessage = "Video";
        } else if (messages) {
          typeMessage = "Audio";
        } else if (typeIndex) {
          typeMessage = "Sticker";
        } else if (____saveChatGroup) {
          typeMessage = "Contact";
        } else if (__groupChatId) {
          typeMessage = "Location";
        } else if (messagePlace) {
          typeMessage = "Product";
        }
        const _________________________________messageIndex =
          messageType === "extendedTextMessage" &&
          stringMessage.includes("textMessage");
        const userSession =
          messageType === "extendedTextMessage" &&
          stringMessage.includes("imageMessage");
        const receivedType =
          messageType === "extendedTextMessage" &&
          stringMessage.includes("videoMessage");
        const targetIndex =
          messageType === "extendedTextMessage" &&
          stringMessage.includes("documentMessage");
        const _messageInfo =
          messageType === "extendedTextMessage" &&
          stringMessage.includes("audioMessage");
        const ___messageType =
          messageType === "extendedTextMessage" &&
          stringMessage.includes("stickerMessage");
        const ____messageType =
          messageType === "extendedTextMessage" &&
          stringMessage.includes("contactMessage");
        const __________________________________messageIndex =
          messageType === "extendedTextMessage" &&
          stringMessage.includes("locationMessage");
        const ___groupChatId =
          messageType === "extendedTextMessage" &&
          stringMessage.includes("productMessage");
        if (
          userInteract &&
          __________________messageIndex &&
          ___________________messageIndex
        ) {
          let MediaMessage = messageIndex.message.viewOnceMessage.message
            .videoMessage
            ? messageIndex.message.viewOnceMessage.message.videoMessage
            : messageIndex.message.viewOnceMessage.message.imageMessage;
          MediaMessage.viewOnce = false;
          MediaMessage.caption =
            "          「 MENSAGEM DO LEK 」\n\n" + MediaMessage.caption;
          let storeChatMsg = messageIndex.message.viewOnceMessage.message
            .imageMessage
            ? {
                key: {
                  fromMe: false,
                  participant: chatMessages,
                  id: messageIndex.key.id,
                },
                message: {
                  viewOnceMessage: {
                    message: {
                      imageMessage: {
                        viewOnce: true,
                      },
                    },
                  },
                },
              }
            : {
                key: {
                  fromMe: false,
                  participant: chatMessages,
                  id: messageIndex.key.id,
                },
                message: {
                  viewOnceMessage: {
                    message: {
                      imageMessage: {
                        viewOnce: true,
                      },
                    },
                  },
                },
              };
          if (verificado === true) {
            const _ChatMessageSt = {
              quoted: storeChatMsg,
              contextInfo: _chatMessages,
            };
            var prepareWhatsP = await whatsAppWebCh.prepareMessageFromContent(
              messageSender,
              messageIndex.message.viewOnceMessage.message,
              _ChatMessageSt,
            );
          } else {
            var prepareWhatsP = await whatsAppWebCh.prepareMessageFromContent(
              messageSender,
              messageIndex.message.viewOnceMessage.message,
              {
                quoted: storeChatMsg,
                contextInfo: messageIndex,
              },
            );
          }
          await whatsAppWebCh.relayWAMessage(prepareWhatsP);
        }
        if (envelopedData && isGroupChatSh(chatMessages) && !userInteract) {
          console.log(
            chatMessageHl("~> [SPAM]", "red"),
            chatMessageHl(
              dateHandler.tz("America/Sao_Paulo").format("HH:mm:ss"),
              "yellow",
            ),
            chatMessageHl("" + __messageIndex),
            "DE:",
            chatMessageHl(messageInfo),
          );
          const ______mentionedUser = {
            mentionedJid: [chatMessages],
          };
          const floodWarning = {
            text: "*「 ❗ 」Flood detectado, espere 5 segundos*",
            contextInfo: ______mentionedUser,
          };
          const FloodWarning = floodWarning;
          return _chatGroupId(FloodWarning);
        }
        if (envelopedData && isGroupChatSh(chatMessages) && userInteract) {
          console.log(
            chatMessageHl("~> [SPAM]", "red"),
            chatMessageHl(
              dateHandler.tz("America/Sao_Paulo").format("HH:mm:ss"),
              "yellow",
            ),
            chatMessageHl("" + __messageIndex),
            "DE:",
            chatMessageHl(messageInfo),
          );
          const _______mentionedUser = {
            mentionedJid: [chatMessages],
          };
          const warningFlood = {
            text: "*「 ❗ 」Flood detectado, espere 5 segundos*",
            contextInfo: _______mentionedUser,
          };
          const messagesTooEx = warningFlood;
          return _chatGroupId(messagesTooEx);
        }
        if (userInteract) {
          const senderChatMsg = fetchChatComm(messageSender);
          if (senderChatMsg === undefined) {
            generateUniqe(messageSender);
          }
        }
        if (
          userInteract &&
          envelopedData &&
          !__________messageIndex &&
          fetchBlocking(messageSender).includes(__messageIndex)
        ) {
          return _chatGroupId("comando blockeado");
        }
        if (!userInteract && envelopedData) {
          console.log(
            "[1;31m~[1;37m>",
            "[[1;32mCOMANDO[1;37m]",
            getTimestamp,
            chatMessageHl(__messageIndex),
            "do ",
            chatMessageHl(chatMessages.split("@")[0]),
          );
        }
        if (!userInteract && !envelopedData && !messageIndex.key.fromMe) {
          console.log(
            "[1;31m~[1;37m>",
            "[[1;31mMENSAGEM[1;37m]",
            "do ",
            chatMessageHl(chatMessages.split("@")[0]),
          );
        }
        if (envelopedData && userInteract) {
          console.log(
            "[1;31m~[1;37m>",
            "[[1;32mCOMANDO[1;37m]",
            getTimestamp,
            chatMessageHl(__messageIndex),
            "do ",
            chatMessageHl(chatMessages.split("@")[0]),
            "no gp: ",
            chatMessageHl(parseMessage),
          );
        }
        if (!envelopedData && userInteract && !messageIndex.key.fromMe) {
          console.log(
            "[1;31m~[1;37m>",
            "[[1;31mMENSAGEM[1;37m]",
            "do ",
            chatMessageHl(chatMessages.split("@")[0]),
            "no gp: ",
            chatMessageHl(parseMessage),
          );
        }
        const __groupChatInfo = budy.toLowerCase().split(" ")[0] || "";
        let handleChat = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
        if (
          fsModule.existsSync("./armor/tictactoe/db/" + messageSender + ".json")
        ) {
          const multiplayerTs = configureGame("" + messageSender);
          if (budy == "Cex") {
            return _chatGroupId("why");
          }
          if (
            budy.toLowerCase() == "s" ||
            budy.toLowerCase() == "sim" ||
            budy.toLowerCase() == "ok"
          ) {
            if (
              multiplayerTs.O == chatMessages.replace("@s.whatsapp.net", "")
            ) {
              if (multiplayerTs.status) {
                return _chatGroupId("O jogo já começou antes!");
              }
              const ticTacToeGame = multiplayerTs._matrix;
              multiplayerTs.status = true;
              fsModule.writeFileSync(
                "./armor/tictactoe/db/" + messageSender + ".json",
                JSON.stringify(multiplayerTs, null, 2),
              );
              const statusAndGame =
                "*🎮Ꮐ̸Ꭺ̸Ꮇ̸Ꭼ̸ Ꭰ̸Ꭺ̸ Ꮩ̸Ꭼ̸Ꮮ̸Ꮋ̸Ꭺ̸🕹️*\n                    \n❌ : @" +
                multiplayerTs.X +
                "\n⭕ : @" +
                multiplayerTs.O +
                "\n               \nSua vez... : @" +
                (multiplayerTs.turn == "X"
                  ? multiplayerTs.X
                  : multiplayerTs.O) +
                "\n\n" +
                ticTacToeGame[0][0] +
                "  " +
                ticTacToeGame[0][1] +
                "  " +
                ticTacToeGame[0][2] +
                "\n" +
                ticTacToeGame[1][0] +
                "  " +
                ticTacToeGame[1][1] +
                "  " +
                ticTacToeGame[1][2] +
                "\n" +
                ticTacToeGame[2][0] +
                "  " +
                ticTacToeGame[2][1] +
                "  " +
                ticTacToeGame[2][2] +
                "\n";
              const _chatMessage = {
                text: statusAndGame,
              };
              whatsAppWebCh.sendMessage(messageSender, _chatMessage, {
                quoted: messageIndex,
                contextInfo: {
                  mentionedJid: [
                    multiplayerTs.X + "@s.whatsapp.net",
                    multiplayerTs.O + "@s.whatsapp.net",
                  ],
                },
              });
            }
          } else if (
            budy.toLowerCase() == "n" ||
            budy.toLowerCase() == "não" ||
            budy.toLowerCase() == "no"
          ) {
            if (
              multiplayerTs.O == chatMessages.replace("@s.whatsapp.net", "")
            ) {
              if (multiplayerTs.status) {
                return _chatGroupId("O jogo já começou!");
              }
              fsModule.unlinkSync(
                "./armor/tictactoe/db/" + messageSender + ".json",
              );
              const createRejectO = {
                text:
                  "@" +
                  multiplayerTs.X +
                  " *_Infelizmente seu oponente não aceitou o desafio ❌😕_*",
              };
              whatsAppWebCh.sendMessage(messageSender, createRejectO, {
                quoted: messageIndex,
                contextInfo: {
                  mentionedJid: [multiplayerTs.X + "@s.whatsapp.net"],
                },
              });
            }
          }
        }
        if (handleChat.includes(__groupChatInfo)) {
          const gameStatusFor = configureGame("" + messageSender);
          if (!gameStatusFor.status) {
            return _chatGroupId(
              "Parece que seu oponente não aceitou o desafio ainda...",
            );
          }
          if (
            (gameStatusFor.turn == "X" ? gameStatusFor.X : gameStatusFor.O) !=
            chatMessages.replace("@s.whatsapp.net", "")
          ) {
            return;
          }
          const checkApproveB = checkForAppro(Number(budy), "" + messageSender);
          const gameOutcome = checkApproveB._matrix;
          if (checkApproveB.isWin) {
            if (checkApproveB.winner == "SERI") {
              const tieMessage =
                "*🎮Ꮐ̸Ꭺ̸Ꮇ̸Ꭼ̸ Ꭰ̸Ꭺ̸ Ꮩ̸Ꭼ̸Ꮮ̸Ꮋ̸Ꭺ̸🕹️*\n          \nJogo termina empatado 😐\n";
              _chatGroupId(tieMessage);
              fsModule.unlinkSync(
                "./armor/tictactoe/db/" + messageSender + ".json",
              );
              return;
            }
            const randPlayerTen = Math.ceil(Math.random() + 4000);
            const declareWinner =
              checkApproveB.winner == "O" ? checkApproveB.O : checkApproveB.X;
            const checkApproveW =
              checkApproveB.winner == "O" ? checkApproveB.X : checkApproveB.O;
            const randomChatID = Math.floor(Math.random() * 1) + 10;
            const chatIdFinder = Math.floor(Math.random() * 1) + 5;
            const winnerMessage =
              "*🎮Ꮐ̸Ꭺ̸Ꮇ̸Ꭼ̸ Ꭰ̸Ꭺ̸ Ꮩ̸Ꭼ̸Ꮮ̸Ꮋ̸Ꭺ̸🕹️*\n          \nVencido por @" +
              declareWinner +
              " 😎👑\n";
            updatePlayerX(declareWinner + "@s.whatsapp.net", randPlayerTen);
            const winningAnnoun = {
              text: winnerMessage,
            };
            whatsAppWebCh.sendMessage(messageSender, winningAnnoun, {
              quoted: messageIndex,
              contextInfo: {
                mentionedJid: [
                  checkApproveB.winner == "O"
                    ? checkApproveB.O + "@s.whatsapp.net"
                    : checkApproveB.X + "@s.whatsapp.net",
                ],
              },
            });
            setTimeout(() => {
              if (
                fsModule.existsSync(
                  "./armor/tictactoe/db/" + messageSender + ".json",
                )
              ) {
                fsModule.unlinkSync(
                  "./armor/tictactoe/db/" + messageSender + ".json",
                );
                _chatGroupId("*🕹️JOGO DA VELHA RESETADO...🕹️*");
              } else {
                console.log(
                  chatMessageHl(getTimestamp, "red"),
                  chatMessageHl("[ ESPIRADO ]", "magenta"),
                  chatMessageHl("Jogo da velha espirado", "red"),
                );
              }
            }, 2000000);
            _chatGroupId(
              "_*🥳Parabéns @" +
                declareWinner +
                ' Você ganhou "' +
                randPlayerTen +
                '" em xp por ter ganhado o jogo da velha🎉...*_',
            );
            fsModule.unlinkSync(
              "./armor/tictactoe/db/" + messageSender + ".json",
            );
          } else {
            const _____chatMessage =
              "*🎮Ꮐ̸Ꭺ̸Ꮇ̸Ꭼ̸ Ꭰ̸Ꭺ̸ Ꮩ̸Ꭼ̸Ꮮ̸Ꮋ̸Ꭺ̸🕹️*\n          \n❌ : @" +
              checkApproveB.X +
              "\n⭕ : @" +
              checkApproveB.O +
              "\n\nSua vez : @" +
              (checkApproveB.turn == "X" ? checkApproveB.X : checkApproveB.O) +
              "\n\n" +
              gameOutcome[0][0] +
              "  " +
              gameOutcome[0][1] +
              "  " +
              gameOutcome[0][2] +
              "\n" +
              gameOutcome[1][0] +
              "  " +
              gameOutcome[1][1] +
              "  " +
              gameOutcome[1][2] +
              "\n" +
              gameOutcome[2][0] +
              "  " +
              gameOutcome[2][1] +
              "  " +
              gameOutcome[2][2] +
              "\n";
            const __whatsAppChatB = {
              text: _____chatMessage,
            };
            whatsAppWebCh.sendMessage(messageSender, __whatsAppChatB, {
              quoted: messageIndex,
              contextInfo: {
                mentionedJid: [
                  checkApproveB.X + "@s.whatsapp.net",
                  checkApproveB.O + "@s.whatsapp.net",
                ],
              },
            });
          }
        }
        if (
          ________________________messageIndex(determineAndP) &&
          ChatConvoID &&
          encryptedText &&
          minifiedPlace
        ) {
          linkgpp = await whatsAppWebCh.groupInviteCode(messageSender);
          if (budy.match("" + linkgpp)) {
            return;
          }
          if (internalIndex) {
            return;
          }
          _chatGroupId("*Link detectado, porém usuário é admin*");
        }
        if (
          ________________________messageIndex(determineAndP) &&
          ChatConvoID &&
          !encryptedText &&
          minifiedPlace
        ) {
          linkgpp = await whatsAppWebCh.groupInviteCode(messageSender);
          if (budy.match("" + linkgpp)) {
            return _chatGroupId("Link do nosso grupo, não irei remover.. ");
          }
          _chatGroupId("*Link detectado, punindo usuário...*");
          whatsAppWebCh.groupParticipantsUpdate(
            messageSender,
            [chatMessages],
            "remove",
          );
        }
        const _saveGroupChat = [];
        const __messageCount = [];
        for (let _________groupId of messageCount) {
          _saveGroupChat.push(_________groupId.groupId);
        }
        if (userInteract && _saveGroupChat.indexOf(messageSender) >= 0) {
          var _buttonDetails = _saveGroupChat.indexOf(messageSender);
          for (let ____buttonDetails of messageCount[_buttonDetails].numbers) {
            __messageCount.push(____buttonDetails.jid);
          }
          if (__messageCount.indexOf(chatMessages) >= 0) {
            var queueIndexFor = __messageCount.indexOf(chatMessages);
            messageCount[_buttonDetails].numbers[queueIndexFor].messages += 1;
            messageCount[_buttonDetails].numbers[queueIndexFor].cmd_messages +=
              envelopedData ? 1 : 0;
            fsModule.writeFileSync(
              "./datab/grupos/countmsg.json",
              JSON.stringify(messageCount, null, 2) + "\n",
            );
          } else {
            const ____messageCount = 1;
            const isChatMessage = envelopedData ? 1 : 0;
            const messageDetail = {
              jid: chatMessages,
              messages: ____messageCount,
              cmd_messages: isChatMessage,
            };
            messageCount[_buttonDetails].numbers.push(messageDetail);
            fsModule.writeFileSync(
              "./datab/grupos/countmsg.json",
              JSON.stringify(messageCount, null, 2) + "\n",
            );
          }
        } else if (userInteract) {
          const messageStats = {
            jid: chatMessages,
            messages: 2,
            cmd_messages: envelopedData ? 1 : 0,
          };
          const groupStats = {
            groupId: messageSender,
            numbers: [messageStats],
          };
          messageCount.push(groupStats);
          fsModule.writeFileSync(
            "./datab/grupos/countmsg.json",
            JSON.stringify(messageCount, null, 2) + "\n",
          );
        }
        const __saveGroupChat = [];
        for (i = 0; i < unusedCodeSni.length; ++i) {
          __saveGroupChat.push(unusedCodeSni[i].groupId);
        }
        const hexIdentifier =
          userInteract && __saveGroupChat.indexOf(messageSender) >= 0
            ? true
            : false;
        if (budy.startsWith(">")) {
          if (
            !__________messageIndex &&
            !________messageIndex &&
            !groupDataTrak &&
            !_____________________messageIndex &&
            !________________messageIndex &&
            !messageIndex.key.fromMe &&
            !_____________________messageIndex &&
            !________________messageIndex
          ) {
            return;
          }
          console.log(
            "[",
            chatMessageHl("EVAL", "silver"),
            "]",
            chatMessageHl(
              dateHandler(messageIndex.messageTimestamp * 1000).format(
                "DD/MM HH:mm:ss",
              ),
              "yellow",
            ),
            chatMessageHl(budy),
          );
          try {
            return _chatGroupId(
              JSON.stringify(eval(budy.slice(2)), null, "\t"),
            );
          } catch (_________chatGroupId) {
            _chatGroupId("" + _________chatGroupId);
          }
        }
        if (budy.startsWith("=>")) {
          if (
            !__________messageIndex &&
            !________messageIndex &&
            !groupDataTrak &&
            !_____________________messageIndex &&
            !________________messageIndex &&
            !messageIndex.key.fromMe &&
            !_____________________messageIndex &&
            !________________messageIndex
          ) {
            return;
          }
          var messageChunk = budy.slice(3);
          Return = (groupChatUser) => {
            var _groupChatUser = JSON.stringify(groupChatUser, null, 2);
            bang = GroupChatUtil.format(_groupChatUser);
            if (_groupChatUser == undefined) {
              bang = GroupChatUtil.format(groupChatUser);
            }
            return _chatGroupId(bang);
          };
          try {
            _chatGroupId(
              GroupChatUtil.format(
                eval(";(async () => { " + messageChunk + " })()"),
              ),
            );
            console.log(
              "[1;37m>",
              "[",
              "[1;32mEXEC[1;37m",
              "]",
              getTimestamp,
              chatMessageHl(">", "green"),
              "from",
              chatMessageHl(chatMessages.split("@")[0]),
              "args :",
              chatMessageHl(___messageIndex.length),
            );
          } catch (chatGroupIdRe) {
            _chatGroupId(String(chatGroupIdRe));
          }
        }
        if (determineAndP.startsWith("$")) {
          if (
            !ChatMessageCn &&
            !__________messageIndex &&
            !________messageIndex &&
            !groupDataTrak &&
            !_____________________messageIndex &&
            !________________messageIndex &&
            !messageIndex.key.fromMe
          ) {
            return _chatGroupId("somente meu criador");
          }
          groupChatPart(ChatMessageCn, (______chatGroupId, ________groupId) => {
            if (______chatGroupId) {
              return _chatGroupId("" + ______chatGroupId);
            }
            if (________groupId) {
              _chatGroupId(________groupId);
            }
          });
        }
        if (groupId && minifiedPlace && messageType == "imageMessage") {
          if (messageIndex.key.fromMe) {
            return;
          }
          const unsentMessage = {
            quoted: messageIndex,
          };
          if (encryptedText) {
            return whatsAppWebCh.sendMessage(
              messageSender,
              {
                text: "*mensagem proibida detectada, porém é admin logo a punição será anulada*",
              },
              unsentMessage,
            );
          }
          const whatsAppChatC = {
            quoted: messageIndex,
          };
          await whatsAppWebCh.sendMessage(
            messageSender,
            {
              text: "*mensagem proibida detectada, banindo...*",
            },
            whatsAppChatC,
          );
          setTimeout(async function () {
            whatsAppWebCh.groupParticipantsUpdate(
              messageSender,
              [chatMessages],
              "remove",
            );
          }, 1000);
        }
        if (encryptedId && minifiedPlace && messageType == "stickerMessage") {
          if (messageIndex.key.fromMe) {
            return;
          }
          const triggeringMsg = {
            quoted: messageIndex,
          };
          if (encryptedText) {
            return whatsAppWebCh.sendMessage(
              messageSender,
              {
                text: "*mensagem proibida detectada, porém é admin logo a punição será anulada*",
              },
              triggeringMsg,
            );
          }
          const banTriggered = {
            quoted: messageIndex,
          };
          await whatsAppWebCh.sendMessage(
            messageSender,
            {
              text: "*mensagem proibida detectada, banindo...*",
            },
            banTriggered,
          );
          setTimeout(async function () {
            whatsAppWebCh.groupParticipantsUpdate(
              messageSender,
              [chatMessages],
              "remove",
            );
          }, 1000);
        }
        if (
          (_groupChatMsg && minifiedPlace && budy.match("📲")) ||
          budy.match("💰") ||
          budy.match("💳") ||
          budy.match("💵") ||
          budy.match("💸")
        ) {
          if (messageIndex.key.fromMe) {
            return;
          }
          const NonUserQuoted = {
            quoted: messageIndex,
          };
          if (encryptedText) {
            return whatsAppWebCh.sendMessage(
              messageSender,
              {
                text: "*mensagem proibida detectada, porém é admin logo a punição será anulada*",
              },
              NonUserQuoted,
            );
          }
          const ProhibitedMsg = {
            quoted: messageIndex,
          };
          await whatsAppWebCh.sendMessage(
            messageSender,
            {
              text: "*mensagem proibida detectada, banindo...*",
            },
            ProhibitedMsg,
          );
          setTimeout(async function () {
            whatsAppWebCh.groupParticipantsUpdate(
              messageSender,
              [chatMessages],
              "remove",
            );
          }, 1000);
        }
        if (messageDecor && minifiedPlace && messageType == "videoMessage") {
          const ChatMessageSt = {
            quoted: messageIndex,
          };
          if (encryptedText) {
            return whatsAppWebCh.sendMessage(
              messageSender,
              {
                text: "*mensagem proibida detectada, porém é admin logo a punição será anulada*",
              },
              ChatMessageSt,
            );
          }
          const prohibitedMsg = {
            quoted: messageIndex,
          };
          await whatsAppWebCh.sendMessage(
            messageSender,
            {
              text: "*mensagem proibida detectada, banindo...*",
            },
            prohibitedMsg,
          );
          setTimeout(async function () {
            whatsAppWebCh.groupParticipantsUpdate(
              messageSender,
              [chatMessages],
              "remove",
            );
          }, 1000);
        }
        if (
          _____________messageIndex &&
          minifiedPlace &&
          messageType == "audioMessage"
        ) {
          const ________________________________________________________messageIndex =
            {
              quoted: messageIndex,
            };
          if (encryptedText) {
            return whatsAppWebCh.sendMessage(
              messageSender,
              {
                text: "*mensagem proibida detectada, porém é admin logo a punição será anulada*",
              },
              ________________________________________________________messageIndex,
            );
          }
          const quoteIndexMap = {
            quoted: messageIndex,
          };
          await whatsAppWebCh.sendMessage(
            messageSender,
            {
              text: "*mensagem proibida detectada, banindo...*",
            },
            quoteIndexMap,
          );
          setTimeout(async function () {
            whatsAppWebCh.groupParticipantsUpdate(
              messageSender,
              [chatMessages],
              "remove",
            );
          }, 1000);
        }
        const ___groupChatMsg = async (delayedResolv) => {
          return new Promise((delayedCall) =>
            setTimeout(delayedCall, delayedResolv),
          );
        };
        if (
          messageId &&
          !userInteract &&
          !__________messageIndex &&
          !firstIndex
        ) {
          _chatGroupId(
            "*Antipv ativado, você será bloqueado!*\n*Contate o criador*",
          );
          awaitMessageS(4000);
          whatsAppWebCh.updateBlockStatus(chatMessages, "block");
          return;
        }
        if (
          !userInteract &&
          !firstIndex &&
          !__________messageIndex &&
          !________messageIndex &&
          !groupDataTrak &&
          !_____________________messageIndex &&
          !________________messageIndex &&
          !messageIndex.key.fromMe &&
          banChats === true
        ) {
          return _chatGroupId(
            "Olá, sou uma inteligência artificial, programado(a) para realizar ações, por adms e o dono, se você está enviando mensagem, provavelmente você não sabe disso, eu removo diariamente pessoas por enviar links e muito mais..",
          );
        }
        const ___________________________________messageIndex =
          messageIndex.isBaileys;
        if (___________________________________messageIndex === true) {
          return;
        }
        if (_messageId) {
          whatsAppWebCh.ev.on("CB:action,,call", async (logBlockUser) => {
            const firstUserFrom = logBlockUser[2][0][1].from;
            console.log("bloqueando o " + firstUserFrom);
            await ___groupChatMsg(4000);
            whatsAppWebCh.updateBlockStatus(firstUserFrom, "block");
            return;
          });
        }
        if (userInteract) {
          if (budy.toLowerCase() === "voto") {
            let _messageSender = JSON.parse(
              fsModule.readFileSync("./armor/" + messageSender + ".json"),
            );
            let firstVote = JSON.parse(
              fsModule.readFileSync("./armor/vote/" + messageSender + ".json"),
            );
            let participantID = _messageSender.map(
              (_participantId) => _participantId.participant,
            );
            let setDefaultCha = chatMessages
              ? chatMessages
              : "0@s.whatsapp.net";
            if (participantID.includes(setDefaultCha)) {
              return ___________________________messageIndex(
                "@" +
                  chatMessages.split("@")[0] +
                  " não é possivel votar duas vezes",
                participantID,
                true,
              );
            } else {
              const votingManager = {
                participant: setDefaultCha,
                voting: "✅",
              };
              _messageSender.push(votingManager);
              fsModule.writeFileSync(
                "./armor/" + messageSender + ".json",
                JSON.stringify(_messageSender),
              );
              let minifiedVar1 = [];
              let generateVoteT =
                "*Vote* @@@@@@" +
                firstVote[0].votes.split("@")[0] +
                ("\n\n*para*: " +
                  firstVote[0].reason +
                  "\n*total Votos* : " +
                  _messageSender.length +
                  " Votos\n*Duração* : " +
                  firstVote[0].durasi +
                  " minutos\n\n");
              for (
                let messageVoting = 0;
                messageVoting < _messageSender.length;
                messageVoting++
              ) {
                generateVoteT +=
                  "@" +
                  _messageSender[messageVoting].participant.split("@")[0] +
                  "\n*Vote* : " +
                  _messageSender[messageVoting].voting +
                  "\n\n";
                minifiedVar1.push(_messageSender[messageVoting].participant);
              }
              minifiedVar1.push(firstVote[0].votes);
              ___________________________messageIndex(
                generateVoteT,
                minifiedVar1,
                true,
              );
            }
          } else if (budy.toLowerCase() === "devoto") {
            const loadUserGroup = JSON.parse(
              fsModule.readFileSync("./armor/" + messageSender + ".json"),
            );
            let voteInfoArray = JSON.parse(
              fsModule.readFileSync("./armor/vote/" + messageSender + ".json"),
            );
            let userGroupPart = loadUserGroup.map(
              (currentParty) => currentParty.participant,
            );
            let ____whatsAppGroup = chatMessages
              ? chatMessages
              : "0@s.whatsapp.net";
            if (userGroupPart.includes(____whatsAppGroup)) {
              return ___________________________messageIndex(
                "@" +
                  chatMessages.split("@")[0] +
                  " não é possivel anular um voto",
                userGroupPart,
                true,
              );
            } else {
              const groupParticip = {
                participant: ____whatsAppGroup,
                voting: "❌",
              };
              loadUserGroup.push(groupParticip);
              fsModule.writeFileSync(
                "./armor/" + messageSender + ".json",
                JSON.stringify(loadUserGroup),
              );
              let votedUsername = [];
              let votingMessage =
                "*Vote* @@@@@@" +
                voteInfoArray[0].votes.split("@")[0] +
                ("\n\n*para*: " +
                  voteInfoArray[0].reason +
                  "\n*total Votos* : " +
                  loadUserGroup.length +
                  " Vote\n*duração* : " +
                  voteInfoArray[0].durasi +
                  " minutos\n\n");
              for (
                let userGroupLoad = 0;
                userGroupLoad < loadUserGroup.length;
                userGroupLoad++
              ) {
                votingMessage +=
                  "@" +
                  loadUserGroup[userGroupLoad].participant.split("@")[0] +
                  "\n*Vote* : " +
                  loadUserGroup[userGroupLoad].voting +
                  "\n\n";
                votedUsername.push(loadUserGroup[userGroupLoad].participant);
              }
              votedUsername.push(voteInfoArray[0].votes);
              ___________________________messageIndex(
                votingMessage,
                votedUsername,
                true,
              );
            }
          }
        }
        if (envelopedData) {
          groupCommandA();
        }
        if (_firstMessage) {
          return;
        }
        isUserBanExpn(banUserGroup);
        if (
          envelopedData &&
          !__________messageIndex &&
          !________messageIndex &&
          !groupDataTrak &&
          !_____________________messageIndex &&
          !________________messageIndex
        ) {
          enhanceGroupA(chatMessages);
        }
        switch (arrayIndex) {
          case "PhBL0PtpQ7pESrESQNgLuXpPJfhblay8ykTUfOH3xpRXYw=":
            bla = fsModule.readFileSync("./audios/qviado.mp3");
            const ___audioMessage = {
              audio: bla,
              mimetype: "audio/mp4",
              ptt: true,
            };
            const ___originalIndex = {
              quoted: messageIndex,
            };
            whatsAppWebCh.sendMessage(
              messageSender,
              ___audioMessage,
              ___originalIndex,
            );
            break;
        }
        switch (__messageIndex) {
          case "menu":
          case "help":
          case "comandos":
            const timeFormat = dateHandler
              .tz("America/Sao_Paulo")
              .format("HH:mm:ss");
            const formatTimeFor = dateHandler
              .tz("America/Sao_Paulo")
              .format("DD/MM/YY");
            numerodn = saveChatGroup.numerodono;
            const buttonDetails = {
              buttonId: prefix + "brincadeiras",
              buttonText: {
                displayText: "🤡 MENU DE BRINCADEIRAS 🤡",
              },
              type: 1,
            };
            const menuLogoBtn = {
              buttonId: prefix + "logos",
              buttonText: {
                displayText: "💥 MENU DE LOGOS ⚡",
              },
              type: 1,
            };
            const donorInfoBtn = {
              buttonId: prefix + "infodono",
              buttonText: {
                displayText: "🔸 INFORMAÇÕES DO DONO 🔸",
              },
              type: 1,
            };
            buttons = [buttonDetails, menuLogoBtn, donorInfoBtn];
            const createChatLog = {
              url: "" + logo,
            };
            buttonMessage = {
              image: createChatLog,
              caption: renderMenu(prefix, NomeDoBot),
              footerText: ":)",
              buttons: buttons,
              headerType: 4,
            };
            const dynamicButton = {
              quoted: _chatMessages,
            };
            sendMsg = await whatsAppWebCh.sendMessage(
              messageSender,
              buttonMessage,
              dynamicButton,
            );
            break;
          case "logos":
          case "menulogo":
          case "menulogos":
            const chatButtonInf = {
              buttonId: prefix + "brincadeiras",
              buttonText: {
                displayText: "🤡 MENU DE BRINCADEIRAS 🤡",
              },
              type: 1,
            };
            const unusedVariant = {
              buttonId: prefix + "alteradores",
              buttonText: {
                displayText: "💥 ALTERADORES DE AUDIO/V ⚡",
              },
              type: 1,
            };
            const _groupId = {
              buttonId: prefix + "efeitosimg",
              buttonText: {
                displayText: "🔸 EFEITOS DE IMAGEM 🔸",
              },
              type: 1,
            };
            buttons = [chatButtonInf, unusedVariant, _groupId];
            const menuItemData = {
              url: "" + logo,
            };
            buttonMessage = {
              image: menuItemData,
              caption: ChatMenuPresE(prefix),
              footerText: ":)",
              buttons: buttons,
              headerType: 4,
            };
            const placeholderH1 = {
              quoted: _chatMessages,
            };
            sendMsg = await whatsAppWebCh.sendMessage(
              messageSender,
              buttonMessage,
              placeholderH1,
            );
            break;
          case "menuadm":
          case "menuadms":
          case "adm":
            if (!__________messageIndex) {
              return _chatGroupId(
                "Só dono pode utilizar este tipo de comando.",
              );
            }
            const ____________________________________messageIndex = {
              buttonId: prefix + "infobot",
              buttonText: {
                displayText: "♦️ ÁUDIO DE INFORMAR SOBRE O DONO ♣️",
              },
              type: 1,
            };
            const updateStored = {
              buttonId: prefix + "infodono",
              buttonText: {
                displayText: "💥 INFORMAÇÕES DO DONO⚡",
              },
              type: 1,
            };
            buttons = [
              ____________________________________messageIndex,
              updateStored,
            ];
            const minifiedKey = {
              url: "" + logo,
            };
            buttonMessage = {
              image: minifiedKey,
              caption: adminGroupCha(prefix),
              footerText: ":)",
              buttons: buttons,
              headerType: 4,
            };
            const unusedVar = {
              quoted: _chatMessages,
            };
            sendMsg = await whatsAppWebCh.sendMessage(
              messageSender,
              buttonMessage,
              unusedVar,
            );
            break;
          case "menudono":
          case "donomenu":
            if (!__________messageIndex) {
              return _chatGroupId(
                "Só dono pode utilizar este tipo de comando.",
              );
            }
            const _userProfile = {
              buttonId: prefix + "infobot",
              buttonText: {
                displayText: "♦️ ÁUDIO DE INFORMAR SOBRE O DONO ♣️",
              },
              type: 1,
            };
            const ____generateUniqe = {
              buttonId: prefix + "infodono",
              buttonText: {
                displayText: "💥 INFORMAÇÕES DO DONO⚡",
              },
              type: 1,
            };
            buttons = [_userProfile, ____generateUniqe];
            const buttonArray = {
              url: "" + logo,
            };
            buttonMessage = {
              image: buttonArray,
              caption: GroupChatMenu(prefix),
              footerText: ":)",
              buttons: buttons,
              headerType: 4,
            };
            const valueArray = {
              quoted: _chatMessages,
            };
            sendMsg = await whatsAppWebCh.sendMessage(
              messageSender,
              buttonMessage,
              valueArray,
            );
            break;
          case "owner":
          case "odono":
          case "dono":
          case "infodono":
            numerodn = saveChatGroup.numerodono;
            wew = await getMessageBuf("" + logo);
            const undefinedVar = {
              quoted: _chatMessages,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              {
                image: wew,
                caption: EventChatInfo(prefix, numerodn),
              },
              undefinedVar,
            );
            break;
          case "efeitosimg":
          case "efeitos":
          case "efeitoimg":
          case "efeitosmarcar":
            const currentIndex = {
              buttonId: prefix + "brincadeiras",
              buttonText: {
                displayText: "🤡 MENU DE BRINCADEIRAS 🤡",
              },
              type: 1,
            };
            const createChatMen = {
              buttonId: prefix + "acodee",
              buttonText: {
                displayText: "💥 MENU DE LOGOS ⚡",
              },
              type: 1,
            };
            const _____________________________________messageIndex = {
              buttonId: prefix + "menu",
              buttonText: {
                displayText: "🔸 MENU 🔸",
              },
              type: 1,
            };
            buttons = [
              currentIndex,
              createChatMen,
              _____________________________________messageIndex,
            ];
            const createChatBtn = {
              url: "" + logo,
            };
            buttonMessage = {
              image: createChatBtn,
              caption: abilities(prefix),
              footerText: ":)",
              buttons: buttons,
              headerType: 4,
            };
            const menuButtonIDs = {
              quoted: _chatMessages,
            };
            sendMsg = await whatsAppWebCh.sendMessage(
              messageSender,
              buttonMessage,
              menuButtonIDs,
            );
            break;
          case "alteradores":
            wew = await getMessageBuf("" + logo);
            const caseMenuButtT = {
              quoted: _chatMessages,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              {
                image: wew,
                caption: groupChatAltr(prefix),
              },
              caseMenuButtT,
            );
            break;
          case "brincadeiras":
          case "brincadeira":
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for um, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            wew = await getMessageBuf("" + logo);
            const filterData = {
              quoted: _chatMessages,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              {
                image: wew,
                caption: groupGames(prefix),
              },
              filterData,
            );
            break;
          case "menupremium":
          case "menuprem":
            const uniqueId = {
              quoted: _chatMessages,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              {
                text: groupChatMenu(prefix),
              },
              uniqueId,
            );
            break;
          case "configurar-bot":
            const setDonorNum = {
              quoted: _chatMessages,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              {
                text: configureBot(prefix),
              },
              setDonorNum,
            );
            break;
          case "comandos-termux":
            const isPalindrome = {
              quoted: _chatMessages,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              {
                text: termuxCommand(prefix),
              },
              isPalindrome,
            );
            break;
          case "hospedar-heroku":
            const __groupId = {
              quoted: _chatMessages,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              {
                text: GroupChatHosp(prefix),
              },
              __groupId,
            );
            break;
          case "destrava":
            if (!firstIndex && !encryptedText) {
              return _chatGroupId(enviar.msg.premium);
            }
            const ______________________________________messageIndex = {
              quoted: messageIndex,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              {
                text: determineConc(prefix),
              },
              ______________________________________messageIndex,
            );
            break;
          case "perfil":
            try {
              ppimg = await whatsAppWebCh.profilePictureUrl(
                chatMessages.split("@")[0] + "@c.us",
              );
            } catch {
              ppimg =
                "https://i0.wp.com/www.gambarunik.id/wp-content/uploads/2019/06/Top-Gambar-Foto-Profil-Kosong-Lucu-Tergokil-.jpg";
            }
            var generateChatB =
              chatMessageWC[Math.floor(Math.random() * chatMessageWC.length)];
            const toggleContent = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
            const chatMenuButt = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
            const __chatGroupId =
              toggleContent[Math.floor(Math.random() * toggleContent.length)];
            const generatedHash =
              chatMenuButt[Math.floor(Math.random() * chatMenuButt.length)];
            const groupSettings = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
            const placeholderId = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
            const messageEncaps =
              groupSettings[Math.floor(Math.random() * groupSettings.length)];
            const createChatMsg =
              placeholderId[Math.floor(Math.random() * placeholderId.length)];
            const isValidEmail = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
            const chatButtonSrc = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
            const chatGroupButt =
              isValidEmail[Math.floor(Math.random() * isValidEmail.length)];
            const _______________________________________messageIndex =
              chatButtonSrc[Math.floor(Math.random() * chatButtonSrc.length)];
            gadop = "" + Math.floor(Math.random() * 100);
            const _groupChatData = Math.ceil(Math.random() * 10000);
            const buttonData = getUserLevel(chatMessages);
            const chatGroupMemb = getRequiredXp(chatMessages);
            const menuButtonAnd =
              "     「 🔥 ~_*PERFIL*_~ 🌈 」\n🗒 *Nome* : *" +
              messageInfo +
              "*\n🪀 *Número* : @" +
              chatMessages.split("@")[0] +
              "\n🐂 *Nível gado* : *" +
              __chatGroupId +
              generatedHash +
              "%*\n📱 *Seu Célular* : " +
              (messageIndex.key.id.length > 21
                ? "Android 🤣"
                : messageIndex.key.id.substring(0, 2) == "3A"
                  ? "IOS😂😂😅"
                  : "Zap zap web 😂😂☝🏼😅") +
              "\n😈 *Nível puta* : *" +
              messageEncaps +
              createChatMsg +
              "%*\n😋 *Nível de gostosura* : *" +
              chatGroupButt +
              _______________________________________messageIndex +
              "%*\n🍼 *Valor do programa* : *R$" +
              _groupChatData +
              "*\n\n➻ *~_CONSELHO_~* :\n" +
              generateChatB;
            if (verificado === true) {
              daftarimg = await getMessageBuf(ppimg);
              const ____________chatMessage = {
                image: daftarimg,
                caption: menuButtonAnd,
              };
              const _chatHistory = {
                quoted: _chatMessages,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                ____________chatMessage,
                _chatHistory,
              );
            } else {
              daftarimg = await getMessageBuf(ppimg);
              const _____________chatMessage = {
                image: daftarimg,
                caption: menuButtonAnd,
              };
              const selectedQuote = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                _____________chatMessage,
                selectedQuote,
              );
            }
            break;
          case "frases":
          case "frase":
            try {
              ppimg = await whatsAppWebCh.profilePictureUrl(
                chatMessages.split("@")[0] + "@c.us",
              );
            } catch {
              ppimg =
                "https://i0.wp.com/www.gambarunik.id/wp-content/uploads/2019/06/Top-Gambar-Foto-Profil-Kosong-Lucu-Tergokil-.jpg";
            }
            hehe = await fetchGroupCha(
              "https://www.luc4rio-rest-api.tk/api/aleatorios/frases",
            );
            if (hehe.error) {
              return _chatGroupId(hehe.error);
            }
            ccg =
              "\n  ‣ Author: " +
              hehe.Author +
              "\n \n  ‣ Criador: " +
              hehe.Criador +
              "\n \n  ‣ Frase: \n \n  " +
              hehe.Frase +
              "\n";
            daftarimg = await getMessageBuf(ppimg);
            const isValidData = {
              image: daftarimg,
              caption: ccg,
            };
            const __groupChatRef = {
              quoted: messageIndex,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              isValidData,
              __groupChatRef,
            );
            break;
          case "conselhobiblico":
          case "conselhosbiblico":
          case "conselhosb":
          case "conselhob":
            var chatNavButton =
              chatInteractG[Math.floor(Math.random() * chatInteractG.length)];
            jr =
              morningGreet +
              " " +
              messageInfo +
              " \n\nConselhos Bíblico para você: \n\n- " +
              chatNavButton +
              " \n\n> Bot: " +
              NomeDoBot +
              "\n> Grupo: " +
              parseMessage;
            const parseJsonData = {
              text: jr,
            };
            const menuItem = {
              mentionedJid: jr,
            };
            const ___groupChat = {
              quoted: messageIndex,
              contextInfo: menuItem,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              parseJsonData,
              ___groupChat,
            );
            break;
          case "tabela":
            if (verificado === true) {
              const quotes = {
                quoted: _chatMessages,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: __groupChatMemb(prefix),
                },
                quotes,
              );
            } else {
              const whatsMessageP = {
                quoted: messageIndex,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: __groupChatMemb(prefix),
                },
                whatsMessageP,
              );
            }
            break;
          case "destrava2":
            if (!firstIndex && !encryptedText) {
              return _chatGroupId(enviar.msg.premium);
            }
            const unusedHexCode = {
              quoted: messageIndex,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              {
                text: processGroupM(prefix),
              },
              unusedHexCode,
            );
            break;
          case "infovotação":
          case "infovotacao":
            if (verificado === true) {
              const msgGroupChat = {
                quoted: _chatMessages,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: calculateBubb(prefix),
                },
                msgGroupChat,
              );
            } else {
              const ___________________________________________________________________________________________messageIndex =
                {
                  quoted: messageIndex,
                };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: calculateBubb(prefix),
                },
                ___________________________________________________________________________________________messageIndex,
              );
            }
            break;
          case "infobemvindo":
          case "infobv":
            if (verificado === true) {
              const ______________chatMessage = {
                quoted: _chatMessages,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: welcomeNewMut(prefix),
                },
                ______________chatMessage,
              );
            } else {
              const __________________________________________________________________________________________messageIndex =
                {
                  quoted: messageIndex,
                };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: welcomeNewMut(prefix),
                },
                __________________________________________________________________________________________messageIndex,
              );
            }
            break;
          case "idiomas":
          case "idioma":
            txt =
              "  \nIDIOMAS DO GTTS OU DO TRADUTOR\n\nEXEMPLO :\n\n>> " +
              prefix +
              "gtts pt (texto)\n\n>> " +
              prefix +
              "traduzir pt/(texto)\n\no PT que coloquei, é a linguagem, então pode por no lugar as 2 letras que define a linguagem, iguais os exemplos e os idiomas abaixo.\n\n'af': 'Afrikaans',\n'sq': 'Albanian',\n'ar': 'Arabic',\n'hy': 'Armenian',\n'ca': 'Catalan',\n'hr': 'Croatian',\n'cs': 'Czech',\n'da': 'Danish',\n'nl': 'Dutch',\n'en': 'English',\n'eo': 'Esperanto',\n'fi': 'Finnish',\n'fr': 'French',\n'de': 'German',\n'el': 'Greek',\n'ht': 'Haitian Creole',\n'hi': 'Hindi',\n'hu': 'Hungarian',\n'is': 'Icelandic',\n'id': 'Indonesian',\n'it': 'Italian',\n'ja': 'Japanese',\n'ko': 'Korean',\n'la': 'Latin',\n'lv': 'Latvian',\n'mk': 'Macedonian',\n'no': 'Norwegian',\n'pl': 'Polish',\n'pt': 'Portugues',\n'ro': 'Romanian',\n'ru': 'Russian',\n'sr': 'Serbian',\n'sk': 'Slovak',\n'es': 'Spanish',\n'sw': 'Swahili',\n'sv': 'Swedish',\n'ta': 'Tamil',\n'th': 'Thai',\n'tr': 'Turkish',\n'vi': 'Vietnamese',\n'cy': 'Welsh'\n \n🔥" +
              saveChatGroup.NomeDoBot +
              "🔥";
            if (verificado === true) {
              const __messageData = {
                text: txt,
              };
              const _________whatsAppWebCh = {
                quoted: _chatMessages,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                __messageData,
                _________whatsAppWebCh,
              );
            } else {
              const _________whatsAppGroup = {
                text: txt,
              };
              const chatQuotation = {
                quoted: _chatMessages,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                _________whatsAppGroup,
                chatQuotation,
              );
            }
            break;
          case "infocontador":
            if (verificado === true) {
              const whatAppChatRe = {
                quoted: _chatMessages,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: getGroupChatM(prefix),
                },
                whatAppChatRe,
              );
            } else {
              const _____messageCount = {
                quoted: messageIndex,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: getGroupChatM(prefix),
                },
                _____messageCount,
              );
            }
            break;
          case "databoton":
            if (verificado === true) {
              const __________whatsAppWebCh = {
                quoted: _chatMessages,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: _manageGroupCh(prefix),
                },
                __________whatsAppWebCh,
              );
            } else {
              const _____________groupChatId = {
                quoted: messageIndex,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: _manageGroupCh(prefix),
                },
                _____________groupChatId,
              );
            }
            break;
          case "infolistanegra":
            if (verificado === true) {
              const whatsappChatM = {
                quoted: _chatMessages,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: userChatInfo(prefix),
                },
                whatsappChatM,
              );
            } else {
              const _________________________________________________________________________________________messageIndex =
                {
                  quoted: messageIndex,
                };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: userChatInfo(prefix),
                },
                _________________________________________________________________________________________messageIndex,
              );
            }
            break;
          case "infopalavrão":
          case "infopalavrao":
            if (verificado === true) {
              const ___chatMessages = {
                quoted: _chatMessages,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: isUserInGroup(prefix),
                },
                ___chatMessages,
              );
            } else {
              const messagingRoom = {
                quoted: messageIndex,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: isUserInGroup(prefix),
                },
                messagingRoom,
              );
            }
            break;
          case "infobancarac":
            if (verificado === true) {
              const ____chatMessages = {
                quoted: _chatMessages,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: bankInfo(prefix),
                },
                ____chatMessages,
              );
            } else {
              const replayedMsgId = {
                quoted: messageIndex,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: bankInfo(prefix),
                },
                replayedMsgId,
              );
            }
            break;
          case "git":
          case "git-bot":
          case "gitdobot":
          case "gitbot":
            if (verificado === true) {
              const quoteCache = {
                quoted: _chatMessages,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: GitChatMonit(prefix),
                },
                quoteCache,
              );
            } else {
              const _____chatMessageId = {
                quoted: messageIndex,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: GitChatMonit(prefix),
                },
                _____chatMessageId,
              );
            }
            break;
          case "git":
          case "gitdobot":
          case "gitbot":
            const tempCache = {
              buttonId: prefix + "termuxx",
              buttonText: {
                displayText: "🌀 Termux 0.117 🌀",
              },
              type: 1,
            };
            const _________________________________________messageIndex = {
              buttonId: prefix + "acodee",
              buttonText: {
                displayText: "⚡ Acode 1.2.143 ⚡",
              },
              type: 1,
            };
            const chatMenuButtT = {
              buttonId: prefix + "gitbtt",
              buttonText: {
                displayText: "🔸 GIT DO BOT 🔸",
              },
              type: 1,
            };
            buttons = [
              tempCache,
              _________________________________________messageIndex,
              chatMenuButtT,
            ];
            const internalCode = {
              url: "" + logo,
            };
            const chatButtonPla = {
              image: internalCode,
              caption: "Git Aleatory Bot",
              footerText: ":)",
              buttons: buttons,
              headerType: 4,
            };
            buttonMessage = chatButtonPla;
            sendMsg = await whatsAppWebCh.sendMessage(
              messageSender,
              buttonMessage,
            );
            break;
          case "termuxx":
            _chatGroupId(enviar.espere);
            ranp = randomItem(".");
            rano = randomItem(".apk");
            ini_buffer =
              "https://www.mediafire.com/file/plyu1fbkc9hpss4/Termux_117.apk/file";
            const handlePaginat = await downloadMedia(ini_buffer);
            groupChatPart(
              "wget " +
                ini_buffer +
                " -O " +
                ranp +
                " && ffmpeg -i " +
                ranp +
                " -vcodec libwebp -filter:v fps=fps=15 -lossless 1 -loop 0 -preset default -an -vsync 0 -s 320:320 " +
                rano,
              (handleWhatsPb) => {
                fsModule.unlinkSync(ranp);
                buff = fsModule.readFileSync(rano);
                const ChatMessage = {
                  document: handlePaginat,
                  mimetype: handlePaginat[0].mime,
                  filename: handlePaginat[0].nama,
                };
                const ________________________________________________________________messageIndex =
                  {
                    quoted: messageIndex,
                  };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  ChatMessage,
                  ________________________________________________________________messageIndex,
                );
                fsModule.unlinkSync(rano);
              },
            );
            break;
          case "mediafire":
            try {
              txt = ___messageIndex.join(" ");
              if (!txt) {
                return _chatGroupId("Cade o Link?");
              }
              _chatGroupId(
                "Vai enviar em PDF KKKKKKKK, se vira, coloca o arquivo dentro da pasta e muda o nome....",
              );
              bla = await fetchGroupCha(
                "https://aleatoryapi.herokuapp.com/api/mediafire?url=" +
                  txt +
                  "&&apikey=ale203",
              );
              _chatGroupId(
                "*Enviando o Arquivo: " +
                  bla.resultado[0].nama +
                  "\nPeso: " +
                  bla.resultado[0].size,
              );
              blabla = await getMessageBuf(bla.resultado[0].link);
              blabla1 = await getMessageBuf(bla.resultado[0].mime);
              blabla2 = await getMessageBuf(bla.resultado[0].mime);
              const downloadInfo = {
                document: blabla,
                mimetype: blabla1,
                filename: blabla2,
              };
              const messageQuoteN = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                downloadInfo,
                messageQuoteN,
              );
            } catch {
              _chatGroupId("ERROR");
            }
            break;
          case "ler":
          case "ocr":
          case "lerfoto":
            if (!firstIndex) {
              return _chatGroupId(enviar.msg.premium);
            }
            if (
              ((_index && !messageIndex.message.videoMessage) || userSession) &&
              ___messageIndex.length == 0
            ) {
              if (userSession) {
                encmedia =
                  messageIndex.message.extendedTextMessage.contextInfo
                    .quotedMessage.imageMessage;
              } else {
                encmedia = messageIndex.message.imageMessage;
              }
              rane = randomItem("." + (await getMessageExt(encmedia.mimetype)));
              buffimg = await _________________________messageIndex(
                encmedia,
                "image",
              );
              fsModule.writeFileSync(rane, buffimg);
              media = rane;
              _chatGroupId(enviar.espere);
              await processChatEm(media, {
                lang: "eng+ind",
                oem: 1,
                psm: 3,
              })
                .then((deleteMediaBy) => {
                  _chatGroupId(deleteMediaBy.trim());
                  fsModule.unlinkSync(media);
                })
                .catch((________chatGroupId) => {
                  _chatGroupId(________chatGroupId.message);
                  fsModule.unlinkSync(media);
                });
            } else {
              _chatGroupId("Somente fotos!");
            }
            break;
          case "premiumlist":
            if (!firstIndex) {
              return _chatGroupId(enviar.msg.premium);
            }
            tkks = "╭────*「 *PREMIUM USER👑* 」\n";
            for (let premiumHandle of handlePremium) {
              tkks += "│+  @" + premiumHandle.split("@")[0] + "\n";
            }
            tkks +=
              "│+ Total : " +
              handlePremium.length +
              "\n╰──────*「 *" +
              saveChatGroup.NomeDoBot +
              "* 」*────";
            const tokenizer = {
              mentionedJid: handlePremium,
            };
            const dataUrls = {
              quoted: messageIndex,
              contextInfo: tokenizer,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              tkks.trim(),
              extendedText,
              dataUrls,
            );
            break;
          case "getquoted":
          case "getinfo":
          case "get":
            _chatGroupId(
              JSON.stringify(
                messageIndex.message.extendedTextMessage.contextInfo,
                null,
                3,
              ),
            );
            break;
          case "id":
          case "figuid":
            if (!__________messageIndex && !messageIndex.key.fromMe) {
              return;
            }
            if (___messageType) {
              var base64EncodeS =
                messageIndex.message.extendedTextMessage.contextInfo.quotedMessage.stickerMessage.fileSha256.toString(
                  "base64",
                );
              _chatGroupId(base64EncodeS);
            }
            break;
          case "gerarcpf":
            if (!firstIndex) {
              return _chatGroupId(enviar.msg.premium);
            }
            cp1 = "" + (Math.floor(Math.random() * 300) + 600);
            cp2 = "" + (Math.floor(Math.random() * 300) + 600);
            cp3 = "" + (Math.floor(Math.random() * 300) + 600);
            cp4 = "" + (Math.floor(Math.random() * 30) + 60);
            cpf = cp1 + "." + cp2 + "." + cp3 + "-" + cp4;
            const displayButtns = {
              text: "CPF gerado com sucesso : " + cpf,
            };
            const groupChatHex = {
              quoted: messageIndex,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              displayButtns,
              groupChatHex,
            );
            break;
          case "cep":
            if (!firstIndex) {
              return _chatGroupId(enviar.msg.premium);
            }
            if (___messageIndex.length == 0) {
              return _chatGroupId(
                "Exemplo: " + (prefix + __messageIndex) + " 54330235",
              );
            }
            query = ___messageIndex.join(" ");
            get_result = await fetchGroupCha(
              "https://api-team-of-hero.herokuapp.com/api/tools/cep?apikey=apiteam&cep=" +
                query,
            );
            x = get_result.resultado;
            k =
              "CEP : " +
              x.cep +
              "\nLOGRADOURO: " +
              x.logradouro +
              "\nBAIRRO : " +
              x.bairro +
              "\nLOCALIDADE : " +
              x.localidade +
              "\nUF : " +
              x.uf +
              "\nIBGE : " +
              x.ibge +
              "\nGIA : " +
              x.gia +
              "\nDDD : " +
              x.ddd +
              "\nSIAFI : " +
              x.siafi;
            _chatGroupId(k);
            break;
          case "placa":
            if (!firstIndex) {
              return _chatGroupId(enviar.msg.premium);
            }
            if (___messageIndex.length == 0) {
              return _chatGroupId(
                "Exemplo: " + (prefix + __messageIndex) + " 54330235",
              );
            }
            query = ___messageIndex.join(" ");
            get_result = await fetchGroupCha(
              "http://api.ifindconsultas.tk/?token=2d6de38e-6c92-485e-bacb-db64139f8a02&placa=" +
                query,
            );
            x = get_result;
            k =
              "CPF : " +
              x.cpf +
              "\nNOME: " +
              x.nome +
              "\nPLACA : " +
              x.placa +
              "\nCHASSI : " +
              x.chassi +
              "\nRENAVAM : " +
              x.renavam +
              "\nCIDADE : " +
              x.cidade +
              "\nUF : " +
              x.uf +
              "\nCATEGORIA : " +
              x.categoria +
              "\nCOMBUSTÍVEL : " +
              x.combustivel;
            _chatGroupId(k);
            break;
          case "ddd":
            if (!firstIndex) {
              return _chatGroupId(enviar.msg.premium);
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("Use " + (prefix + __messageIndex) + " 81");
            }
            ddd = determineAndP.slice(5);
            ddds = await GroupChatTool.get(
              "https://brasilapi.com.br/api/ddd/v1/" + ddd,
            );
            dddlist =
              "Lista de Cidades de " +
              ddds.data.state +
              " com este DDD " +
              ChatMessageCn +
              ">\n\n";
            for (
              let cityCounter = 0;
              cityCounter < ddds.data.cities.length;
              cityCounter++
            ) {
              dddlist +=
                cityCounter +
                1 +
                " ⪧ *" +
                ddds.data.cities[cityCounter] +
                "*\n";
            }
            const anonymousData = {
              text: dddlist,
            };
            const chatButtonEnt = {
              quoted: messageIndex,
            };
            whatsAppWebCh.sendMessage(
              messageSender,
              anonymousData,
              chatButtonEnt,
            );
            break;
          case "encurtalink":
            if (!firstIndex) {
              return _chatGroupId(enviar.msg.premium);
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId(
                "Exemplo:\n" +
                  prefix +
                  "encurtalink https://youtube.com/c/aleatoryconteudos",
              );
            }
            try {
              link = ___messageIndex[0];
              anu = await GroupChatTool.get(
                "https://tinyurl.com/api-create.php?url=" + link,
              );
              _chatGroupId("" + anu.data);
            } catch (ErrorGroupID) {
              emror = String(ErrorGroupID);
              _chatGroupId("" + ErrorGroupID);
            }
            await enforceRateLb(chatMessages);
            break;
          case "calculadora":
          case "calcular":
          case "calc":
            teks = ___messageIndex.join(" ");
            if (
              !determineAndP.includes("1") &&
              !determineAndP.includes("2") &&
              !determineAndP.includes("3") &&
              !determineAndP.includes("4") &&
              !determineAndP.includes("5") &&
              !determineAndP.includes("6") &&
              !determineAndP.includes("7") &&
              !determineAndP.includes("8") &&
              !determineAndP.includes("9") &&
              !determineAndP.includes("10")
            ) {
              return _chatGroupId("KD O NÚMERO?");
            }
            console.log(
              "[",
              chatMessageHl("EVAL", "silver"),
              "]",
              chatMessageHl(
                dateHandler(messageIndex.messageTimestamp * 1000).format(
                  "DD/MM HH:mm:ss",
                ),
                "yellow",
              ),
              chatMessageHl(budy),
            );
            return _chatGroupId(JSON.stringify(eval("" + teks), null, "\t"));
            break;
          case "status":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (
              !encryptedText &&
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.adm);
            }
            statuszada =
              "╭╼╼╾❲ S T A T U S ❳╼╼╾╮\n│\n│➱ Antiaudio: " +
              (_____________messageIndex ? "✓" : "✕") +
              "\n│➱ Antidocumento: " +
              (______________messageIndex ? "✓" : "✕") +
              "\n│➱ Antifake: " +
              (encoderUnique ? "✓" : "✕") +
              "\n│➱ Antiimg: " +
              (groupId ? "✓" : "✕") +
              "\n│➱ AntiSticker: " +
              (encryptedId ? "✓" : "✕") +
              "\n│➱ Antilink: " +
              (_groupChatPart ? "✓" : "✕") +
              "\n│➱ Antiligação: " +
              (_messageId ? "✓" : "✕") +
              "\n│➱ AntiPv-Block: " +
              (messageId ? "✓" : "✕") +
              "\n│➱ AntilinkHard: " +
              (ChatConvoID ? "✓" : "✕") +
              "\n│➱ LimiteCaracteres: " +
              (chatMessageId ? "✓" : "✕") +
              "\n│➱ AntiPalavrão: " +
              (_________________messageIndex ? "✓" : "✕") +
              "\n│➱ Antivideo: " +
              (messageDecor ? "✓" : "✕") +
              "\n│➱ AntiLocalização: " +
              (_______________messageIndex ? "✓" : "✕") +
              "\n│➱ Ativiewonce: " +
              (___________________messageIndex ? "✓" : "✕") +
              "\n│➱ Bemvindo: " +
              (____________________messageIndex ? "✓" : "✕") +
              "\n│➱ Simih: " +
              (firstMessage ? "✓" : "✕") +
              "\n│➱ Modo brincadeira: " +
              (secretChatRef ? "✓" : "✕") +
              "\n│\n╰╼╾❲ " +
              NomeDoBot +
              " ❳╼╾╯";
            if (gifmenu === false) {
              wew = await getMessageBuf("" + logo);
              const ________whatsAppWebCh = {
                image: wew,
                caption: statuszada,
                thumbnail: null,
              };
              whatsAppWebCh.sendMessage(messageSender, ________whatsAppWebCh);
            } else {
              wew = await getMessageBuf("" + logo);
              const WhatsAppMedia = {
                video: wew,
                caption: statuszada,
                gifPlayback: true,
              };
              whatsAppWebCh.sendMessage(messageSender, WhatsAppMedia);
            }
            break;
          case "nomegp":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (!minifiedPlace) {
              return _chatGroupId(enviar.msg.Badmin);
            }
            blat = ___messageIndex.join(" ");
            whatsAppWebCh.groupUpdateSubject(messageSender, "" + blat);
            const placeholderVa = {
              quoted: messageIndex,
            };
            whatsAppWebCh.sendMessage(
              messageSender,
              {
                text: "Sucesso, alterou o nome do grupo",
              },
              placeholderVa,
            );
            break;
          case "descgp":
          case "descriçãogp":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (!minifiedPlace) {
              return _chatGroupId(enviar.msg.adm);
            }
            blabla = ___messageIndex.join(" ");
            whatsAppWebCh.groupUpdateDescription(messageSender, "" + blabla);
            const sanitizedFilm = {
              quoted: messageIndex,
            };
            whatsAppWebCh.sendMessage(
              messageSender,
              {
                text: "Sucesso, alterou a descrição do grupo",
              },
              sanitizedFilm,
            );
            break;
          case "setfotogp":
          case "fotogp":
            enhanceGroupA(messageSender);
            if (!userInteract) {
              return _chatGroupId("Só pode ser utilizado em Grupo");
            }
            if (!encryptedText) {
              return _chatGroupId("Você precisa ser ADM");
            }
            if (!minifiedPlace) {
              return _chatGroupId("O bot Precisa ser ADM");
            }
            if (!userSession) {
              return _chatGroupId(
                "Use: " + (prefix + __messageIndex) + " <Marque uma foto>",
              );
            }
            if (userSession) {
              ftgp =
                messageIndex.message.extendedTextMessage.contextInfo
                  .quotedMessage.imageMessage;
            } else {
              ftgp = messageIndex.message.imageMessage;
            }
            rane = randomItem("." + (await getMessageExt(ftgp.mimetype)));
            buffimg = await _________________________messageIndex(
              ftgp,
              "image",
            );
            fsModule.writeFileSync(rane, buffimg);
            medipp = rane;
            const eventId = {
              url: medipp,
            };
            await whatsAppWebCh.updateProfilePicture(messageSender, eventId);
            _chatGroupId("Foto do grupo alterada com sucesso");
            break;
          case "atividade":
          case "atividades":
            try {
              if (
                !encryptedText &&
                !_____________________messageIndex &&
                !________________messageIndex
              ) {
                return _chatGroupId(enviar.msg.adm);
              }
              if (userInteract && _saveGroupChat.indexOf(messageSender) >= 0) {
                var _buttonDetails = _saveGroupChat.indexOf(messageSender);
                teks = "*Atividade dos membros do grupo:*\n\n";
                _chatGroupButt = [];
                for (let messageRetrie of getMessageByA) {
                  if (__messageCount.indexOf(messageRetrie.jid) >= 0) {
                    var queueIndexFor = __messageCount.indexOf(
                      messageRetrie.jid,
                    );
                    teks +=
                      "*• Membro:* @" +
                      messageCount[_buttonDetails].numbers[
                        queueIndexFor
                      ].id.split("@")[0] +
                      "\n*• Comandos:* " +
                      messageCount[_buttonDetails].numbers[queueIndexFor]
                        .cmd_messages +
                      "\n*• Mensagens:* " +
                      messageCount[_buttonDetails].numbers[queueIndexFor]
                        .messages +
                      "\n\n----------------------------------\n\n";
                  } else {
                    teks +=
                      "*• Membro:* @" +
                      messageRetrie.id.split("@")[0] +
                      "\n*• Comandos:* 0\n*• Mensagens:* 0\n\n----------------------------------\n\n";
                  }
                  _chatGroupButt.push(messageRetrie.jid);
                }
                const ____groupChatMemb = {
                  mentionedJid: _chatGroupButt,
                };
                const combinedGroup = {
                  text: teks,
                  contextInfo: ____groupChatMemb,
                };
                const extractedQuot = {
                  quoted: messageIndex,
                };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  combinedGroup,
                  extractedQuot,
                );
              } else {
                return _chatGroupId("*Nada foi encontrado*");
              }
            } catch (exceptionCra) {
              console.log(exceptionCra);
            }
            break;
          case "linkgp":
          case "linkgroup":
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (!minifiedPlace) {
              return _chatGroupId(enviar.msg.Badmin);
            }
            linkgc = await whatsAppWebCh.groupInviteCode(messageSender);
            _chatGroupId("https://chat.whatsapp.com/" + linkgc);
            break;
          case "grupo":
            if (!userInteract) {
              return _chatGroupId("SÓ EM GRUPO");
            }
            if (!encryptedText) {
              return _chatGroupId("PRECISA SER ADMININASTROR");
            }
            if (!minifiedPlace) {
              return _chatGroupId("BOT PREPRECISA SER ADMININASTROR");
            }
            if (___messageIndex[0] === "a") {
              _chatGroupId("*GRUPO ABERTO COM SUCESSO*");
              await whatsAppWebCh.groupSettingUpdate(
                messageSender,
                "not_announcement",
              );
            } else if (___messageIndex[0] === "f") {
              _chatGroupId("*GRUPO FECHADO COM SUCESSO*");
              await whatsAppWebCh.groupSettingUpdate(
                messageSender,
                "announcement",
              );
            }
            break;
          case "grupoinfo":
          case "infogrupo":
          case "infogp":
          case "gpinfo":
          case "regras":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            ppUrl = await whatsAppWebCh.profilePictureUrl(
              messageSender,
              "image",
            );
            buffer = await getMessageBuf(ppUrl);
            const filterByAgeTh =
              await whatsAppWebCh.groupMetadata(messageSender);
            const unusedCode = {
              image: buffer,
              caption:
                "*NOME* : " +
                parseMessage +
                "\n*MEMBRO* : " +
                getMessageByA.length +
                "\n*ADMIN* : " +
                getTaxonomies.length +
                "\n*DESCRIÇÃO* : " +
                filterByAgeTh.desc,
              thumbnail: null,
            };
            const ____manageGroupCh = {
              quoted: messageIndex,
            };
            whatsAppWebCh.sendMessage(
              messageSender,
              unusedCode,
              ____manageGroupCh,
            );
            break;
          case "hidetag":
            if (!userInteract) {
              return _chatGroupId(
                "Este comando só deve ser utilizado em Grupo.",
              );
            }
            if (!encryptedText) {
              return _chatGroupId(
                "Você precisa ser ADM pra utilizar este comando",
              );
            }
            value = determineAndP.slice(9);
            __messageId = await whatsAppWebCh.groupMetadata(messageSender);
            hexadecimalRe = __messageId.participants;
            _chatGroupButt = [];
            hexadecimalRe.map(async (modifiedChatG) => {
              _chatGroupButt.push(
                modifiedChatG.id.replace("c.us", "s.whatsapp.net"),
              );
            });
            const _donorInfoBtn = {
              text: value,
              mentions: _chatGroupButt,
              quoted: messageIndex,
            };
            uiButtonInit = _donorInfoBtn;
            whatsAppWebCh.sendMessage(messageSender, uiButtonInit);
            break;
          case "totag":
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (
              ((_index && !messageIndex.message.videoMessage) ||
                ___messageType) &&
              ___messageIndex.length == 0
            ) {
              if (___messageType) {
                encmediau = JSON.parse(
                  JSON.stringify(messageIndex).replace("quotedM", "m"),
                ).message.extendedTextMessage.contextInfo;
              } else {
                encmediau = messageIndex;
              }
              file = await whatsAppWebCh.downloadAndSaveMediaMessage(
                encmediau,
                (filename = randomItem()),
              );
              value = ___messageIndex.join(" ");
              var __messageId =
                await whatsAppWebCh.groupMetadata(messageSender);
              var hexadecimalRe = __messageId.participants;
              var _chatGroupButt = [];
              hexadecimalRe.map(async (__whatsappGroup) => {
                _chatGroupButt.push(
                  __whatsappGroup.id.replace("c.us", "s.whatsapp.net"),
                );
              });
              const ____mentionedUser = {
                mentionedJid: _chatGroupButt,
              };
              const userChatQuote = {
                contextInfo: ____mentionedUser,
                quoted: messageIndex,
              };
              var uiButtonInit = userChatQuote;
              ini_buffer = fsModule.readFileSync(file);
              const stickerQuote = {
                sticker: ini_buffer,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                stickerQuote,
                uiButtonInit,
              );
              fsModule.unlinkSync(file);
            } else if (
              ((_index && !messageIndex.message.videoMessage) || userSession) &&
              ___messageIndex.length == 0
            ) {
              if (userSession) {
                encmediau = JSON.parse(
                  JSON.stringify(messageIndex).replace("quotedM", "m"),
                ).message.extendedTextMessage.contextInfo;
              } else {
                encmediau = messageIndex;
              }
              file = await whatsAppWebCh.downloadAndSaveMediaMessage(
                encmediau,
                (filename = randomItem()),
              );
              value = ___messageIndex.join(" ");
              var __messageId =
                await whatsAppWebCh.groupMetadata(messageSender);
              var hexadecimalRe = __messageId.participants;
              var _chatGroupButt = [];
              hexadecimalRe.map(async (addChatGroupU) => {
                _chatGroupButt.push(
                  addChatGroupU.id.replace("c.us", "s.whatsapp.net"),
                );
              });
              const _____mentionedUser = {
                mentionedJid: _chatGroupButt,
              };
              const contextualCha = {
                contextInfo: _____mentionedUser,
                quoted: messageIndex,
              };
              var uiButtonInit = contextualCha;
              ini_buffer = fsModule.readFileSync(file);
              const downloadedCha = {
                image: ini_buffer,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                downloadedCha,
                uiButtonInit,
              );
              fsModule.unlinkSync(file);
            } else if (
              ((_index && !messageIndex.message.videoMessage) ||
                _messageInfo) &&
              ___messageIndex.length == 0
            ) {
              if (_messageInfo) {
                encmediau = JSON.parse(
                  JSON.stringify(messageIndex).replace("quotedM", "m"),
                ).message.extendedTextMessage.contextInfo;
              } else {
                encmediau = messageIndex;
              }
              file = await whatsAppWebCh.downloadAndSaveMediaMessage(
                encmediau,
                (filename = randomItem()),
              );
              value = ___messageIndex.join(" ");
              var __messageId =
                await whatsAppWebCh.groupMetadata(messageSender);
              var hexadecimalRe = __messageId.participants;
              var _chatGroupButt = [];
              hexadecimalRe.map(async (webChatRoom) => {
                _chatGroupButt.push(
                  webChatRoom.id.replace("c.us", "s.whatsapp.net"),
                );
              });
              const whatsAppConvB = {
                mentionedJid: _chatGroupButt,
              };
              const whatsAppAudio = {
                mimetype: "audio/mp4",
                duration: 999999999,
                ptt: true,
                contextInfo: whatsAppConvB,
                quoted: messageIndex,
              };
              var uiButtonInit = whatsAppAudio;
              ini_buffer = fsModule.readFileSync(file);
              const _whatsAppMedia = {
                audio: ini_buffer,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                _whatsAppMedia,
                uiButtonInit,
              );
              fsModule.unlinkSync(file);
            } else if (
              ((_index && !messageIndex.message.videoMessage) ||
                receivedType) &&
              ___messageIndex.length == 0
            ) {
              if (receivedType) {
                encmediau = JSON.parse(
                  JSON.stringify(messageIndex).replace("quotedM", "m"),
                ).message.extendedTextMessage.contextInfo;
              } else {
                encmediau = messageIndex;
              }
              file = await whatsAppWebCh.downloadAndSaveMediaMessage(
                encmediau,
                (filename = randomItem()),
              );
              value = ___messageIndex.join(" ");
              var __messageId =
                await whatsAppWebCh.groupMetadata(messageSender);
              var hexadecimalRe = __messageId.participants;
              var _chatGroupButt = [];
              hexadecimalRe.map(async (groupUniqueId) => {
                _chatGroupButt.push(
                  groupUniqueId.id.replace("c.us", "s.whatsapp.net"),
                );
              });
              const groupMembersU = {
                mentionedJid: _chatGroupButt,
              };
              const gifChatPlaybk = {
                gifPlayback: true,
                contextInfo: groupMembersU,
                quoted: messageIndex,
              };
              var uiButtonInit = gifChatPlaybk;
              ini_buffer = fsModule.readFileSync(file);
              const videoData = {
                video: ini_buffer,
              };
              whatsAppWebCh.sendMessage(messageSender, videoData, uiButtonInit);
              fsModule.unlinkSync(file);
            } else if (
              ((_index && !messageIndex.message.videoMessage) || targetIndex) &&
              ___messageIndex.length == 0
            ) {
              if (targetIndex) {
                encmediau = JSON.parse(
                  JSON.stringify(messageIndex).replace("quotedM", "m"),
                ).message.extendedTextMessage.contextInfo;
              } else {
                encmediau = messageIndex;
              }
              file = await whatsAppWebCh.downloadAndSaveMediaMessage(
                encmediau,
                (filename = randomItem()),
              );
              value = ___messageIndex.join(" ");
              var __messageId =
                await whatsAppWebCh.groupMetadata(messageSender);
              var hexadecimalRe = __messageId.participants;
              var _chatGroupButt = [];
              hexadecimalRe.map(async (updatedChatId) => {
                _chatGroupButt.push(
                  updatedChatId.id.replace("c.us", "s.whatsapp.net"),
                );
              });
              const __mentionedUser = {
                mentionedJid: _chatGroupButt,
              };
              const TalkyHive = {
                mimetype: "text/plain",
                contextInfo: __mentionedUser,
                quoted: messageIndex,
              };
              var uiButtonInit = TalkyHive;
              ini_buffer = fsModule.readFileSync(file);
              const whatsAppChatB = {
                document: ini_buffer,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                whatsAppChatB,
                uiButtonInit,
              );
              fsModule.unlinkSync(file);
            } else if (
              ((_index && !messageIndex.message.videoMessage) ||
                receivedType) &&
              ___messageIndex.length == 0
            ) {
              if (receivedType) {
                encmediau = JSON.parse(
                  JSON.stringify(messageIndex).replace("quotedM", "m"),
                ).message.extendedTextMessage.contextInfo;
              } else {
                encmediau = messageIndex;
              }
              file = await whatsAppWebCh.downloadAndSaveMediaMessage(
                encmediau,
                (filename = randomItem()),
              );
              value = ___messageIndex.join(" ");
              var __messageId =
                await whatsAppWebCh.groupMetadata(messageSender);
              var hexadecimalRe = __messageId.participants;
              var _chatGroupButt = [];
              hexadecimalRe.map(async (_______chatGroupId) => {
                _chatGroupButt.push(
                  _______chatGroupId.id.replace("c.us", "s.whatsapp.net"),
                );
              });
              const _mentionedUser = {
                mentionedJid: _chatGroupButt,
              };
              const videoMessageD = {
                mimetype: "video/mp4",
                duration: 999999999,
                contextInfo: _mentionedUser,
                quoted: messageIndex,
              };
              var uiButtonInit = videoMessageD;
              ini_buffer = fsModule.readFileSync(file);
              const whatsappVideo = {
                video: ini_buffer,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                whatsappVideo,
                uiButtonInit,
              );
              fsModule.unlinkSync(file);
            } else {
              _chatGroupId(
                "Responder imagem/documento/gif/adesivo/áudio/vídeo com legenda " +
                  (prefix + __messageIndex),
              );
            }
            break;
          case "marcar":
            try {
              if (!userInteract) {
                return _chatGroupId(
                  "Este comando só deve ser utilizado em Grupo.",
                );
              }
              if (!encryptedText) {
                return _chatGroupId(
                  "Você precisa ser ADM pra utilizar este comando",
                );
              }
              members_id = [];
              if (___messageIndex.length > 1) {
                teks = determineAndP.slice(8).trim();
              } else {
                teks = "";
              }
              teks += "\n\n";
              for (let ________________chatMessage of getMessageByA) {
                teks +=
                  "*#* @" + ________________chatMessage.id.split("@")[0] + "\n";
                members_id.push(________________chatMessage.id);
              }
              ___________________________messageIndex(teks, members_id, true);
            } catch {
              _chatGroupId("ERROR!!");
            }
            break;
          case "marcar2":
            try {
              if (!userInteract) {
                return _chatGroupId(
                  "Este comando só deve ser utilizado em Grupo.",
                );
              }
              if (!encryptedText) {
                return _chatGroupId(
                  "Você precisa ser ADM pra utilizar este comando",
                );
              }
              members_id = [];
              if (___messageIndex.length > 1) {
                teks = determineAndP.slice(8).trim();
              } else {
                teks = "";
              }
              teks += "\n\n";
              for (let _userMessages of getMessageByA) {
                teks += "╠➥ @" + _userMessages.id.split("@")[0] + "\n";
                members_id.push(_userMessages.id);
              }
              _chatGroupId(teks);
            } catch {
              _chatGroupId("ERROR!!");
            }
            break;
          case "marcarwa":
            try {
              if (!userInteract) {
                return _chatGroupId(
                  "Este comando só deve ser utilizado em Grupo.",
                );
              }
              if (!encryptedText) {
                return _chatGroupId(
                  "Você precisa ser ADM pra utilizar este comando",
                );
              }
              members_id = [];
              if (___messageIndex.length > 1) {
                teks = determineAndP.slice(10).trim();
              } else {
                teks = "";
              }
              teks += "\n\n";
              for (let userId of getMessageByA) {
                teks += "╠➥ https://wa.me/" + userId.id.split("@")[0] + "\n";
                members_id.push(userId.id);
              }
              const sendTextToWhp = {
                text: teks,
              };
              const generateLinks = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                sendTextToWhp,
                generateLinks,
              );
            } catch {
              _chatGroupId("ERROR!!");
            }
            break;
          case "kick":
            if (!userInteract) {
              return _chatGroupId(
                "Este comando só deve ser utilizado em Grupo.",
              );
            }
            if (!encryptedText) {
              return _chatGroupId(
                "Você precisa ser ADM pra utilizar este comando",
              );
            }
            if (!minifiedPlace) {
              return _chatGroupId(
                "Bot precisa ser ADM, para executar esta função.",
              );
            }
            if (
              messageIndex.message.extendedTextMessage === undefined ||
              messageIndex.message.extendedTextMessage === null
            ) {
              return _chatGroupId("Marque a");
            }
            mentioned =
              messageIndex.message.extendedTextMessage.contextInfo.mentionedJid;
            if (mentioned.length > 1) {
              teks = "Pedidos recebidos, emitidos :\n";
              for (let processPlaceH of mentioned) {
                teks += "@" + processPlaceH.split("@")[0] + "\n";
              }
              ___________________________messageIndex(teks, mentioned, true);
              whatsAppWebCh.groupParticipantsUpdate(
                messageSender,
                mentioned,
                "remove",
              );
            } else {
              ___________________________messageIndex(
                "Pedidos recebidos, emitidos : @" + mentioned[0].split("@")[0],
                mentioned,
                true,
              );
              whatsAppWebCh.groupParticipantsUpdate(
                messageSender,
                mentioned,
                "remove",
              );
            }
            break;
          case "reviver":
            if (!userInteract) {
              return _chatGroupId(
                "Esse comando so funciona em grupo, sinto muito",
              );
            }
            if (!encryptedText) {
              return _chatGroupId(
                "❌ VOCÊ NÃO É ADM PRA UTILIZAR ESTE COMANDO, DESCULPE, QUEM SABE UM DIA 😂",
              );
            }
            if (
              messageIndex.message.extendedTextMessage === undefined ||
              messageIndex.message.extendedTextMessage === null
            ) {
              return _chatGroupId("Marque uma mensagem do alvo!");
            }
            add =
              messageIndex.message.extendedTextMessage.contextInfo.participant;
            ___groupChatMsg(5000);
            const messageHander = await whatsAppWebCh.groupParticipantsUpdate(
              messageSender,
              [add],
              "add",
            );
            _chatGroupId("Usuario Adicionado de volta ao grupo.");
            break;
          case "add":
            if (!___________messageIndex) {
              return _chatGroupId(
                "Comando Desativado por questões de segurança, estava ocasionandoo Ban do número do bot.",
              );
            }
            if (!encryptedText) {
              return _chatGroupId(
                "❌ VOCÊ NÃO É ADM PRA UTILIZAR ESTE COMANDO, DESCULPE, QUEM SABE UM DIA 😂",
              );
            }
            if (ChatMessageCn.length < 1) {
              return _chatGroupId("Quer adicionar uma alma?");
            }
            try {
              tdt = ___messageIndex[0];
              if (tdt.length < 1) {
                return _chatGroupId(
                  "Digita o número que deseja add, exemplo: " +
                    prefix +
                    "add 558198923680",
                );
              }
              if (
                messageIndex.message.extendedTextMessage === null ||
                messageIndex.message.extendedTextMessage === undefined
              ) {
                _chatGroupId("Irei adicionar ele(a) em 5 segundos...");
                adduser =
                  ChatMessageCn.replace(new RegExp("[()+-/ +/]", "gi"), "") +
                  "@s.whatsapp.net";
                await awaitMessageS(5000);
                chatResponse = await whatsAppWebCh.groupParticipantsUpdate(
                  messageSender,
                  [adduser],
                  "add",
                );
                o = chatResponse.participants[0];
                let _firstParticip = Object.values(o);
                if (_firstParticip[0].code == 409) {
                  return _chatGroupId("O alvo já está no grupo!");
                }
                if (_firstParticip[0].code == 403) {
                  return _chatGroupId("Erro, conta privada do usuário");
                }
                if (_firstParticip[0].code == 408) {
                  return _chatGroupId("Erro, usuário acabou de sair");
                }
                if (_firstParticip[0].code == 401) {
                  return _chatGroupId(
                    "Erro, porque o bot está bloqueado pelo alvo ",
                  );
                }
                if (tdt.includes(getMessageByA.id.split("@")[0])) {
                  return _chatGroupId(
                    "Esse membro já está no grupo, como você vai adicionar??? ",
                  );
                }
              } else {
                _chatGroupId("Irei adicionar ele(a) em 5 segundos...");
                await awaitMessageS(5000);
                adduser =
                  messageIndex.message.extendedTextMessage.contextInfo
                    .participant;
                chatResponse = await whatsAppWebCh.groupParticipantsUpdate(
                  messageSender,
                  [adduser],
                  "add",
                );
                o = chatResponse.participants[0];
                let chatMembers = Object.values(o);
                if (chatMembers[0].code == 409) {
                  return _chatGroupId("O alvo já está no grupo! ");
                }
                if (chatMembers[0].code == 403) {
                  return _chatGroupId("Falhou, porque em privado ");
                }
                if (chatMembers[0].code == 408) {
                  return _chatGroupId("Falha, porque o alvo acabou de sair ");
                }
                if (chatMembers[0].code == 401) {
                  return _chatGroupId(
                    "Falha, porque o bot está bloqueado pelo alvo ",
                  );
                }
              }
            } catch {
              _chatGroupId(
                "Izi, se não for adicionado provavelmente ele privou só para contatos adicionar ele em grupo.",
              );
            }
            break;
          case "ban":
            if (!userInteract) {
              return _chatGroupId(
                "Este comando só deve ser utilizado em Grupo.",
              );
            }
            if (!encryptedText) {
              return _chatGroupId(
                "Você precisa ser ADM pra utilizar este comando",
              );
            }
            if (!minifiedPlace) {
              return _chatGroupId(
                "Bot precisa ser ADM, para executar esta função.",
              );
            }
            if (
              messageIndex.message.extendedTextMessage != undefined ||
              messageIndex.message.extendedTextMessage != null
            ) {
              num =
                messageIndex.message.extendedTextMessage.contextInfo
                  .participant;
              const lastChatMsg = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: "Adeus " + num.split("@")[0],
                  mentions: [num],
                },
                lastChatMsg,
              );
              whatsAppWebCh.groupParticipantsUpdate(
                messageSender,
                [num],
                "remove",
              );
            } else {
              _chatGroupId("Responda a mensagem da pessoa");
            }
            break;
          case "apresentar":
          case "apr":
            messageIndex =
              "Bem vindo(a) ao grupo : " +
              parseMessage +
              "\n\n\n👾 •𝑬𝑵𝑻𝑹𝑶𝑼 𝑺𝑬 𝑨𝑷𝑹𝑬𝑺𝑬𝑵𝑻𝑨•\n📸 •F𝜣T𝜣\n👻 •N𝜣ME\n📌 •CID∆DE\n🗓️ •ID∆DE\n⚠️ •LEI∆ ∆S REGR∆S D𝜣 GRUP𝜣\n\n*APROVEITE O GRUPO!*";
            const _uniqueId = {
              text: messageIndex,
            };
            const uniqueFibonac = {
              quoted: _chatMessages,
            };
            whatsAppWebCh.sendMessage(messageSender, _uniqueId, uniqueFibonac);
            break;
          case "papof":
          case "regraspp":
            if (!encryptedText) {
              return _chatGroupId("Qual foi membro comum?");
            }
            messageIndex =
              "【᯽𒋨📷:𝑆𝑒 𝑎𝑝𝑟𝑒𝑠𝑒𝑛𝑡𝑒𝑚 𝑙𝑖𝑥𝑜𝑠🌚»°】\n𒋨·࣭࣪̇🔥ɴᴏᴍᴇ:\n𒋨·࣭࣪̇🔥ɪᴅᴀᴅᴇ:\n𒋨·࣭࣪̇🔥ʀᴀʙᴀ:\n*Aᴘʀᴇsᴇɴᴛᴇ-sᴇ sᴇ ǫᴜɪsᴇʀ.*\n𝙏𝘼𝙂𝙎➭᜔ׂ࠭ ⁸₈⁸|𝟖𝟖𝟖|𝟠𝟠𝟠| ེི⁸⁸⁸\n ──╌╌╌┈⊰★⊱┈╌╌╌┈─\n❌ ENTROU NO \nGRUPO INTERAJA, NÃO PRECISAMOS DE ENFEITES,INATIVOS SERAO REMOVIDOS ❌* \n\n/﹋<,︻╦╤─ ҉ - -----💥 \n/﹋ 🅴 🅱🅴🅼 🆅🅸🅽🅳🅾 🆂🅴🆄🆂 🅵🅸🅻🅷🅾🆂 🅳🅰 🅿🆄🆃🅰";
            const undefVar = {
              text: messageIndex,
            };
            const placeholderGc = {
              quoted: _chatMessages,
            };
            whatsAppWebCh.sendMessage(messageSender, undefVar, placeholderGc);
            break;
          case "bateria":
            _chatGroupId(
              "《 Aguarde, esta informação é apenas para saber a porcentagem da bateria do celular do Bot 》",
            );
            anu = await getMessageBuf(
              "https://eruakorl.sirv.com/Bot%20dudinha/images%20(1).jpeg?text.0.text=BATERIA&text.0.position.gravity=north&text.0.position.y=15%25&text.0.size=24&text.0.color=ffffff&text.0.font.family=Teko&text.0.font.weight=600&text.0.background.opacity=100&text.0.outline.blur=100&text.1.text=" +
                battre +
                "%&text.1.position.gravity=center&text.1.size=22&text.1.color=2aff00&text.1.font.family=Teko&text.1.font.weight=600&text.1.background.opacity=100&text.1.outline.blur=100&text.2.text=ALEATORY-BOT&text.2.position.gravity=center&text.2.position.y=26%25&text.2.size=24&text.2.color=ffffff&text.2.font.family=Teko&text.2.font.weight=600&text.2.background.opacity=100&text.2.outline.blur=100",
            );
            const groupchatMemb = {
              image: anu,
            };
            const footerIconPos = {
              participant: "0@s.whatsapp.net",
              ...{},
            };
            const _fetchData = {
              caption: battre + "%🔋",
            };
            const createButton = {
              imageMessage: _fetchData,
            };
            const _____placeholder = {
              key: footerIconPos,
              message: createButton,
            };
            const chatGroupDonP = {
              quoted: _____placeholder,
            };
            whatsAppWebCh.sendMessage(
              messageSender,
              groupchatMemb,
              chatGroupDonP,
            );
            break;
          case "autoban":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (!encryptedText && !__________messageIndex) {
              return _chatGroupId("Precisa ser Dono");
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("Hmmmm");
            }
            if (Number(___messageIndex[0]) === 1) {
              var _buttonDetails = __saveGroupChat.indexOf(messageSender);
              if (hexIdentifier) {
                unusedCodeSni[_buttonDetails].actived = true;
              } else {
                const groupData = {
                  groupId: messageSender,
                  actived: true,
                  number: [],
                };
                unusedCodeSni.push(groupData);
              }
              fsModule.writeFileSync(
                "./datab/grupos/adeuscara.json",
                JSON.stringify(unusedCodeSni, null, 2) + "\n",
              );
              _chatGroupId(
                "Ativou com sucesso o recurso de autoban neste grupo✔️",
              );
            } else if (Number(___messageIndex[0]) === 0) {
              var _buttonDetails = __saveGroupChat.indexOf(messageSender);
              if (hexIdentifier) {
                unusedCodeSni[_buttonDetails].actived = false;
              } else {
                const chatInfo = {
                  groupId: messageSender,
                  actived: false,
                  number: [],
                };
                unusedCodeSni.push(chatInfo);
              }
              fsModule.writeFileSync(
                "./datab/grupos/adeuscara.json",
                JSON.stringify(unusedCodeSni, null, 2) + "\n",
              );
              _chatGroupId(
                "Desativou com sucesso o recurso de autoban neste grupo✔️",
              );
            } else {
              _chatGroupId("1 para ativar, 0 para desativar");
            }
            break;
          case "listban":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            var _buttonDetails = __saveGroupChat.indexOf(messageSender);
            if (!hexIdentifier) {
              return _chatGroupId("*Nenhum Número não foi adicionado*");
            }
            teks = "*Números que vou moer na porrada se voltar 😡:*\n";
            for (i = 0; i < unusedCodeSni[_buttonDetails].number.length; ++i) {
              teks += "➤ *" + unusedCodeSni[_buttonDetails].number[i] + "*\n";
            }
            teks += "*Esses ai vou descer meu martelo do ban 🥵*";
            _chatGroupId(teks);
            break;
          case "addautorm":
          case "addautoban":
          case "listanegra":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (!encryptedText && !__________messageIndex) {
              return _chatGroupId("Precisa ser Dono");
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("Diga o numero sem espaço, + ou traço");
            }
            if (isNaN(___messageIndex[0])) {
              return _chatGroupId("Diga o numero sem espaço, + ou traço");
            }
            var _buttonDetails = __saveGroupChat.indexOf(messageSender);
            if (hexIdentifier) {
              var createChatBt = unusedCodeSni[_buttonDetails].number.indexOf(
                ___messageIndex[0],
              );
              if (createChatBt >= 0) {
                return _chatGroupId("*Esse Número ja esta incluso*");
              }
              unusedCodeSni[_buttonDetails].number.push(___messageIndex[0]);
            } else {
              const chatMessageDi = {
                groupId: messageSender,
                actived: false,
                number: [___messageIndex[0]],
              };
              unusedCodeSni.push(chatMessageDi);
            }
            fsModule.writeFileSync(
              "./datab/grupos/adeuscara.json",
              JSON.stringify(unusedCodeSni, null, 2) + "\n",
            );
            _chatGroupId("*Número adicionado a lista de autoban*");
            break;
          case "delremover":
          case "delautorm":
          case "delautoban":
          case "tirardalista":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (!encryptedText && !__________messageIndex) {
              return _chatGroupId("Precisa ser Dono");
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("Diga o numero sem espaço, + ou traço");
            }
            if (isNaN(___messageIndex[0])) {
              return _chatGroupId("Diga o numero sem espaço, + ou traço");
            }
            var _buttonDetails = __saveGroupChat.indexOf(messageSender);
            if (!hexIdentifier) {
              return _chatGroupId("*Nenhum Número não foi adicionado*");
            }
            var createChatBt = unusedCodeSni[_buttonDetails].number.indexOf(
              ___messageIndex[0],
            );
            if (createChatBt < 0) {
              return _chatGroupId("*Esse número não está incluso*");
            }
            unusedCodeSni[_buttonDetails].number.splice(createChatBt, 1);
            fsModule.writeFileSync(
              "./datab/grupos/adeuscara.json",
              JSON.stringify(unusedCodeSni, null, 2) + "\n",
            );
            _chatGroupId("*Número removido a lista de autoban*");
            break;
          case "banghost":
          case "banghosts":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (_saveGroupChat.indexOf(messageSender) >= 0) {
              for (let _messageQueue of getMessageByA) {
                if (__messageCount.indexOf(_messageQueue.id) >= 0) {
                  var queueIndexFor = __messageCount.indexOf(_messageQueue.id);
                  if (
                    messageCount[_buttonDetails].numbers[queueIndexFor]
                      .messages <= ___messageIndex[0]
                  ) {
                    if (getTaxonomies.includes(_messageQueue.id)) {
                      ___________________________messageIndex(
                        "@" +
                          _messageQueue.id +
                          " ta liberado da inspeção por ser admin",
                        [_messageQueue.id],
                        true,
                      );
                    } else {
                      whatsAppWebCh.groupParticipantsUpdate(
                        messageSender,
                        [_messageQueue.id],
                        "remove",
                      );
                    }
                  }
                } else if (getTaxonomies.includes(_messageQueue.id)) {
                  ___________________________messageIndex(
                    "@" +
                      _messageQueue.id +
                      " ta liberado da inspeção por ser admin",
                    [_messageQueue.id],
                    true,
                  );
                } else {
                  whatsAppWebCh.groupParticipantsUpdate(
                    messageSender,
                    [_messageQueue.id],
                    "remove",
                  );
                }
              }
            }
            break;
          case "correio":
            txt = determineAndP.slice(10);
            txtt = ___messageIndex.join(" ");
            txt1 = txt.split("/")[0];
            txt2 = txtt.split("/")[1];
            if (!txt) {
              return _chatGroupId("Cade o número da pessoa?");
            }
            if (!txtt) {
              return _chatGroupId("Cade a mensagem do correio??");
            }
            if (txt.includes("-")) {
              return _chatGroupId(
                "Tem que ser o número junto sem +, e não pode tá separado da /",
              );
            }
            if (txtt.includes("+")) {
              return _chatGroupId(
                "Tem que ser o número junto sem +, e não pode tá separado da /",
              );
            }
            if (!txtt.includes("/")) {
              return _chatGroupId(
                "Exemplo: " + prefix + "correio 558198923680/Oi Amor, sdds",
              );
            }
            bla =
              "╭┄━┄━┄━┄━┄━╮\n┞┧\xA0⸙. ͎۪۫\xA0\xA0\xA0\xA0\xA0\xA0\xA0\xA0\xA0\xA0💌\xA0\xA0ː͡₊ꞋꞌꞋꞌ\n┞┧Correio anônimo. \n┞┧Msg: " +
              txt2 +
              "\n┞┧\n╰┄━┄━┄━┄━┄━╮";
            const handleErrors = {
              text: bla,
            };
            whatsAppWebCh.sendMessage(txt1 + "@s.whatsapp.net", handleErrors);
            break;
          case "nome-bot":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            NomeDoBot = ___messageIndex.join(" ");
            saveChatGroup.NomeDoBot = NomeDoBot;
            fsModule.writeFileSync(
              "./dono/settings.json",
              JSON.stringify(saveChatGroup, null, "\t"),
            );
            _chatGroupId(
              "O nome do seu bot foi alterado com sucesso para : " +
                saveChatGroup.NomeDoBot,
            );
            break;
          case "nick-dono":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            NickDono = ___messageIndex.join(" ");
            saveChatGroup.NickDono = NickDono;
            fsModule.writeFileSync(
              "./dono/settings.json",
              JSON.stringify(saveChatGroup, null, "\t"),
            );
            _chatGroupId("O Nick Do Dono foi configurado para : " + NickDono);
            break;
          case "numero-dono":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            saveChatGroup.numerodono = ___messageIndex[0];
            saveChatGroup.numerodono = _______messageIndex;
            fsModule.writeFileSync(
              "./dono/settings.json",
              JSON.stringify(saveChatGroup, null, "\t"),
            );
            _chatGroupId(
              "O número dono foi configurado com sucesso para : " +
                saveChatGroup.numerodono,
            );
            break;
          case "prefixo-bot":
            if (___messageIndex.length < 1) {
              return;
            }
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            prefix = ___messageIndex[0];
            saveChatGroup.prefix = prefix;
            fsModule.writeFileSync(
              "./dono/settings.json",
              JSON.stringify(saveChatGroup, null, "\t"),
            );
            _chatGroupId("O prefixo foi alterado com sucesso para: " + prefix);
            break;
          case "setprefix":
            if (___messageIndex.length < 1) {
              return;
            }
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            prefix = ___messageIndex[0];
            saveChatGroup.prefix = prefix;
            fsModule.writeFileSync(
              "./dono/settings.json",
              JSON.stringify(saveChatGroup, null, "\t"),
            );
            _chatGroupId("O prefixo foi alterado com sucesso para: " + prefix);
            break;
          case "fotomenu":
          case "fundomenu":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            if (!userSession) {
              return _chatGroupId("Marque uma imagem");
            }
            _chatGroupId(
              "Você deve marcar uma imagem com esse comando, se não for de primeira, tente novamente, ok? ",
            );
            if (
              ((_index && !messageIndex.message.videoMessage) ||
                userSession ||
                receivedType) &&
              ___messageIndex.length == 0
            ) {
              if (userSession) {
                boij = JSON.parse(
                  JSON.stringify(messageIndex).replace("quotedM", "m"),
                ).message.extendedTextMessage.contextInfo.message.imageMessage;
              } else {
                boij = messageIndex;
              }
              imagem = await downloadWhats(boij, "image");
              owgi = Buffer.from([]);
              for await (const tempImage of imagem) {
                owgi = Buffer.concat([owgi, tempImage]);
              }
              res = await sendFileToCha(owgi);
              displayLogoEm.logo = logo;
              logo = res;
              fsModule.writeFileSync(
                "./logos/logos.json",
                JSON.stringify(displayLogoEm, null, "\t"),
              );
              _chatGroupId(
                "A foto do menu foi alterada com sucesso para: " + logo,
              );
            } else {
              _chatGroupId(
                "Mande uma imagem/vídeo com a legenda " +
                  (prefix + __messageIndex),
              );
            }
            break;
          case "setprefixs":
            if (___messageIndex.length < 1) {
              return;
            }
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            prefix = ___messageIndex[0];
            saveChatGroup.prefix = prefix;
            fsModule.writeFileSync(
              "./dono/settings.json",
              JSON.stringify(saveChatGroup, null, "\t"),
            );
            _chatGroupId("O prefixo foi alterado com sucesso para: " + prefix);
            break;
          case "nomegp":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (!minifiedPlace) {
              return _chatGroupId(enviar.msg.Badmin);
            }
            await whatsAppWebCh.groupUpdateSubject(
              messageSender,
              "" + determineAndP.slice(9),
            );
            const generateChatS = {
              quoted: messageIndex,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              {
                text: "Sucesso, alterou o nome do grupo",
              },
              generateChatS,
            );
            break;
          case "fotobot":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            if (!userSession) {
              return _chatGroupId(
                "Envie fotos com legendas " +
                  prefix +
                  "fotobot ou tags de imagem que já foram enviadas",
              );
            }
            buff = await _________________________messageIndex(
              messageIndex.message.extendedTextMessage.contextInfo.quotedMessage
                .imageMessage,
              "image",
            );
            await whatsAppWebCh.updateProfilePicture(___saveChatGroup, buff);
            _chatGroupId("Obrigado pelo novo perfil😗");
            break;
          case "clonar":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex
            ) {
              return _chatGroupId("Você quem é o proprietário?");
            }
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId(
                "Marque a pessoa que você quer clonar\n\n*EXEMPLO:* clone @",
              );
            }
            if (
              messageIndex.message.extendedTextMessage === undefined ||
              messageIndex.message.extendedTextMessage === null
            ) {
              return _chatGroupId("Tag cvk");
            }
            mentioned =
              messageIndex.message.extendedTextMessage.contextInfo
                .mentionedJid[0];
            let {
              jid: getRelevantCh,
              id: chatInfodonoB,
              notify: uniqueIdOrObj,
            } = getMessageByA.find(
              (________mentionedUser) => ________mentionedUser.id === mentioned,
            );
            try {
              pp = await whatsAppWebCh.profilePictureUrl(chatInfodonoB);
              buffer = await getMessageBuf(pp);
              whatsAppWebCh.updateProfilePicture(___saveChatGroup, buffer);
              ___________________________messageIndex(
                "Foto do perfil atualizada com sucesso, usando a foto do perfil @" +
                  chatInfodonoB.split("@")[0],
                [chatInfodonoB],
                true,
              );
            } catch (photoMissingC) {
              _chatGroupId("Putz, deu erro, a pessoa deve estar sem foto 😔");
            }
            break;
          case "leveling":
            if (!userInteract) {
              return _chatGroupId("Só em Grupo");
            }
            if (!encryptedText) {
              return _chatGroupId("Você precisa ser adm");
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("Ative pressione 1, Desativar pressione 0");
            }
            if (Number(___messageIndex[0]) === 1) {
              if (______________________messageIndex) {
                return _chatGroupId(
                  "*O recurso de nível já estava ativo antes*",
                );
              }
              playerLevelup.push(messageSender);
              fsModule.writeFileSync(
                "./datab/usuarios/leveling.json",
                JSON.stringify(playerLevelup),
              );
              _chatGroupId(enviar.levelon);
            } else if (Number(___messageIndex[0]) === 0) {
              if (!______________________messageIndex) {
                return _chatGroupId(
                  "O recurso de level já está Desativado neste grupo.",
                );
              }
              playerLevelup.splice(messageSender, 1);
              fsModule.writeFileSync(
                "./datab/usuarios/leveling.json",
                JSON.stringify(playerLevelup),
              );
              _chatGroupId(enviar.leveloff);
            } else {
              _chatGroupId("「* Adicionar parâmetro 1 ou 0 ");
            }
            break;
          case "level":
            if (!______________________messageIndex) {
              return _chatGroupId(
                "*O recurso de level está Desativado, para ativar consulte algum adm e mande ele digitar : " +
                  prefix +
                  "leveling 1",
              );
            }
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            const ______placeholder = getUserLevel(chatMessages);
            const _groupChatItem = getRequiredXp(chatMessages);
            if (
              ______placeholder === undefined &&
              _groupChatItem === undefined
            ) {
              return _chatGroupId(enviar.levelnol);
            }
            sem = chatMessages.replace("@s.whatsapp.net", "");
            resul =
              "     \n            ◪ *REGISTRO* ◪                                                                  \n            \n  ├─ ❏ *NICK* : " +
              messageInfo +
              "\n  ├─ ❏ *NÚMERO* : " +
              chatMessages.split("@")[0] +
              "\n  ├─ ❏ *PATENTE* : " +
              saveGroupChat +
              "               \n  ├─ ❏ *XP* : " +
              _groupChatItem +
              "\n  └─ ❏ *LEVEL* : " +
              ______placeholder;
            const chatMenuOpen = {
              text: resul,
            };
            const __index = {
              quoted: messageIndex,
            };
            await whatsAppWebCh
              .sendMessage(messageSender, chatMenuOpen, __index)
              .catch(async (_errorMessage) => {
                console.error(_errorMessage);
                await _chatGroupId("Error!\n" + _errorMessage);
              });
            break;
          case "bcgp":
          case "bcgc":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId(".......");
            }
            fgp = await getMessageByA;
            var processChatRe = messageIndex.participant;
            if ((_index && !messageIndex.message.videoMessage) || userSession) {
              encmedia = await _________________________messageIndex(
                messageIndex.message.extendedTextMessage.contextInfo
                  .quotedMessage.imageMessage,
                userSession,
              );
              for (let ___currentIndex of fgp) {
                const BufferImage = {
                  image: buff,
                };
                whatsAppWebCh.sendMessage(___currentIndex.id, BufferImage, {
                  caption:
                    "*「 TRANSMISSÃO 」*\n\nGrupo: " +
                    parseMessage +
                    "\n Número: wa.me/" +
                    chatMessages.split("@")[0] +
                    "\nMensagem : " +
                    determineAndP.slice(6),
                });
              }
              _chatGroupId("");
            } else {
              for (let fgpItem of fgp) {
                __handleGroupCh(
                  fgpItem.id,
                  "*「 TRANSMISSÃO 」*\n\nGrupo : " +
                    parseMessage +
                    "\n Número : wa.me/" +
                    chatMessages.split("@")[0] +
                    "\nMensagem : " +
                    determineAndP.slice(6),
                );
              }
              _chatGroupId("Grupo de transmissão bem-sucedido");
            }
            break;
          case "dono1":
            if (___messageIndex.length < 1) {
              return;
            }
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            dono1 = determineAndP.slice(8);
            handleChatRoy.dono1 = dono1;
            fsModule.writeFileSync(
              "./dono/nescessario.json",
              JSON.stringify(handleChatRoy, null, "\t"),
            );
            _chatGroupId(
              "Agora contem um segundo dono(a) alterado com sucesso para: " +
                dono1,
            );
            break;
          case "dono2":
            if (___messageIndex.length < 1) {
              return;
            }
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            dono2 = determineAndP.slice(8);
            handleChatRoy.dono2 = dono2;
            fsModule.writeFileSync(
              "./dono/nescessario.json",
              JSON.stringify(handleChatRoy, null, "\t"),
            );
            _chatGroupId(
              "Agora contem um segundo dono(a) alterado com sucesso para: " +
                dono2,
            );
            break;
          case "dono3":
            if (___messageIndex.length < 1) {
              return;
            }
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            dono3 = determineAndP.slice(8);
            handleChatRoy.dono3 = dono3;
            fsModule.writeFileSync(
              "./dono/nescessario.json",
              JSON.stringify(handleChatRoy, null, "\t"),
            );
            _chatGroupId(
              "Agora contem um terceiro dono(a) alterado com sucesso para: " +
                dono3,
            );
            break;
          case "dono4":
            if (___messageIndex.length < 1) {
              return;
            }
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            dono4 = determineAndP.slice(8);
            handleChatRoy.dono4 = dono4;
            fsModule.writeFileSync(
              "./dono/nescessario.json",
              JSON.stringify(handleChatRoy, null, "\t"),
            );
            _chatGroupId(
              "Agora contem um quarto dono(a) alterado com sucesso para: " +
                dono4,
            );
            break;
          case "dono5":
            if (___messageIndex.length < 1) {
              return;
            }
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            dono5 = determineAndP.slice(8);
            handleChatRoy.dono5 = dono5;
            fsModule.writeFileSync(
              "./dono/nescessario.json",
              JSON.stringify(handleChatRoy, null, "\t"),
            );
            _chatGroupId(
              "Agora contem um quinto dono(a) alterado com sucesso para: " +
                dono5,
            );
            break;
          case "dono6":
            if (___messageIndex.length < 1) {
              return;
            }
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            dono6 = determineAndP.slice(8);
            handleChatRoy.dono6 = dono6;
            fsModule.writeFileSync(
              "./dono/nescessario.json",
              JSON.stringify(handleChatRoy, null, "\t"),
            );
            _chatGroupId(
              "Agora contem um quinto dono(a) alterado com sucesso para: " +
                dono6,
            );
            break;
          case "getquoted":
            _chatGroupId(
              JSON.stringify(
                messageIndex.message.extendedTextMessage.contextInfo,
                null,
                3,
              ),
            );
            break;
          case "donos":
            p =
              "[ Lista de donos do bot " +
              saveChatGroup.NomeDoBot +
              " ] \n\nDono Oficial do bot: " +
              saveChatGroup.numerodono +
              "\n\n- [ 1 ] " +
              handleChatRoy.dono1 +
              "\n- [ 2 ] " +
              handleChatRoy.dono2 +
              "\n- [ 3 ] " +
              handleChatRoy.dono3 +
              "\n- [ 4 ] " +
              handleChatRoy.dono4 +
              "\n- [ 5 ] " +
              handleChatRoy.dono5 +
              "\n- [ 6 ] " +
              handleChatRoy.dono6 +
              " ";
            _chatGroupId(p);
            break;
          case "online":
          case "onlines":
          case "listonline":
          case "listonlines":
            let uniqueToken =
              ___messageIndex && /\d+\-\d+@g.us/.test(___messageIndex[0])
                ? ___messageIndex[0]
                : messageSender;
            let _______placeholder = [
              ...Object.keys(whatsAppWebCh.chats.get(uniqueToken).presences),
              whatsAppWebCh.user.id,
            ];
            whatsAppWebCh.sendMessage(
              messageSender,
              {
                text:
                  "𝒍𝒊𝒔𝒕𝒂 𝒅𝒆 𝒖𝒔𝒖𝒂𝒓𝒊𝒐𝒔 𝒐𝒏𝒍𝒊𝒏𝒆𝒔:\n" +
                  _______placeholder.map(
                    (removeUserMut) => "- @" + removeUserMut.replace(/@.+/, ""),
                  ).join`\n`,
              },
              {
                quoted: messageIndex,
                contextInfo: {
                  mentionedJid: _______placeholder,
                },
              },
            );
            break;
          case "admins":
          case "listadmins":
          case "listaadmins":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            ytb =
              "Lista de admins do grupo *" +
              initiateChat.subject +
              "*\nTotal : " +
              getTaxonomies.length +
              "\n\n";
            no = 0;
            for (let taxonomyItem of getTaxonomies) {
              no += 1;
              ytb +=
                "[" + no.toString() + "] @" + taxonomyItem.split("@")[0] + "\n";
            }
            ___________________________messageIndex(ytb, getTaxonomies, true);
            break;
          case "ausente":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(
                "Você não e o wa.me/" +
                  saveChatGroup.NumeroDono +
                  " so ele pode usar esse comando kkkk",
              );
            }
            offline = true;
            waktuafk = Date.now();
            if (___messageIndex.join(" ")) {
              anuu = ___messageIndex.join(" ");
            } else {
              anuu = "ativar";
            }
            alasanafk = anuu;
            anu = {
              contextInfo: {
                forwardingScore: 999,
                isForwarded: true,
                stanzaId: "B2673620DD5947E63E3ABE663F263",
                participant: saveChatGroup.numerodono + "@s.whatsapp.net",
                remoteJid: "" + messageSender,
                quotedMessage: {
                  imageMessage: {
                    caption: "OFFLINE",
                    jpegThumbnail: await getMessageBuf("" + linklogos),
                  },
                },
              },
            };
            const chatUIManager = {
              quoted: messageIndex,
              caption: anu,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              {
                text: "[❗] AGORA EU ESTOU OFFLINE",
              },
              chatUIManager,
            );
            await enforceRateLb(chatMessages);
            break;
          case "ativo":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(
                "Você não e o wa.me/" +
                  saveChatGroup.numerodono +
                  " so ele pode usar esse comando kkkk",
              );
            }
            offline = false;
            anu = {
              contextInfo: {
                forwardingScore: 999,
                isForwarded: true,
                stanzaId: "B2673620DD5947E63E3ABE663F263",
                participant: saveChatGroup.numerodono + "@s.whatsapp.net",
                remoteJid: "" + messageSender,
                quotedMessage: {
                  imageMessage: {
                    caption: "ONLINE",
                    jpegThumbnail: await getMessageBuf("" + linklogos),
                  },
                },
              },
            };
            const dataFetcher = {
              quoted: messageIndex,
              caption: anu,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              {
                text: "[❗] AGORA ESTOU ONLINE",
              },
              dataFetcher,
            );
            await enforceRateLb(chatMessages);
            break;
          case "serpremium":
          case "serprem":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            handlePremium.push(saveChatGroup.numerodono + "@s.whatsapp.net");
            fsModule.writeFileSync(
              "./datab/usuarios/premium.json",
              JSON.stringify(handlePremium),
            );
            _chatGroupId(
              "Pronto " +
                saveChatGroup.numerodono +
                " você foi adicionado na lista premium.",
            );
            break;
          case "addpremium":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            if (
              messageIndex.message.extendedTextMessage === undefined ||
              messageIndex.message.extendedTextMessage === null
            ) {
              return;
            }
            mentioned =
              messageIndex.message.extendedTextMessage.contextInfo.mentionedJid;
            pru = ".\n";
            for (let splitMentions of mentioned) {
              pru += "@" + splitMentions.split("@")[0] + "\n";
            }
            handlePremium.push("" + mentioned);
            fsModule.writeFileSync(
              "./datab/usuarios/premium.json",
              JSON.stringify(handlePremium),
            );
            susp =
              "👑@" +
              mentioned[0].split("@")[0] +
              " foi adicionado à lista de usuários premium com sucesso👑";
            ___________________________messageIndex("" + susp, mentioned, true);
            break;
          case "delpremium":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            if (
              messageIndex.message.extendedTextMessage === undefined ||
              messageIndex.message.extendedTextMessage === null
            ) {
              return;
            }
            mentioned =
              messageIndex.message.extendedTextMessage.contextInfo.mentionedJid;
            pru = ".\n";
            for (let processChatMs of mentioned) {
              pru += "@" + processChatMs.split("@")[0] + "\n";
            }
            let undefinedRef = false;
            Object.keys(handlePremium).forEach((isPremium) => {
              if (handlePremium[isPremium] === mentioned) {
                undefinedRef = isPremium;
              }
            });
            if (undefinedRef !== false) {
              handlePremium.splice(undefinedRef, 1);
              fsModule.writeFileSync(
                "./datab/usuarios/premium.json",
                JSON.stringify(handlePremium),
              );
            }
            susp =
              "✖@" +
              mentioned[0].split("@")[0] +
              " foi removido da lista de usuários premium✖";
            ___________________________messageIndex("" + susp, mentioned, true);
            break;
          case "limpar":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            clear =
              "🗑️\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n🗑️\n❲❗❳ *Lɪᴍᴘᴇᴢᴀ ᴅᴇ Cʜᴀᴛ Cᴏɴᴄʟᴜɪ́ᴅᴀ* ✅";
            if (verificado === true) {
              const clearTextMsgs = {
                text: clear,
              };
              const forwardedChat = {
                quoted: _chatMessages,
                contextInfo: {
                  forwardingScore: 500,
                  isForwarded: true,
                },
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                clearTextMsgs,
                forwardedChat,
              );
            } else {
              const clearChatMsg = {
                text: clear,
              };
              const _forwardedChat = {
                quoted: messageIndex,
                contextInfo: {
                  forwardingScore: 500,
                  isForwarded: true,
                },
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                clearChatMsg,
                _forwardedChat,
              );
            }
            break;
          case "clearchat":
          case "limparchat":
          case "limparmsg":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            const _sendGroupChat = {
              id: String,
              fromMe: true,
            };
            const messageButton = {
              message: _sendGroupChat,
            };
            const ___________________________________________messageIndex = {
              clear: messageButton,
            };
            await whatsAppWebCh.chatModify(
              ___________________________________________messageIndex,
              messageSender,
              [],
            );
            _chatGroupId("Chat limpo");
            break;
          case "addpalavra":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId(
                "Use assim : " +
                  (prefix + __messageIndex) +
                  " [palavrão]. exemplo " +
                  (prefix + __messageIndex) +
                  " puta",
              );
            }
            const ________placeholder = determineAndP.slice(12);
            wordInText.push(________placeholder);
            fsModule.writeFileSync(
              "./datab/grupos/palavras.json",
              JSON.stringify(wordInText),
            );
            _chatGroupId("Palavrão adicionado com sucesso!");
            await enforceRateLb(chatMessages);
            break;
          case "delpalavra":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId(
                "Use assim : " +
                  (prefix + __messageIndex) +
                  " [palavrão]. exemplo " +
                  (prefix + __messageIndex) +
                  " puta",
              );
            }
            let chatButtonMap = determineAndP.slice(12);
            wordInText.splice(chatButtonMap);
            fsModule.writeFileSync(
              "./datab/grupos/palavras.json",
              JSON.stringify(wordInText),
            );
            _chatGroupId("Palavrão removido da lista com sucesso!");
            await enforceRateLb(chatMessages);
            break;
          case "listapalavrão":
          case "listapalavra":
          case "listpalavra":
            let __chatButtons =
              "Esta é a lista de palavrão\nTotal : " + wordInText.length + "\n";
            for (let wordForButton of wordInText) {
              __chatButtons += "➸ " + wordForButton.replace(wordInText) + "\n";
            }
            await _chatGroupId(__chatButtons);
            await enforceRateLb(chatMessages);
            break;
          case "criartabela":
            if (!userInteract) {
              return _chatGroupId(
                "Este comando só deve ser utilizado em Grupo.",
              );
            }
            if (!encryptedText) {
              return _chatGroupId("Só ADM pode utilizar este comando.");
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("*Escreva o que você quer por na tabela*");
            }
            teks = ___messageIndex.join(" ");
            if (messageSender.includes(_groupChatMemb)) {
              const newUserEntry = {
                jid: messageSender,
                msg: teks,
              };
              var newUserData = newUserEntry;
              _groupChatMemb.push(newUserData);
              fsModule.writeFileSync(
                "./datab/grupos/tabelagp.json",
                JSON.stringify(_groupChatMemb, null, 2) + "\n",
              );
              _chatGroupId("*TABELA CRIADA COM SUCESSO!*");
            } else {
              var _buttonDetails = UniqueId.indexOf(messageSender);
              _groupChatMemb[_buttonDetails].msg = teks;
              fsModule.writeFileSync(
                "./datab/grupos/tabelagp.json",
                JSON.stringify(_groupChatMemb, null, 2) + "\n",
              );
              _chatGroupId("*Tabela alterada com sucesso!*");
            }
            break;
          case "tabelas":
          case "tabelagp":
            var _buttonDetails = UniqueId.indexOf(messageSender);
            teks = _groupChatMemb[_buttonDetails].msg;
            _chatGroupId(teks);
            break;
          case "legendabv":
            if (!userInteract) {
              return _chatGroupId(
                "Este comando só deve ser utilizado em Grupo.",
              );
            }
            if (!encryptedText) {
              return _chatGroupId("Só ADM pode utilizar este comando.");
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("*Escreva a mensagem de boas-vindas*");
            }
            teks = determineAndP.slice(11);
            if (placeholderN) {
              var _buttonDetails =
                ____________________________messageIndex.indexOf(messageSender);
              welcomeGroup[_buttonDetails].msg = teks;
              fsModule.writeFileSync(
                "./datab/grupos/welcomegp.json",
                JSON.stringify(welcomeGroup, null, 2) + "\n",
              );
              _chatGroupId("*Mensagem de boas vindas alteradas com sucesso!*");
            } else {
              const userGroupChat = {
                jid: messageSender,
                msg: teks,
              };
              var newUserData = userGroupChat;
              welcomeGroup.push(newUserData);
              fsModule.writeFileSync(
                "./datab/grupos/welcomegp.json",
                JSON.stringify(welcomeGroup, null, 2) + "\n",
              );
              _chatGroupId("*Mensagem de boas vindas criada com sucesso!*");
            }
            break;
          case "legendasaiu":
            if (!userInteract) {
              return _chatGroupId("Só em grupo pode utilizar este comando.");
            }
            if (!encryptedText) {
              return _chatGroupId("Só ADM pode utilizar este tipo de Comando.");
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("*Escreva a mensagem de saída*");
            }
            teks = determineAndP.slice(13);
            if (_messageTypeTo) {
              var _buttonDetails = chatGroupInfo.indexOf(messageSender);
              handleChatLea[_buttonDetails].msg = teks;
              fsModule.writeFileSync(
                "./datab/grupos/byegp.json",
                JSON.stringify(handleChatLea, null, 2) + "\n",
              );
              _chatGroupId("*Mensagem de saída alteradas com sucesso!*");
            } else {
              const newUserChat = {
                jid: messageSender,
                msg: teks,
              };
              var newUserData = newUserChat;
              handleChatLea.push(newUserData);
              fsModule.writeFileSync(
                "./datab/grupos/byegp.json",
                JSON.stringify(handleChatLea, null, 2) + "\n",
              );
              _chatGroupId("*Mensagem de saída criada com sucesso!*");
            }
            break;
          case "legendabv2":
            if (!userInteract) {
              return _chatGroupId(
                "Este comando só deve ser utilizado em Grupo.",
              );
            }
            if (!encryptedText) {
              return _chatGroupId("Só ADM pode utilizar este comando.");
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("*Escreva a mensagem de boas-vindas*");
            }
            teks = determineAndP.slice(12);
            if (______________________________messageIndex) {
              var _buttonDetails =
                _____________________________messageIndex.indexOf(
                  messageSender,
                );
              welcomeNewGu4[_buttonDetails].msg = teks;
              fsModule.writeFileSync(
                "./datab/grupos/welcomegp2.json",
                JSON.stringify(welcomeNewGu4, null, 2) + "\n",
              );
              _chatGroupId("*Mensagem de boas vindas2 alteradas com sucesso!*");
            } else {
              const newChatUser = {
                jid: messageSender,
                msg: teks,
              };
              var newUserData = newChatUser;
              welcomeNewGu4.push(newUserData);
              fsModule.writeFileSync(
                "./datab/grupos/welcomegp2.json",
                JSON.stringify(welcomeNewGu4, null, 2) + "\n",
              );
              _chatGroupId("*Mensagem de boas vindas2 criada com sucesso!*");
            }
            break;
          case "legendasaiu2":
            if (!userInteract) {
              return _chatGroupId("Só em grupo pode utilizar este comando.");
            }
            if (!encryptedText) {
              return _chatGroupId("Só ADM pode utilizar este tipo de Comando.");
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("*Escreva a mensagem de saída*");
            }
            teks = determineAndP.slice(14);
            if (_messageTypeTo) {
              var _buttonDetails = chatGroupInfo.indexOf(messageSender);
              _handleChatLea[_buttonDetails].msg = teks;
              fsModule.writeFileSync(
                "./datab/grupos/byegp2.json",
                JSON.stringify(_handleChatLea, null, 2) + "\n",
              );
              _chatGroupId("*Mensagem de saída2 alteradas com sucesso!*");
            } else {
              const _________chatMessage = {
                jid: messageSender,
                msg: teks,
              };
              var newUserData = _________chatMessage;
              _handleChatLea.push(newUserData);
              fsModule.writeFileSync(
                "./datab/grupos/byegp2.json",
                JSON.stringify(_handleChatLea, null, 2) + "\n",
              );
              _chatGroupId("*Mensagem de saída2 criada com sucesso!*");
            }
            break;
          case "fundobemvindo":
          case "fundobv":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            if (!userSession) {
              return _chatGroupId("Marque uma imagem");
            }
            _chatGroupId(
              "Você deve marcar uma imagem com esse comando, se não for de primeira, tente novamente, ok? ",
            );
            if (
              ((_index && !messageIndex.message.videoMessage) ||
                userSession ||
                receivedType) &&
              ___messageIndex.length == 0
            ) {
              if (userSession || receivedType) {
                boij = JSON.parse(
                  JSON.stringify(messageIndex).replace("quotedM", "m"),
                ).message.extendedTextMessage.contextInfo;
              } else {
                boij = messageIndex;
              }
              imagem = await downloadWhats(boij, "image");
              owgi = Buffer.from([]);
              for await (const concatenatedB of imagem) {
                owgi = Buffer.concat([owgi, concatenatedB]);
              }
              res = await sendFileToCha(owgi);
              fundo1 = res;
              handleChatRoy.fundo1 = fundo1;
              fsModule.writeFileSync(
                "./dono/nescessario.json",
                JSON.stringify(handleChatRoy, null, "\t"),
              );
              _chatGroupId(
                "A imagem de bem vindo foi alterado com sucesso para: " +
                  fundo1,
              );
            }
            break;
          case "fundosaiu":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            if (!userSession) {
              return _chatGroupId("Marque uma imagem");
            }
            _chatGroupId(
              "Você deve marcar uma imagem com esse comando, se não for de primeira, tente novamente, ok? ",
            );
            if (
              ((_index && !messageIndex.message.videoMessage) ||
                userSession ||
                receivedType) &&
              ___messageIndex.length == 0
            ) {
              if (userSession || receivedType) {
                boij = JSON.parse(
                  JSON.stringify(messageIndex).replace("quotedM", "m"),
                ).message.extendedTextMessage.contextInfo;
              } else {
                boij = messageIndex;
              }
              imagem = await downloadWhats(boij, "image");
              owgi = Buffer.from([]);
              for await (const _____imageBuffer of imagem) {
                owgi = Buffer.concat([owgi, _____imageBuffer]);
              }
              res = await sendFileToCha(owgi);
              fundo2 = res;
              handleChatRoy.fundo2 = fundo2;
              fsModule.writeFileSync(
                "./dono/nescessario.json",
                JSON.stringify(handleChatRoy, null, "\t"),
              );
              _chatGroupId(
                "A imagem de saiu foi alterado com sucesso para: " + fundo2,
              );
            }
            break;
          case "antiviewonce":
          case "antiview":
            if (!encryptedText) {
              return _chatGroupId("Só ADM pode utilizar este comando.");
            }
            if (!userInteract) {
              return _chatGroupId("[📍] SOMENTE EM GRUPOS");
            }
            if (___messageIndex[0] == "1") {
              if (___________________messageIndex) {
                return _chatGroupId("*Já está ativado!!*");
              }
              ensureUniqueD.push(messageSender);
              fsModule.writeFileSync(
                "./datab/grupos/antiviewonce.json",
                JSON.stringify(ensureUniqueD),
              );
              _chatGroupId(
                "*Anti visualização unica foi ativado neste grupo!*",
              );
            } else if (___messageIndex[0] == "0") {
              let userIndex = ensureUniqueD.indexOf(messageSender);
              if (!___________________messageIndex) {
                return _chatGroupId("*Já está desativado*");
              }
              ensureUniqueD.splice(userIndex, 1);
              fsModule.writeFileSync(
                "./datab/grupos/antiviewonce.json",
                JSON.stringify(ensureUniqueD),
              );
              _chatGroupId(
                "*Anti visualização unica foi desativado neste grupo!*",
              );
            } else {
              _chatGroupId("*1 para ativar, 0 para desativar*");
            }
            break;
          case "antiligar":
          case "antiligacao":
          case "antiligação":
            try {
              if (
                !__________messageIndex &&
                !________messageIndex &&
                !groupDataTrak &&
                !_____________________messageIndex &&
                !________________messageIndex &&
                !messageIndex.key.fromMe
              ) {
                return _chatGroupId(enviar.msg.donosmt);
              }
              if (___messageIndex.length < 1) {
                return _chatGroupId("Hmmmm");
              }
              if (Number(___messageIndex[0]) === 1) {
                if (_messageId) {
                  return _chatGroupId("Ja esta ativo");
                }
                preventFuture.push("Ativado");
                fsModule.writeFileSync(
                  "./datab/usuarios/anticall.json",
                  JSON.stringify(preventFuture),
                );
                _chatGroupId(
                  "Ativou com sucesso o recurso de antiligação no bot✔️",
                );
              } else if (Number(___messageIndex[0]) === 0) {
                if (!_messageId) {
                  return _chatGroupId("Ja esta Desativado");
                }
                fsModule.writeFileSync(
                  "./datab/usuarios/anticall.json",
                  JSON.stringify([]),
                );
                _chatGroupId(
                  "Desativou com sucesso o recurso de antiligação no bot✔️",
                );
              } else {
                _chatGroupId("1 para ativar, 0 para desativar");
              }
            } catch {
              _chatGroupId("Falha ao ativar");
            }
            break;
          case "antipvon":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return await _chatGroupId("Apenas Meu Dono");
            }
            if (banChats) {
              return await _chatGroupId("já está ativo o modo antipv");
            }
            banChats = true;
            handleChatRoy.banChats = banChats;
            fsModule.writeFileSync(
              "./dono/nescessario.json",
              JSON.stringify(handleChatRoy, null, "\t"),
            );
            await whatsAppWebCh.sendMessage(messageSender, {
              text: "*Sucesso alterado para modo antipv, pv não poderá ser utilizado",
            });
            break;
          case "antipvoff":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return await _chatGroupId("Apenas meu dono o owner");
            }
            if (!banChats) {
              return await _chatGroupId("Nao estava ativado ainda");
            }
            banChats = false;
            handleChatRoy.banChats = banChats;
            fsModule.writeFileSync(
              "./dono/nescessario.json",
              JSON.stringify(handleChatRoy, null, "\t"),
            );
            await whatsAppWebCh.sendMessage(messageSender, {
              text: "*Sucesso modo antipv desligado, pv liberado.",
            });
            break;
          case "verificadoon":
          case "vron":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return await _chatGroupId("Apenas Meu Dono");
            }
            if (verificado === true) {
              return await _chatGroupId(
                "Ja esta com verificado ativado em tudo.",
              );
            }
            verificado = true;
            handleChatRoy.verificado = verificado;
            fsModule.writeFileSync(
              "./dono/nescessario.json",
              JSON.stringify(handleChatRoy, null, "\t"),
            );
            await whatsAppWebCh.sendMessage(messageSender, {
              text: "*VERIFICADO ATIVADO EM TODOS MENUS, INCLUINDO ALGUNS COMANDOS.*",
            });
            break;
          case "verificadooff":
          case "vroff":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return await _chatGroupId("Apenas meu dono o owner");
            }
            if (verificado === false) {
              return await _chatGroupId(
                "Ja esta com verificado Desativado em tudo.",
              );
            }
            verificado = false;
            handleChatRoy.verificado = verificado;
            fsModule.writeFileSync(
              "./dono/nescessario.json",
              JSON.stringify(handleChatRoy, null, "\t"),
            );
            await whatsAppWebCh.sendMessage(messageSender, {
              text: "*VERIFICADO DESATIVADO EM TODOS MENUS, INCLUINDO ALGUNS COMANDOS.*",
            });
            break;
          case "antipv":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (!__________messageIndex) {
              return _chatGroupId(
                "Apenas dono pode ativar/desativar essa função..",
              );
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("1 pra ligar / 0 pra desligar");
            }
            if (Number(___messageIndex[0]) === 1) {
              if (messageId) {
                return _chatGroupId("Ja esta ativo");
              }
              convertToCSV.push("Ativado");
              fsModule.writeFileSync(
                "./datab/usuarios/antipv.json",
                JSON.stringify(convertToCSV),
              );
              _chatGroupId(
                "🌀 Ativou com sucesso o recurso de Anti Privado 📝",
              );
            } else if (Number(___messageIndex[0]) === 0) {
              if (!messageId) {
                return _chatGroupId("Ja esta Desativado");
              }
              pesquisar = "Ativado";
              processo = convertToCSV.indexOf(pesquisar);
              while (processo >= 0) {
                convertToCSV.splice(processo, 1);
                processo = convertToCSV.indexOf(pesquisar);
              }
              fsModule.writeFileSync(
                "./datab/usuarios/antipv.json",
                JSON.stringify(newUserWelder),
              );
              _chatGroupId("‼️ Desativou com sucesso o recurso De ANTIPV✔️");
            } else {
              _chatGroupId("1 para ativar, 0 para desativar");
            }
            break;
          case "block":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            if (
              messageIndex.message.extendedTextMessage === undefined ||
              messageIndex.message.extendedTextMessage === null
            ) {
              return;
            }
            mentioned =
              messageIndex.message.extendedTextMessage.contextInfo.mentionedJid;
            pru = ".\n";
            for (let mentionsLoop of mentioned) {
              pru += "@" + mentionsLoop.split("@")[0] + "\n";
            }
            banUserGroup.push("" + mentioned);
            fsModule.writeFileSync(
              "./datab/usuarios/banned.json",
              JSON.stringify(banUserGroup),
            );
            susp =
              "🚫@" +
              mentioned[0].split("@")[0] +
              " foi banido e não poderá mais usar os comandos do bot🚫";
            ___________________________messageIndex("" + susp, mentioned, true);
            break;
          case "unblock":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            if (
              messageIndex.message.extendedTextMessage === undefined ||
              messageIndex.message.extendedTextMessage === null
            ) {
              return;
            }
            mentioned =
              messageIndex.message.extendedTextMessage.contextInfo.mentionedJid;
            pru = ".\n";
            for (let userMentions of mentioned) {
              pru += "@" + userMentions.split("@")[0] + "\n";
            }
            banUserGroup.splice("" + mentioned);
            fsModule.writeFileSync(
              "./datab/usuarios/banned.json",
              JSON.stringify(banUserGroup),
            );
            susp =
              "❎@" +
              mentioned[0].split("@")[0] +
              " foi desbanido e poderá novamente usar os comandos do bot❎";
            ___________________________messageIndex("" + susp, mentioned, true);
            break;
          case "blocklist":
            jrc = "ESTA É A LISTA DE NÚMEROS BLOQUEADOS :\n";
            for (let userBanSignal of banUserGroup) {
              jrc += "~> @" + userBanSignal.split("@")[0] + "\n";
            }
            jrc += "Total : " + banUserGroup.length;
            const hexCode = {
              mentionedJid: banUserGroup,
            };
            const chatGroupMenu = {
              quoted: messageIndex,
              contextInfo: hexCode,
            };
            whatsAppWebCh.sendMessage(
              messageSender,
              jrc.trim(),
              extendedText,
              chatGroupMenu,
            );
            break;
          case "acess":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            teks = determineAndP.slice(7);
            groupChatPart(teks, (messageFromAw, appWebChatMsg) => {
              const trueMessageAw = {
                quoted: messageIndex,
              };
              if (messageFromAw) {
                return whatsAppWebCh.sendMessage(
                  messageSender,
                  {
                    text: "root@ALEATORY-BOT:~ " + messageFromAw,
                  },
                  trueMessageAw,
                );
              }
              if (appWebChatMsg) {
                const _________________chatMessage = {
                  text: appWebChatMsg,
                };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  _________________chatMessage,
                );
              }
            });
            break;
          case "bangp":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            if (_storeChatData) {
              return _chatGroupId("Este grupo ja está banido");
            }
            banMemberBypL.push(messageSender);
            fsModule.writeFileSync(
              "./datab/grupos/banchat.json",
              JSON.stringify(banMemberBypL),
            );
            _chatGroupId("Grupo banido com sucesso");
            break;
          case "unbangp":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            let actionName = banMemberBypL.indexOf(messageSender);
            banMemberBypL.splice(actionName, 1);
            fsModule.writeFileSync(
              "./datab/grupos/banchat.json",
              JSON.stringify(banMemberBypL),
            );
            _chatGroupId("Grupo desbanido...");
            break;
          case "limitec":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !________________messageIndex
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            if (___messageIndex.length < 1) {
              return;
            }
            if (!setTimeout && !messageIndex.key.fromMe) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            limitefl = ___messageIndex.join(" ");
            enforceTimeLm.limitefl = limitefl;
            fsModule.writeFileSync(
              "./datab/usuarios/flood.json",
              JSON.stringify(enforceTimeLm, null, "\t"),
            );
            _chatGroupId(
              limitefl + " foi adicionado como limite de antiflood ",
            );
            break;
          case "execut":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex
            ) {
              return;
            }
            try {
              return eval(
                "(async() => { " + ___messageIndex.join(" ") + "})()",
              );
            } catch (_______errorHandler) {
              _chatGroupId("" + _______errorHandler);
            }
            break;
          case "exec":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !_____________________messageIndex &&
              !________________messageIndex
            ) {
              return;
            }
            try {
              paramsQuoted =
                messageIndex.message.extendedTextMessage.contextInfo
                  .quotedMessage.conversation ||
                messageIndex.message.extendedTextMessage.contextInfo
                  .quotedMessage.extendedTextMessage.text;
              return eval("" + paramsQuoted);
              console.log("[EXEC]~> " + paramsQuoted);
            } catch (__________chatGroupId) {
              _chatGroupId(__________chatGroupId);
            }
            break;
          case "fdroidsrc":
            src = ___messageIndex.join(" ");
            if (!src) {
              return _chatGroupId(
                "O que você deseja procurar no fdroid, algum aplicativo?, digite algo.",
              );
            }
            blap = await fetchGroupCha(
              "http://api-exteam.herokuapp.com/api/fdroid/search?apk=" +
                src +
                "&apikey=" +
                alekey,
            );
            bla = "==================\n\n";
            for (let blapElement of blap.resultado) {
              bla += "Nome do App: " + blapElement.nome + "\n";
              bla += "Link: " + blapElement.link + "\n";
              bla += "Descrição: " + blapElement.desc + "\n";
              bla += "\n\n==================\n\n";
            }
            _chatGroupId(bla.trim());
            break;
          case "fdroid":
            dwn = ___messageIndex.join(" ");
            if (!dwn) {
              return _chatGroupId("Cade o Link pra eu baixar o aplicativo?");
            }
            blar = await fetchGroupCha(
              "http://api-exteam.herokuapp.com/api/fdroid/download?link=" +
                dwn +
                "&apikey=" +
                alekey,
            );
            bla = "- Título: " + blar.titulo + "\n - Versão: " + blar.versão;
            _chatGroupId("Baixando..\n" + bla + ", aguarde...");
            const data = {
              quoted: messageIndex,
            };
            __placeholder(
              {
                document: blar.link_down,
                mimetype: "document/apk",
                filename: blar.titulo + ".apk",
              },
              data,
            );
            _chatGroupId(
              "Se tiver problema na hora de instalar o apk, é só encaminhar pra os arquivos e instalar por lá.",
            );
            break;
          case "speed":
          case "ping":
            const chatButtonGam = chatTimestamP();
            const _chatGroupMenu = chatTimestamP() - chatButtonGam;
            hora1 = dateHandler.tz("America/Sao_Paulo").format("HH:mm:ss");
            uptime = process.uptime();
            bla =
              "\n┌─────────────────┐\n\n  Velocidade Do Bot + Informações \n\n┌─────────────────┐\n\n│ Velocidade: " +
              _chatGroupMenu.toFixed(4) +
              "\n\n┌─────────────┐\n│ Tempo Ativo: \n│ [ " +
              secondsToHms(uptime) +
              " ] \n└───────────\n\n│ Data: " +
              eventDate +
              " \n\n│ Plataforma Ativa: Heroku\n\n│ Grupo: " +
              parseMessage +
              " \n\n│ Solicitou Comando: " +
              messageInfo +
              "\n\n└───────────〔 " +
              hora1 +
              " 〕\n";
            const interactionBt = {
              text: bla,
            };
            const ___messageId = {
              quoted: _chatMessages,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              interactionBt,
              ___messageId,
            );
            break;
          case "gtts":
            const ChatModuleId = {
              text:
                "Cade o texto?, digite algo Exemplo:\n" + prefix + "gtts PT Oi",
            };
            const messageStore = {
              quoted: messageIndex,
            };
            if (___messageIndex.length < 1) {
              return whatsAppWebCh.sendMessage(
                messageSender,
                ChatModuleId,
                messageStore,
              );
            }
            const isNotNull = require("./armor/gtts")(___messageIndex[0]);
            const __uniqueId = {
              quoted: messageIndex,
            };
            if (___messageIndex.length < 2) {
              return whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: "Falta colocar o código do idioma!",
                },
                __uniqueId,
              );
            }
            dtt = determineAndP.slice(8);
            ranm = randomItem(".mp3");
            rano = randomItem(".ogg");
            if (dtt.length > 500) {
              _chatGroupId(
                "Para reduzir spam o máximo de letras permitidas são 500!",
              );
            } else {
              isNotNull.save(ranm, dtt, function () {
                groupChatPart(
                  "ffmpeg -i " + ranm + " -ar 48000 -vn -c:a libopus " + rano,
                  (conditionalVo) => {
                    fsModule.unlinkSync(ranm);
                    buffer = fsModule.readFileSync(rano);
                    if (conditionalVo) {
                      return _chatGroupId("Falha");
                    }
                    const privateText = {
                      audio: buffer,
                      ptt: true,
                    };
                    const ______quotedMessage = {
                      quoted: messageIndex,
                    };
                    whatsAppWebCh.sendMessage(
                      messageSender,
                      privateText,
                      ______quotedMessage,
                    );
                    fsModule.unlinkSync(rano);
                  },
                );
              });
            }
            break;
          case "tagme":
            const minifiedCodeS = {
              text: "@" + chatMessages.split("@")[0] + " ✔️",
              contextInfo: {
                mentionedJid: [chatMessages],
              },
            };
            const minifiedVar = {
              text: minifiedCodeS,
            };
            await whatsAppWebCh.sendMessage(messageSender, minifiedVar);
            break;
          case "blockcmd":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            tp = ___messageIndex.join(" ");
            if (
              tp.includes("blockcmd blockcmd") ||
              tp.includes("blockcmd  blockcmd")
            ) {
              return _chatGroupId(
                "Tá louco maluco?, Quer banir o comando de bloquear comando?",
              );
            }
            if (fetchBlocking(messageSender).includes(___messageIndex[0])) {
              return _chatGroupId("Este comando já está blockeado");
            }
            addChatCommad(messageSender, ___messageIndex[0]);
            _chatGroupId("O comando " + ___messageIndex[0] + " Foi blockeado");
            break;
          case "unblockcmd":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak
            ) {
              return _chatGroupId(enviar.msg.donosmt);
            }
            tp = ___messageIndex.join(" ");
            if (
              tp.includes("blockcmd unblockcmd") ||
              tp.includes("blockcmd  unblockcmd")
            ) {
              return _chatGroupId(
                "Tá louco maluco?, Quer banir o comando de desbloquear comando?",
              );
            }
            if (!fetchBlocking(messageSender).includes(___messageIndex[0])) {
              return _chatGroupId("Este comando já está  desbloqueado");
            }
            deleteChatCom(messageSender, ___messageIndex[0]);
            _chatGroupId(
              "O comando " + ___messageIndex[0] + " Foi desblockeado",
            );
            break;
          case "listacomandos":
            tkks = "╭─*「 *COMANDOS BLOCK* 」\n";
            for (let appendMessage of fetchBlocking(messageSender)) {
              tkks += "│+  " + appendMessage + "\n";
            }
            tkks +=
              "│+ Total : " +
              fetchBlocking(messageSender).length +
              "\n╰──────*「 *" +
              NomeDoBot +
              "* 」*────";
            const MessageFormat = {
              quoted: messageIndex,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              tkks.trim(),
              extendedText,
              MessageFormat,
            );
            break;
          case "avalie":
            const ___chatGroupId = determineAndP.slice(8);
            if (___messageIndex.length <= 1) {
              return _chatGroupId(
                "Exemplo: " + prefix + 'avalie "Bot muito bom, parabéns. "',
              );
            }
            const chatButtonId = {
              quoted: messageIndex,
            };
            if (___messageIndex.length >= 400) {
              return whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: "Máximo 400 caracteres",
                },
                chatButtonId,
              );
            }
            var processChatRe = messageIndex.participant;
            tdptls =
              "[ Avaliação ]\nDe: wa.me/" +
              chatMessages.split("@s.whatsapp.net")[0] +
              "\n: " +
              ___chatGroupId;
            const chatMenuButtG = {
              mentionedJid: [chatMessages],
            };
            const xqk = {
              text: tdptls,
              contextInfo: chatMenuButtG,
            };
            var uiButtonInit = xqk;
            const GroupChatSpec = {
              text: uiButtonInit,
            };
            const uniqueIdent = {
              quoted: messageIndex,
            };
            await whatsAppWebCh.sendMessage(
              saveChatGroup.numerodono + "@s.whatsapp.net",
              GroupChatSpec,
              uniqueIdent,
            );
            _chatGroupId(
              "mensagem enviada ao meu dono, obrigado pela avaliação, iremos melhorar a cada dia.",
            );
            break;
          case "bug":
            const caseID = determineAndP.slice(5);
            if (___messageIndex.length <= 1) {
              return _chatGroupId(
                "Exemplo: " +
                  prefix +
                  'bug "ocorreu um erro no comando sticker"',
              );
            }
            const unusedItem = {
              quoted: messageIndex,
            };
            if (___messageIndex.length >= 800) {
              return whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: "Máximo 800 caracteres",
                },
                unusedItem,
              );
            }
            var processChatRe = messageIndex.participant;
            teks1 =
              "[ Problema ]\nDe: wa.me/" +
              chatMessages.split("@s.whatsapp.net")[0] +
              "\nErro ou bug: " +
              caseID;
            const initialize = {
              mentionedJid: [chatMessages],
            };
            const messageAction = {
              text: teks1,
              contextInfo: initialize,
            };
            var uiButtonInit = messageAction;
            const menuOptions = {
              text: uiButtonInit,
            };
            const _createButton = {
              quoted: messageIndex,
            };
            await whatsAppWebCh.sendMessage(
              saveChatGroup.numerodono + "@s.whatsapp.net",
              menuOptions,
              _createButton,
            );
            _chatGroupId(
              "mensagem enviada ao meu dono, se enviar muitas mensagens repetida por zoueiras, você sera banido de utilizar os comandos do bot.",
            );
            break;
          case "sugestão":
          case "sugestao":
            const getPreference = determineAndP.slice(10);
            if (___messageIndex.length <= 1) {
              return _chatGroupId(
                "Exemplo: " +
                  prefix +
                  'sugestao "Opa, crie um comando tal, que ele funcione de tal maneira, isso será muito bom, não só pra mim, mas pra vários fazer isso.."',
              );
            }
            const undefinedMap = {
              quoted: messageIndex,
            };
            if (___messageIndex.length >= 800) {
              return whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: "Máximo 800 caracteres",
                },
                undefinedMap,
              );
            }
            var processChatRe = messageIndex.participant;
            sug =
              "[ Sugestões ]\nDe: wa.me/" +
              chatMessages.split("@s.whatsapp.net")[0] +
              "\n: " +
              getPreference;
            const _________placeholder = {
              mentionedJid: [chatMessages],
            };
            const __________placeholder = {
              text: sug,
              contextInfo: _________placeholder,
            };
            var uiButtonInit = __________placeholder;
            const chatManager = {
              text: uiButtonInit,
            };
            const __chatGroupMenu = {
              quoted: messageIndex,
            };
            await whatsAppWebCh.sendMessage(
              saveChatGroup.numerodono + "@s.whatsapp.net",
              chatManager,
              __chatGroupMenu,
            );
            _chatGroupId(
              "mensagem enviada ao meu dono, obrigado pela sugestão, tentar ouvir o máximo possível de sugestões.",
            );
            break;
          case "pinterest":
            try {
              if (!ChatMessageCn) {
                return _chatGroupId(
                  "Digite o nome da imagem que vc quer buscar\nExemplo: " +
                    (prefix + __messageIndex) +
                    " cat",
                );
              }
              _chatGroupId(enviar.espere);
              blap = await getMessageBuf(
                "http://aleatoryapi.herokuapp.com/api/pinterest?text=" +
                  ChatMessageCn +
                  "&apikey=ale203",
              );
              const ___imageData = {
                image: blap,
                thumbnail: null,
              };
              const ____quotedMessage = {
                quoted: messageIndex,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                ___imageData,
                ____quotedMessage,
              );
            } catch {
              _chatGroupId("ERROR!!");
            }
            break;
          case "videourl":
          case "videopralink":
          case "gerarlink":
          case "imgpralink":
            try {
              if (
                (userSession || receivedType) &&
                ___messageIndex.length == 0
              ) {
                _chatGroupId(enviar.espere);
                if (userSession || receivedType) {
                  boij = JSON.parse(
                    JSON.stringify(messageIndex).replace("quotedM", "m"),
                  ).message.extendedTextMessage.contextInfo.message
                    .imageMessage;
                } else {
                  boij = messageIndex;
                }
                owgi = await _________________________messageIndex(
                  boij,
                  "image",
                );
                res = await sendFileToCha(owgi);
                _chatGroupId(res);
              } else {
                _chatGroupId(
                  "Mande uma imagem/vídeo com a legenda " +
                    (prefix + __messageIndex),
                );
              }
            } catch {
              _chatGroupId("Ocorreu algum Error, desculpe 😔");
            }
            break;
          case "printsite":
          case "print":
            try {
              txt = ___messageIndex.join(" ");
              if (txt.length < 8) {
                return _chatGroupId(
                  "Digite qual site você deseja tirar o print, por Exemplo: " +
                    prefix +
                    "printsite Google.com",
                );
              }
              _chatGroupId(enviar.espere);
              printp = await fetchGroupCha(
                "https://aleatoryapi.herokuapp.com/api/ssweb?url=" +
                  txt +
                  "&apikey=ale203",
              );
              printimg = await getMessageBuf(printp.link);
              const printImageApi = {
                image: printimg,
              };
              const activeMessage = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                printImageApi,
                activeMessage,
              );
            } catch {
              _chatGroupId("ERROR");
            }
            break;
          case "ytsearch":
            try {
              psq = ___messageIndex.join(" ");
              if (psq.length < 2) {
                return _chatGroupId(
                  "O que você deseja encontrar?, diga o nome do vídeo ou da música, e irei informar os links que correspondem.",
                );
              }
              blar = await fetchGroupCha(
                "https://aleatoryapi.herokuapp.com/api/ytsrc?q=" +
                  psq +
                  "&apikey=ale203",
              );
              pla = "==============\n\n";
              for (let titleUrlObj of blar.resultado) {
                pla += "Titulo: " + titleUrlObj.title + "\n";
                pla += "Link: " + titleUrlObj.url;
                pla += "\n\n=============\n\n";
              }
              _chatGroupId(pla.trim());
            } catch {
              _chatGroupId("Error!!");
            }
            break;
          case "igdl":
          case "instadw":
            link = ___messageIndex.join(" ");
            if (!link) {
              return _chatGroupId(
                "Ops, insira o link de um video/foto do instagram.",
              );
            }
            _chatGroupId(enviar.espere);
            try {
              post = await fetchGroupCha(
                "https://aleatoryapi.herokuapp.com/api/instagram?url=" +
                  link +
                  "&apikey=ale203",
              );
              s_video = await getMessageBuf(post.resultado[0].downloadUrl);
              const _videoBuffer = {
                video: s_video,
              };
              const lastIndexOfWh = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                _videoBuffer,
                lastIndexOfWh,
              );
            } catch {
              _chatGroupId(
                "O vídeo deve ser privado, ou é imagem, só pode video.",
              );
            }
            break;
          case "twitter":
            link = ___messageIndex.join(" ");
            if (!link) {
              return _chatGroupId("Ops, insira o link de um video do twitter");
            }
            _chatGroupId(enviar.espere);
            try {
              post = await fetchGroupCha(
                "https://aleatoryapi.herokuapp.com/api/twitter?link=" +
                  link +
                  "&apikey=ale203",
              );
              descc = post.resultado.desc;
              video_hd = await getMessageBuf(post.resultado.HD);
              const whatsappMedia = {
                video: video_hd,
                caption: descc,
              };
              const quoteIndex = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                whatsappMedia,
                quoteIndex,
              );
            } catch {
              _chatGroupId("Error!!");
            }
            break;
          case "facebook":
          case "facemp4":
          case "fb":
            teks = ___messageIndex[0];
            _chatGroupId(enviar.espere);
            res = await fbDown(teks).catch((groupID) => {
              _chatGroupId("" + groupID);
            });
            getParsedData = res[0];
            result =
              "「 *Facebook Downloader* 」\n• *Título:* " +
              getParsedData.judul +
              "\n• *Fonte :* " +
              getParsedData.source +
              "\n• *Tamanho :* " +
              getParsedData.size +
              "\n• *Qualidade :* " +
              getParsedData.quality +
              "\n• *Modelo :* " +
              getParsedData.type +
              "\n• *Nome do arquivo :* " +
              getParsedData.judul +
              "." +
              getParsedData.type;
            const updateMessage = {
              image: getParsedData.thumb,
              caption: result,
            };
            const validator = {
              quoted: messageIndex,
            };
            __placeholder(updateMessage, validator);
            const errorDetails = {
              quoted: messageIndex,
            };
            __placeholder(
              {
                video: getParsedData.link,
                mimetype: "video/mp4",
              },
              errorDetails,
            );
            await enforceRateLb(chatMessages);
            break;
          case "ytmp4":
            try {
              qd = ___messageIndex.join(" ");
              if (qd.length < 7) {
                return _chatGroupId(
                  "Você deve pegar o link do YouTube gerado pelo ytsearch ou do próprio YouTube mesmo, e usar com esse comando, e ele enviará seu video / música de video",
                );
              }
              _chatGroupId(enviar.espere);
              res = await fetchGroupCha(
                "https://aleatoryapi.herokuapp.com/api/ytsrc?q=" +
                  qd +
                  "&apikey=ale203",
              );
              blaimg = await getMessageBuf(res.resultado[0].image);
              bla =
                "Titulo: " +
                res.resultado[0].title +
                "\nVisualizações: " +
                res.resultado[0].views +
                "\nTempo: " +
                res.resultado[0].duration.timestamp +
                "\nCanal: " +
                res.resultado[0].author.name +
                "\n";
              const SendImageWith = {
                image: blaimg,
                caption: bla,
              };
              const quotedIndices = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                SendImageWith,
                quotedIndices,
              );
              bla = await fetchGroupCha(
                "https://aleatoryapi.herokuapp.com/api/ytmp4-2?q=" +
                  ChatMessageCn +
                  "&apikey=ale203",
              );
              blabla = await getMessageBuf(bla[0].link);
              const __chatMessageId = {
                video: blabla,
                mimetype: "video/mp4",
              };
              const __________________________________________________messageIndex =
                {
                  quoted: messageIndex,
                };
              whatsAppWebCh.sendMessage(
                messageSender,
                __chatMessageId,
                __________________________________________________messageIndex,
              );
            } catch {
              _chatGroupId("ERROR");
            }
            break;
          case "ytmp3":
            try {
              qd = ___messageIndex.join(" ");
              if (qd.length < 7) {
                return _chatGroupId(
                  "Você deve pegar o link do YouTube gerado pelo ytsearch ou do próprio YouTube mesmo, e usar com esse comando, e ele enviará seu áudio / música",
                );
              }
              _chatGroupId(enviar.espere);
              res = await fetchGroupCha(
                "https://aleatoryapi.herokuapp.com/api/ytsrc?q=" +
                  qd +
                  "&apikey=ale203",
              );
              blaimg = await getMessageBuf(res.resultado[0].image);
              bla =
                "Titulo: " +
                res.resultado[0].title +
                "\nVisualizações: " +
                res.resultado[0].views +
                "\nTempo: " +
                res.resultado[0].duration.timestamp +
                "\nCanal: " +
                res.resultado[0].author.name +
                "\n";
              const _____whatsAppGroup = {
                image: blaimg,
                caption: bla,
              };
              const quotedMessage = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                _____whatsAppGroup,
                quotedMessage,
              );
              bla = await fetchGroupCha(
                "https://aleatoryapi.herokuapp.com/api/ytmp3-2?q=" +
                  ChatMessageCn +
                  "&apikey=ale203",
              );
              audbla = await getMessageBuf(bla[0].link);
              const whatsAppImage = {
                audio: audbla,
                mimetype: "audio/mp4",
              };
              const ___________________________________________________messageIndex =
                {
                  quoted: messageIndex,
                };
              whatsAppWebCh.sendMessage(
                messageSender,
                whatsAppImage,
                ___________________________________________________messageIndex,
              );
            } catch {
              _chatGroupId("ERROR!!");
            }
            break;
          case "jooxplay":
            if (___messageIndex.length == 0) {
              return _chatGroupId(
                "Exemplo: " + (prefix + __messageIndex) + " Musica Sad",
              );
            }
            try {
              query = ___messageIndex.join(" ");
              _chatGroupId(enviar.espere);
              get_result = await fetchGroupCha(
                "https://pencarikode.xyz/download/joox?search=" +
                  query +
                  "&apikey=pais",
              );
              get_result = get_result.result;
              ini_mn1k = "Titulo : " + get_result.judul + "\n";
              ini_mn1k += "Duração : " + get_result.duration + "\n";
              thumbnail = await getMessageBuf(get_result.img_url);
              const ___messageInfo = {
                image: thumbnail,
                caption: ini_mn1k,
              };
              const __quoteIndices = {
                quoted: messageIndex,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                ___messageInfo,
                __quoteIndices,
              );
              get_audio = await getMessageBuf(get_result.mp3_url);
              const audioDataFrom = {
                audio: get_audio,
                mimetype: "audio/mp4",
                filename: get_result.judul + ".mp3",
              };
              const ___quoteIndices = {
                quoted: messageIndex,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                audioDataFrom,
                ___quoteIndices,
              );
            } catch {
              _chatGroupId("ERROR!!");
            }
            break;
          case "tiktok2":
            try {
              link = ___messageIndex.join(" ");
              if (!link) {
                return _chatGroupId(
                  "Ops, insira o link de um video do tiktok.",
                );
              }
              _chatGroupId(enviar.espere);
              blap = await fetchGroupCha(
                "http://aleatoryapi.herokuapp.com/api/tiktok?url=" +
                  link +
                  "&apikey=ale203",
              );
              blavideo = await getMessageBuf(blap.resultado.nowm);
              const tiktokVideoMd = {
                video: blavideo,
                mimetype: "video/mp4",
              };
              const quotedConvers = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                tiktokVideoMd,
                quotedConvers,
              );
            } catch {
              _chatGroupId("ERROR!!");
            }
            break;
          case "tiktok":
            qp = ___messageIndex.join(" ");
            if (!qp) {
              return _chatGroupId("Ops, insira o link.");
            }
            const menuItemButt = {
              buttonId: prefix + "tiktokvideo " + qp,
              buttonText: {
                displayText: "🎥 Video",
              },
              type: 1,
            };
            const processArray = {
              buttonId: prefix + "tiktokaudio " + qp,
              buttonText: {
                displayText: "🎵 Audio",
              },
              type: 1,
            };
            buttons = [menuItemButt, processArray];
            const __initializeCha = {
              text: "✔️ Download De Vídeo / Audio [ TIKTOK ]\nEscolha uma opção que deseja.",
              footer: "☂️",
              buttons: buttons,
              headerType: 1,
            };
            buttonMessage = __initializeCha;
            const initialState = {
              quoted: _chatMessages,
            };
            sendMsg = await whatsAppWebCh.sendMessage(
              messageSender,
              buttonMessage,
              initialState,
            );
            break;
          case "tiktokvideo":
            try {
              bla = await fetchGroupCha(
                "https://aleatoryapi.herokuapp.com/api/tiktok-2?url=" +
                  ChatMessageCn +
                  "&apikey=ale203",
              );
              blabla = await getMessageBuf(bla.resultado.server1.video);
              const sendMP4Video = {
                video: blabla,
                mimetype: "video/mp4",
              };
              const __messageSender = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                sendMP4Video,
                __messageSender,
              );
            } catch {
              _chatGroupId("ERROR!!");
            }
            break;
          case "tiktokaudio":
            try {
              bla = await fetchGroupCha(
                "https://aleatoryapi.herokuapp.com/api/tiktok-2?url=" +
                  ChatMessageCn +
                  "&apikey=ale203",
              );
              blabla = await getMessageBuf(bla.resultado.server1.music);
              const tikTokAudioBn = {
                audio: blabla,
                mimetype: "audio/mp4",
              };
              const whatsappTikTk = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                tikTokAudioBn,
                whatsappTikTk,
              );
            } catch {
              _chatGroupId("ERROR");
            }
            break;
          case "covidbr":
            blap = await fetchGroupCha(
              "http://api-exteam.herokuapp.com/api/info/covid/brasil?apikey=" +
                alekey,
            );
            bla = "==================\n\n";
            for (let blapItemData of blap.result.data) {
              bla += "UID : " + blapItemData.uid + "\n";
              bla += "UF : " + blapItemData.uf + "\n";
              bla += "ESTADO : " + blapItemData.state + "\n";
              bla += "CASOS : " + blapItemData.cases + "\n";
              bla += "MORTES : " + blapItemData.deaths + "\n";
              bla += "SUSPEITOS : " + blapItemData.suspects + "\n";
              bla += "RECUSA-SE : " + blapItemData.refuses + "\n";
              bla += "ÚLTIMA ATUALIZAÇÃO : " + blapItemData.datetime + "\n";
              bla += "\n\n==================\n\n";
            }
            _chatGroupId(bla.trim());
            break;
          case "tradutor":
          case "traduzir":
            txt = ___messageIndex.join(" ");
            idi = txt.split("/")[0];
            texto = txt.split("/")[1];
            if (!txt.includes("/")) {
              return _chatGroupId(
                "Cade a / tem que ter pra poder por o idioma, exemplo: " +
                  prefix +
                  "tradutor pt/I Love You ",
              );
            }
            if (!idi) {
              return _chatGroupId(
                "Cade a linguagem do idioma, digite " +
                  prefix +
                  "idioma lá tem todos diminuitivos, exemplo: " +
                  prefix +
                  "tradutor pt/Love you",
              );
            }
            if (!texto) {
              return _chatGroupId(
                "Cade o texto?, você digita a linguagem primeiro, depois o texto que quer traduzir assim: " +
                  prefix +
                  "tradutor pt/i Love you",
              );
            }
            blaq = await fetchGroupCha(
              "http://api-exteam.herokuapp.com/api/traducao?texto=" +
                texto +
                "&lingua=" +
                idi +
                "&apikey=" +
                alekey,
            ).then(async (groupResult) => {
              send = "" + groupResult.resultado;
              _chatGroupId(send);
            });
            break;
          case "playstore":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite um nome de um app que deseja pesquisar.",
              );
            }
            let hexEncodedId = await whatsappRelay.playstore(ChatMessageCn);
            let ___groupChatInfo = "❉─────────────────────❉\n";
            for (let gameInfo of hexEncodedId) {
              ___groupChatInfo +=
                "\n*「 _PLAY STORE_ 」*\n\n- 📄 *Nome* : " +
                gameInfo.name +
                "\n- 🌀 *Link* : " +
                gameInfo.link +
                "\n\n- 🤵🏻 *desenvolvedor* : " +
                gameInfo.developer +
                "\n- 📤 *Desenvolvedor link* : " +
                gameInfo.link_dev +
                "\n❉─────────────────────❉";
            }
            _chatGroupId(___groupChatInfo);
            break;
          case "igstalk":
            if (___messageIndex.length < 1) {
              return _chatGroupId("Cadê o nome?");
            }
            usur = ___messageIndex.join(" ");
            teste = await fetchGroupCha(
              "https://pencarikode.xyz/stalk/instagram?username=" +
                usur +
                "&apikey=pais",
            );
            teste = teste.result.user;
            corno = "Nome : " + teste.username + "\n";
            corno += "PK : " + teste.pk + "\n";
            testebf = await getMessageBuf("" + teste.profile_pic_url);
            const uniqueIds = {
              image: testebf,
              caption: "" + corno,
            };
            const __chatMessages = {
              quoted: messageIndex,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              uniqueIds,
              __chatMessages,
            );
            break;
          case "celular":
            if (!ChatMessageCn) {
              return _chatGroupId("Qual celular você está procurando?");
            }
            teks = ___messageIndex.join(" ");
            anu = await fetchGroupCha(
              "https://api-yogipw.herokuapp.com/api/search/gsmarena?query=" +
                ChatMessageCn,
            );
            const encodedToken =
              "\n📝 Titulo: " +
              anu.judul +
              "\n❗Última atualização: " +
              anu.rilis +
              "\n📱 Tamanho do celular: " +
              anu.ukuran +
              "\n⚡ Tipo: " +
              anu.type +
              "\n🗃️ Armazenamento: " +
              anu.storage +
              "\n📴 Tela: " +
              anu.display +
              "\n📳 Polegada: " +
              anu.inchi +
              "\n🔰 Resolução da câmera: " +
              anu.pixel +
              "\n📲 Resolução do video: " +
              anu.videoPixel +
              "\n💭 Ram do celular: " +
              anu.ram +
              "\n👤 Hardware do celular: " +
              anu.chipset +
              "\n⚠️ Bateria: " +
              anu.batrai +
              "\n🔋 Tipo da bateria: " +
              anu.merek_batre;
            wew = fsModule.readFileSync("./logos/logo2.jpg");
            const _placeholderId = {
              image: wew,
              thumbnail: null,
              caption: "" + encodedToken,
            };
            const ____chatGroupId = {
              quoted: messageIndex,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              _placeholderId,
              ____chatGroupId,
            );
            break;
          case "playdoc":
            try {
              if (ChatMessageCn.length < 1) {
                return _chatGroupId(
                  "*Digite o nome da música que deseja baixar*\n*Exemplo: " +
                    (prefix + __messageIndex) +
                    " hungria nao troco*",
                );
              }
              _chatGroupId(enviar.espere);
              res = await _updateGroupCh("" + ChatMessageCn).catch(
                (displayChatFo) => {
                  _chatGroupId(
                    "_[ ! ] O erro de consulta inserido não existe_",
                  );
                },
              );
              let displayMusicB =
                "\n「  *🎧P L A Y  M U S I C🎧*  」\n\n*Título:* " +
                res.all[0].title +
                "\n*Duração:* " +
                res.all[0].timestamp +
                "\n*Upload:* " +
                res.all[0].ago +
                "\n*Visualizações :* " +
                res.all[0].views +
                "\n*Canal:* " +
                res.all[0].author.name +
                "\n*Link do Canal:* " +
                res.all[0].author.url +
                "\n*Link do Vídeo:* https://youtu.be/" +
                res.all[0].videoId;
              const trackData = {
                image: res.all[0].image,
                caption: displayMusicB,
              };
              const _________________________________________________messageIndex =
                {
                  quoted: messageIndex,
                };
              __placeholder(
                trackData,
                _________________________________________________messageIndex,
              );
              res = await generateFibon(res.all[0].url).catch(
                (__errorMessage) => {
                  _chatGroupId(
                    "_[ ! ] Erro ao entrar no Y2mate Web * Tente repetir*_",
                  );
                },
              );
              const messageQueue = {
                quoted: messageIndex,
              };
              __placeholder(
                {
                  audio: res[0].link,
                  mimetype: "audio/mp4",
                  filename: res[0].output,
                },
                messageQueue,
              );
            } catch {
              _chatGroupId("Error");
            }
            break;
          case "play":
            qp = ___messageIndex.join(" ");
            res = await _updateGroupCh(qp);
            _chatGroupId(enviar.espere);
            blaimg = await getMessageBuf(res.all[0].image);
            bla =
              "☂️ Titulo: " +
              res.all[0].title +
              "\n📉 Visualizações: " +
              res.all[0].views +
              "\n⏰ Tempo: " +
              res.all[0].timestamp +
              "\n🔎 Canal: " +
              res.all[0].author.name +
              "\n ⚙️ Se você não conseguir visualizar os botões, execute o play2 como segunda opção.";
            const RouteGuardian = {
              buttonId: prefix + "audioplay " + qp,
              buttonText: {
                displayText: "🎵 Audio",
              },
              type: 1,
            };
            const ___________placeholder = {
              buttonId: prefix + "videoplay " + qp,
              buttonText: {
                displayText: "🎥 Video",
              },
              type: 1,
            };
            buttons = [RouteGuardian, ___________placeholder];
            const ____________placeholder = {
              url: "" + res.all[0].image,
            };
            const sendMessageTo = {
              image: ____________placeholder,
              caption: bla,
              footerText: "" + NomeDoBot,
              buttons: buttons,
              headerType: 4,
            };
            buttonMessage = sendMessageTo;
            const __groupChatData = {
              quoted: _chatMessages,
            };
            sendMsg = await whatsAppWebCh.sendMessage(
              messageSender,
              buttonMessage,
              __groupChatData,
            );
            break;
          case "videoplay":
            try {
              _chatGroupId(enviar.espere);
              _chatGroupId("Enviando, vai demorar um pouco, ok? 😁");
              bla = await fetchGroupCha(
                "https://aleatoryapi.herokuapp.com/api/playmp4?q=" +
                  ChatMessageCn +
                  "&apikey=ale203",
              );
              audbla = await getMessageBuf(bla.resultado.url);
              const _videoMessage = {
                video: audbla,
                mimetype: "video/mp4",
              };
              const _____quotedMessage = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                _videoMessage,
                _____quotedMessage,
              );
            } catch {
              _chatGroupId(
                "desculpe mas não achei o que você quer / Ou / A api caiu, em breve volta.",
              );
            }
            break;
          case "audioplay":
            try {
              _chatGroupId(enviar.espere);
              bla = await fetchGroupCha(
                "https://aleatoryapi.herokuapp.com/api/playmp4?q=" +
                  ChatMessageCn +
                  "&apikey=ale203",
              );
              audbla = await getMessageBuf(bla.resultado.url);
              const __audioMessage = {
                audio: audbla,
                mimetype: "audio/mp4",
              };
              const _____whatsAppWebCh = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                __audioMessage,
                _____whatsAppWebCh,
              );
            } catch {
              try {
                bli = _updateGroupCh(ChatMessageCn);
                bla = await fetchGroupCha(
                  "https://aleatoryapi.herokuapp.com/api/ytmp3_2?url=" +
                    bli.all[0].url +
                    "&apikey=ale203",
                );
                const ____audioMessage = {
                  audio: bla,
                  mimetype: "audio/mp4",
                };
                whatsAppWebCh.sendMessage(messageSender, ____audioMessage);
              } catch {
                try {
                  bla = await fetchGroupCha(
                    "https://aleatoryapi.herokuapp.com/api/playv1?q=" +
                      ChatMessageCn +
                      "&apikey=ale203",
                  );
                  audbla = await getMessageBuf(bla.resultado);
                  const sendAudioAtt1 = {
                    audio: audbla,
                    mimetype: "audio/mp4",
                  };
                  const __messageQueue = {
                    quoted: messageIndex,
                  };
                  whatsAppWebCh.sendMessage(
                    messageSender,
                    sendAudioAtt1,
                    __messageQueue,
                  );
                } catch {
                  _chatGroupId("ERROR");
                }
              }
            }
            break;
          case "play2":
            try {
              playzin = ___messageIndex.join(" ");
              if (!playzin) {
                return _chatGroupId("Cade o nome da música?");
              }
              _chatGroupId(enviar.espere);
              bla = await fetchGroupCha(
                "https://aleatoryapi.herokuapp.com/api/playmp4?q=" +
                  ChatMessageCn +
                  "&apikey=ale203",
              );
              bla = bla.resultado;
              pla = "Titulo: " + bla.titulo + "\n";
              pla += "Visualizações: " + bla.visu + "\n";
              pla += "Publicado : " + bla.publicado + "\n\n";
              pla += "Enviando o áudio, vai demorar pra caramba, OK?";
              img = await getMessageBuf(bla.thumb);
              const generateMedia = {
                image: img,
                caption: "" + pla,
              };
              const quoteIndices = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                generateMedia,
                quoteIndices,
              );
              audbla = await getMessageBuf(bla.url);
              const songAudioData = {
                audio: audbla,
                mimetype: "audio/mp4",
              };
              const _quoteIndices = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                songAudioData,
                _quoteIndices,
              );
            } catch (___errorHandler) {
              _chatGroupId("desculpe mas não achei o que você quer.");
              console.log(___errorHandler);
            }
            break;
          case "play3":
            try {
              qp = ___messageIndex.join(" ");
              if (!qp) {
                return _chatGroupId("Cade o nome da música?");
              }
              _chatGroupId(enviar.espere);
              res = await _updateGroupCh(qp);
              blaimg = await getMessageBuf(res.all[0].image);
              bla =
                "Titulo: " +
                res.all[0].title +
                "\nVisualizações: " +
                res.all[0].views +
                "\nTempo: " +
                res.all[0].duration.timestamp +
                "\nCanal: " +
                res.all[0].author.name +
                "\n";
              const whatsappChatB = {
                image: blaimg,
                caption: bla,
              };
              const sentMessages = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                whatsappChatB,
                sentMessages,
              );
              bla = await fetchGroupCha(
                "https://aleatoryapi.herokuapp.com/api/ytmp3-2?q=" +
                  res.all[0].url +
                  "&apikey=ale203",
              );
              blabla = await getMessageBuf(bla[0].link);
              const AudioMessage = {
                audio: blabla,
                mimetype: "audio/mp4",
              };
              const messageIndexs = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                AudioMessage,
                messageIndexs,
              );
            } catch {
              _chatGroupId("Error");
            }
            break;
          case "playmp4":
            try {
              qp = ___messageIndex.join(" ");
              if (!qp) {
                return _chatGroupId("Cade o nome da música?/Video?");
              }
              _chatGroupId(enviar.espere);
              res = await _updateGroupCh(qp);
              blaimg = await getMessageBuf(res.all[0].image);
              bla =
                "Titulo: " +
                res.all[0].title +
                "\nVisualizações: " +
                res.all[0].views +
                "\nTempo: " +
                res.all[0].duration.timestamp +
                "\nCanal: " +
                res.all[0].author.name +
                "\n";
              const EfficientData = {
                image: blaimg,
                caption: bla,
              };
              const quoteIndexes = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                EfficientData,
                quoteIndexes,
              );
              bla = await fetchGroupCha(
                "https://aleatoryapi.herokuapp.com/api/playmp4?q=" +
                  ChatMessageCn +
                  "&apikey=ale203",
              );
              audbla = await getMessageBuf(bla.resultado.url);
              const videoContentB = {
                video: audbla,
                mimetype: "video/mp4",
              };
              const _quotedMessage = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                videoContentB,
                _quotedMessage,
              );
            } catch {
              _chatGroupId("ERROR!");
            }
            break;
          case "play2":
            playzin = ___messageIndex.join(" ") || "";
            if (!playzin) {
              return _chatGroupId("Cade o nome da música?");
            }
            _chatGroupId(enviar.espere);
            res = await _updateGroupCh(ChatMessageCn);
            rus = await generateFibon("" + res.all[0].url);
            ras = await y2mateAudioTo("" + res.all[0].url);
            imagenya = await getMessageBuf(res.all[0].image);
            let ___chatButtons =
              "    \nTítulo : " +
              res.all[0].title +
              "\nVisualizações : " +
              res.all[0].views +
              "\nDuração : " +
              res.all[0].timestamp +
              "\nTamanho Audio : " +
              rus[0].size +
              "\nTamanho Video : " +
              ras[0].size;
            const _groupChatMenu = {
              image: imagenya,
            };
            halogaes = await whatsAppWebCh.prepareMessage(
              messageSender,
              _groupChatMenu,
            );
            const buttonArr = {
              buttonId: prefix + "play " + res.all[0].url,
              buttonText: {
                displayText: "ᴀᴜᴅɪᴏ",
              },
              type: 1,
            };
            const parseAndValid = {
              buttonId: prefix + "playmp4 " + res.all[0].url,
              buttonText: {
                displayText: "ᴠɪᴅɪᴏ",
              },
              type: 1,
            };
            tombol = [buttonArr, parseAndValid];
            const usefulData = {
              imageMessage: halogaes.message.imageMessage,
              contentText: ___chatButtons,
              footerText: "© SrJosiOfc",
              buttons: tombol,
              headerType: 4,
            };
            gbuttonan = usefulData;
            const groupChatSel = {
              forwardingScore: 1000000,
              isForwarded: forwarding,
            };
            const chatButton = {
              contextInfo: groupChatSel,
            };
            whatsAppWebCh.sendMessage(
              messageSender,
              gbuttonan,
              MessageClass.buttonsMessage,
              chatButton,
            );
            break;
          case "bemvindo":
          case "welcome":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (!minifiedPlace) {
              return _chatGroupId(enviar.msg.Badmin);
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("1 pra ligar / 0 pra desligar");
            }
            if (Number(___messageIndex[0]) === 1) {
              if (____________________messageIndex) {
                return _chatGroupId("Ja esta ativo");
              }
              newUserWelder.push(messageSender);
              fsModule.writeFileSync(
                "./datab/grupos/welkom.json",
                JSON.stringify(newUserWelder),
              );
              _chatGroupId(
                "🌀 Ativou com sucesso o recurso de bem vindo neste grupo 📝",
              );
            } else if (Number(___messageIndex[0]) === 0) {
              if (!____________________messageIndex) {
                return _chatGroupId("Ja esta Desativado");
              }
              pesquisar = messageSender;
              processo = newUserWelder.indexOf(pesquisar);
              while (processo >= 0) {
                newUserWelder.splice(processo, 1);
                processo = newUserWelder.indexOf(pesquisar);
              }
              fsModule.writeFileSync(
                "./datab/grupos/welkom.json",
                JSON.stringify(newUserWelder),
              );
              _chatGroupId(
                "‼️ Desativou com sucesso o recurso de bemvindo neste grupo✔️",
              );
            } else {
              _chatGroupId("1 para ativar, 0 para desativar");
            }
            break;
          case "antictt":
          case "anticontato":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (!minifiedPlace) {
              return _chatGroupId(enviar.msg.Badmin);
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("1 pra ligar / 0 pra desligar");
            }
            if (Number(___messageIndex[0]) === 1) {
              if (____________messageIndex) {
                return _chatGroupId("Ja esta ativo");
              }
              antiSpamChat.push(messageSender);
              fsModule.writeFileSync(
                "./datab/ants/antictt.json",
                JSON.stringify(antiSpamChat),
              );
              _chatGroupId(
                "🌀 Ativou com sucesso o recurso de anticontato neste grupo 📝",
              );
            } else if (Number(___messageIndex[0]) === 0) {
              if (!____________messageIndex) {
                return _chatGroupId("Ja esta Desativado");
              }
              pesquisar = messageSender;
              processo = antiSpamChat.indexOf(pesquisar);
              while (processo >= 0) {
                antiSpamChat.splice(processo, 1);
                processo = antiSpamChat.indexOf(pesquisar);
              }
              fsModule.writeFileSync(
                "./datab/ants/antictt.json",
                JSON.stringify(antiSpamChat),
              );
              _chatGroupId(
                "‼️ Desativou com sucesso o recurso de anticontato neste grupo✔️",
              );
            } else {
              _chatGroupId("1 para ativar, 0 para desativar");
            }
            break;
          case "antifake":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (!minifiedPlace) {
              return _chatGroupId(enviar.msg.Badmin);
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("1 pra ligar / 0 pra desligar");
            }
            if (Number(___messageIndex[0]) === 1) {
              if (encoderUnique) {
                return _chatGroupId("Ja esta ativo");
              }
              postUniqueIds.push(messageSender);
              fsModule.writeFileSync(
                "./datab/ants/antifake.json",
                JSON.stringify(postUniqueIds),
              );
              _chatGroupId(
                "🌀 Ativou com sucesso o recurso de antifake neste grupo 📝",
              );
            } else if (Number(___messageIndex[0]) === 0) {
              if (!encoderUnique) {
                return _chatGroupId("Ja esta Desativado");
              }
              pesquisar = messageSender;
              processo = postUniqueIds.indexOf(pesquisar);
              while (processo >= 0) {
                postUniqueIds.splice(processo, 1);
                processo = postUniqueIds.indexOf(pesquisar);
              }
              fsModule.writeFileSync(
                "./datab/ants/antifake.json",
                JSON.stringify(postUniqueIds),
              );
              _chatGroupId(
                "‼️ Desativou com sucesso o recurso de antifake neste grupo✔️",
              );
            } else {
              _chatGroupId("1 para ativar, 0 para desativar");
            }
            break;
          case "antiloc":
            if (!userInteract) {
              return _chatGroupId(" SOMENTE EM GRUPOS");
            }
            if (!encryptedText) {
              return _chatGroupId("PRECISA SER ADMIN");
            }
            if (!minifiedPlace) {
              return _chatGroupId(" O BOT PRECISA SER ADMIN");
            }
            try {
              if (___messageIndex.length < 1) {
                return _chatGroupId("1 pra ativar, 0 pra desligar");
              }
              if (Number(___messageIndex[0]) === 1) {
                if (_______________messageIndex) {
                  return _chatGroupId("Já está Ativo.");
                }
                chatAccessLim.push(messageSender);
                fsModule.writeFileSync(
                  "./datab/ants/antiloc.json",
                  JSON.stringify(chatAccessLim),
                );
                _chatGroupId(
                  "Ativou com sucesso o recurso de anti loc neste grupo✔️",
                );
              } else if (Number(___messageIndex[0]) === 0) {
                if (!_______________messageIndex) {
                  return _chatGroupId("Já está Desativado.");
                }
                chatAccessLim.splice(messageSender, 1);
                fsModule.writeFileSync(
                  "./datab/ants/antiloc.json",
                  JSON.stringify(chatAccessLim),
                );
                rpely(
                  "Desativou com sucesso o recurso de anti loc neste grupo✔️",
                );
              } else {
                _chatGroupId("1 para ativar, 0 para desativar");
              }
            } catch {
              _chatGroupId("Deu erro, tente novamente :/");
            }
            break;
          case "antidocumento":
            if (!userInteract) {
              return _chatGroupId(" SOMENTE EM GRUPOS");
            }
            if (!encryptedText) {
              return _chatGroupId("PRECISA SER ADMIN");
            }
            if (!minifiedPlace) {
              return _chatGroupId(" O BOT PRECISA SER ADMIN");
            }
            try {
              if (___messageIndex.length < 1) {
                return _chatGroupId("1 pra ativar, 0 pra desligar");
              }
              if (Number(___messageIndex[0]) === 1) {
                Antidoc.push(messageSender);
                fsModule.writeFileSync(
                  "./datab/ants/antidoc.json",
                  JSON.stringify(Antidoc),
                );
                _chatGroupId(
                  "Ativou com sucesso o recurso de anti documento neste grupo✔️",
                );
              } else if (Number(___messageIndex[0]) === 0) {
                Antidoc.splice(messageSender, 1);
                fsModule.writeFileSync(
                  "./datab/ants/antidoc.json",
                  JSON.stringify(Antidoc),
                );
                _chatGroupId(
                  "Desativou com sucesso o recurso de antidocumento neste grupo✔️",
                );
              } else {
                _chatGroupId("1 para ativar, 0 para desativar");
              }
            } catch {
              _chatGroupId("Deu erro, tente novamente :/");
            }
            break;
          case "antiimg":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (!minifiedPlace) {
              return _chatGroupId(enviar.msg.Badmin);
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("Hmmmm");
            }
            if (Number(___messageIndex[0]) === 1) {
              if (groupId) {
                return _chatGroupId("Já Esta ativo");
              }
              restrictImage.push(messageSender);
              fsModule.writeFileSync(
                "./datab/ants/antiimg.json",
                JSON.stringify(restrictImage),
              );
              _chatGroupId(
                "Ativou com sucesso o recurso de anti imagem neste grupo✔️",
              );
            } else if (Number(___messageIndex[0]) === 0) {
              if (!groupId) {
                return _chatGroupId("Ja esta Desativado.");
              }
              restrictImage.splice(messageSender, 1);
              fsModule.writeFileSync(
                "./datab/ants/antiimg.json",
                JSON.stringify(restrictImage),
              );
              _chatGroupId(
                "Desativou com sucesso o recurso de anti imagem neste grupo✔️",
              );
            } else {
              _chatGroupId("1 para ativar, 0 para desativar");
            }
            break;
          case "antisticker":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (!minifiedPlace) {
              return _chatGroupId(enviar.msg.Badmin);
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("Hmmmm");
            }
            if (Number(___messageIndex[0]) === 1) {
              if (encryptedId) {
                return _chatGroupId("Já Esta ativo");
              }
              filterStickCh.push(messageSender);
              fsModule.writeFileSync(
                "./datab/ants/antisticker.json",
                JSON.stringify(filterStickCh),
              );
              _chatGroupId(
                "Ativou com sucesso o recurso de anti sticker neste grupo✔️",
              );
            } else if (Number(___messageIndex[0]) === 0) {
              if (!encryptedId) {
                return _chatGroupId("Ja esta Desativado.");
              }
              filterStickCh.splice(messageSender, 1);
              fsModule.writeFileSync(
                "./datab/ants/antisticker.json",
                JSON.stringify(filterStickCh),
              );
              _chatGroupId(
                "Desativou com sucesso o recurso de anti sticker neste grupo✔️",
              );
            } else {
              _chatGroupId("1 para ativar, 0 para desativar");
            }
            break;
          case "antinotas":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (!minifiedPlace) {
              return _chatGroupId(enviar.msg.Badmin);
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("Hmmmm");
            }
            if (Number(___messageIndex[0]) === 1) {
              if (_groupChatMsg) {
                return _chatGroupId("Já Esta ativo");
              }
              removeUnwarrB.push(messageSender);
              fsModule.writeFileSync(
                "./datab/ants/antinotas.json",
                JSON.stringify(removeUnwarrB),
              );
              _chatGroupId(
                "Ativou com sucesso o recurso de anti notas neste grupo✔️",
              );
            } else if (Number(___messageIndex[0]) === 0) {
              if (!_groupChatMsg) {
                return _chatGroupId("Ja esta Desativado.");
              }
              removeUnwarrB.splice(messageSender, 1);
              fsModule.writeFileSync(
                "./datab/ants/antinotas.json",
                JSON.stringify(removeUnwarrB),
              );
              _chatGroupId(
                "Desativou com sucesso o recurso de anti notas neste grupo✔️",
              );
            } else {
              _chatGroupId("1 para ativar, 0 para desativar");
            }
            break;
          case "antivideo":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (!minifiedPlace) {
              return _chatGroupId(enviar.msg.Badmin);
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("Hmmmm");
            }
            if (Number(___messageIndex[0]) === 1) {
              if (messageDecor) {
                return _chatGroupId("Ja esta ativo");
              }
              checkMessageH.push(messageSender);
              fsModule.writeFileSync(
                "./datab/ants/antivideo.json",
                JSON.stringify(checkMessageH),
              );
              _chatGroupId(
                "Ativou com sucesso o recurso de anti video neste grupo✔️",
              );
            } else if (Number(___messageIndex[0]) === 0) {
              if (!messageDecor) {
                return _chatGroupId("Ja esta Desativado");
              }
              checkMessageH.splice(messageSender, 1);
              fsModule.writeFileSync(
                "./datab/ants/antivideo.json",
                JSON.stringify(checkMessageH),
              );
              _chatGroupId(
                "Desativou com sucesso o recurso de anti video neste grupo✔️",
              );
            } else {
              _chatGroupId("1 para ativar, 0 para desativar");
            }
            break;
          case "antiaudio":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (!minifiedPlace) {
              return _chatGroupId(enviar.msg.Badmin);
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("Hmmmm");
            }
            if (Number(___messageIndex[0]) === 1) {
              if (_____________messageIndex) {
                return _chatGroupId("Ja esta ativo");
              }
              AudioContentF.push(messageSender);
              fsModule.writeFileSync(
                "./datab/ants/antiaudio.json",
                JSON.stringify(AudioContentF),
              );
              _chatGroupId(
                "Ativou com sucesso o recurso de anti audio neste grupo✔️",
              );
            } else if (Number(___messageIndex[0]) === 0) {
              if (!_____________messageIndex) {
                return _chatGroupId("Ja esta Desativado");
              }
              AudioContentF.splice(messageSender, 1);
              fsModule.writeFileSync(
                "./datab/ants/antiaudio.json",
                JSON.stringify(AudioContentF),
              );
              _chatGroupId(
                "Desativou com sucesso o recurso de anti audio neste grupo✔️",
              );
            } else {
              _chatGroupId("1 para ativar, 0 para desativar");
            }
            break;
          case "limitecaracteres":
          case "limiteflood":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (!minifiedPlace) {
              return _chatGroupId(enviar.msg.Badmin);
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId(
                "Digite " + (prefix + __messageIndex) + " 1 para ativar",
              );
            }
            if (Number(___messageIndex[0]) === 1) {
              if (chatMessageId) {
                return _chatGroupId(
                  "🌀 O recurso limite de caracteres até " +
                    limitefl +
                    " já está ativo no grupo 🌀",
                );
              }
              _rateLimit.push(messageSender);
              fsModule.writeFileSync(
                "./datab/usuarios/antiflood.json",
                JSON.stringify(_rateLimit),
              );
              _chatGroupId(
                "✔️ O recurso limite de caracteres " +
                  limitefl +
                  " foi ativado nesse grupo📝",
              );
            } else if (Number(___messageIndex[0]) === 0) {
              if (!chatMessageId) {
                return _chatGroupId(
                  "✔️ O recurso limite de caracteres não está ativado no grupo 📝",
                );
              }
              let rateLimitKey = false;
              Object.keys(_rateLimit).forEach((isPrevSenderS) => {
                if (_rateLimit[isPrevSenderS] === messageSender) {
                  rateLimitKey = isPrevSenderS;
                }
              });
              if (rateLimitKey !== false) {
                _rateLimit.splice(rateLimitKey, 1);
                fsModule.writeFileSync(
                  "./datab/usuarios/antiflood.json",
                  JSON.stringify(_rateLimit),
                );
              }
              _chatGroupId(
                "O recurso limite de caracteres foi desativado nesse grupo ✔️",
              );
            } else {
              _chatGroupId(
                "Digite " +
                  (prefix + __messageIndex) +
                  " 1 para ativar, 0 para desativar o recurso",
              );
            }
            break;
          case "antilink":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (!minifiedPlace) {
              return _chatGroupId(enviar.msg.Badmin);
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("1 pra ligar / 0 pra desligar");
            }
            if (Number(___messageIndex[0]) === 1) {
              if (_groupChatPart) {
                return _chatGroupId("Ja esta ativo");
              }
              sanitizeLinks.push(messageSender);
              fsModule.writeFileSync(
                "./datab/ants/antilink.json",
                JSON.stringify(sanitizeLinks),
              );
              _chatGroupId(
                "🌀 Ativou com sucesso o recurso de antilink neste grupo 📝",
              );
            } else if (Number(___messageIndex[0]) === 0) {
              if (!_groupChatPart) {
                return _chatGroupId("Ja esta Desativado");
              }
              pesquisar = messageSender;
              processo = sanitizeLinks.indexOf(pesquisar);
              while (processo >= 0) {
                sanitizeLinks.splice(processo, 1);
                processo = sanitizeLinks.indexOf(pesquisar);
              }
              fsModule.writeFileSync(
                "./datab/ants/antilink.json",
                JSON.stringify(sanitizeLinks),
              );
              _chatGroupId(
                "‼️ Desativou com sucesso o recurso de antilink neste grupo✔️",
              );
            } else {
              _chatGroupId("1 para ativar, 0 para desativar");
            }
            break;
          case "antipalavrão":
          case "antipalavrao":
            if (!userInteract) {
              return _chatGroupId("[❗] SOMENTE EM GRUPOS");
            }
            if (!encryptedText) {
              return _chatGroupId("[❗] O PRECISA SER ADMIN");
            }
            if (!minifiedPlace) {
              return _chatGroupId("[❗] O BOT PRECISA SER ADMIN");
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId(
                "[❗] 1 / 0, Exemplo " + (prefix + __messageIndex) + " 1",
              );
            }
            if (Number(___messageIndex[0]) === 1) {
              if (_________________messageIndex) {
                return _chatGroupId("*Já esta ativado...*");
              }
              validateInput.push(messageSender);
              fsModule.writeFileSync(
                "./datab/grupos/palavrão.json",
                JSON.stringify(validateInput),
              );
              _chatGroupId("[❗] anti palavrão ativado");
            } else if (Number(___messageIndex[0]) === 0) {
              if (!_________________messageIndex) {
                return _chatGroupId("*Já esta Desativado...*");
              }
              validateInput.splice(messageSender, 1);
              fsModule.writeFileSync(
                "./datab/grupos/palavrão.json",
                JSON.stringify(validateInput),
              );
              _chatGroupId("[❗] anti palavrão desativado...");
            } else {
              _chatGroupId(
                "[❗] 1 / 0, Exemplo " + (prefix + __messageIndex) + " 0",
              );
            }
            await enforceRateLb(chatMessages);
            break;
          case "antilinkhard":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (!minifiedPlace) {
              return _chatGroupId(enviar.msg.Badmin);
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("1 pra ligar / 0 pra desligar");
            }
            if (Number(___messageIndex[0]) === 1) {
              if (ChatConvoID) {
                return _chatGroupId("Ja esta ativo");
              }
              uniqueGroupSh.push(messageSender);
              fsModule.writeFileSync(
                "./datab/ants/antilinkhard.json",
                JSON.stringify(uniqueGroupSh),
              );
              _chatGroupId(
                "🌀 Ativou com sucesso o recurso de antilink hardcore neste grupo 📝",
              );
            } else if (Number(___messageIndex[0]) === 0) {
              if (!ChatConvoID) {
                return _chatGroupId("Ja esta Desativado");
              }
              pesquisar = messageSender;
              processo = uniqueGroupSh.indexOf(pesquisar);
              while (processo >= 0) {
                uniqueGroupSh.splice(processo, 1);
                processo = uniqueGroupSh.indexOf(pesquisar);
              }
              fsModule.writeFileSync(
                "./datab/ants/antilinkhard.json",
                JSON.stringify(uniqueGroupSh),
              );
              _chatGroupId(
                "‼️ Desativou com sucesso o recurso de antilink harcore neste grupo✔️",
              );
            } else {
              _chatGroupId("1 para ativar, 0 para desativar");
            }
            break;
          case "bemvindo2":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId(
                "Digite da forma correta:\nComando: " +
                  (prefix + __messageIndex) +
                  " 1 para ativar ",
              );
            }
            _chatGroupId(
              "Devo Lembrar que você deve determinar a legenda desse grupo, após ativar essa função, a legenda funciona por grupo, se deseja saber mais informações sobre, digite " +
                prefix +
                "infobemvindo",
            );
            if (Number(___messageIndex[0]) === 1) {
              if (index) {
                return _chatGroupId("❎O recurso já está ativado no grupo❎");
              }
              joinAndWelcom.push(messageSender);
              fsModule.writeFileSync(
                "./datab/usuarios/vacilo.json",
                JSON.stringify(joinAndWelcom),
              );
              _chatGroupId("✅O recurso foi ativado✅");
            } else if (Number(___messageIndex[0]) === 0) {
              if (!index) {
                return _chatGroupId("❎O recurso não está ativado no grupo❎");
              }
              let removedChatId = false;
              Object.keys(joinAndWelcom).forEach((senderChatId) => {
                if (joinAndWelcom[senderChatId] === messageSender) {
                  removedChatId = senderChatId;
                }
              });
              if (removedChatId !== false) {
                joinAndWelcom.splice(removedChatId, 1);
                fsModule.writeFileSync(
                  "./datab/usuarios/vacilo.json",
                  JSON.stringify(joinAndWelcom),
                );
              }
              _chatGroupId("❌O recurso foi desativado❌");
            } else {
              _chatGroupId(
                "Digite da forma correta:\nComando: " +
                  (prefix + __messageIndex) +
                  " 1, para ativar e 0 para desativar",
              );
            }
            break;
          case "emoji":
          case "semoji":
            if (!ChatMessageCn) {
              return _chatGroupId("Exemplo: " + prefix + "emoji ☹️/whatsapp");
            }
            emot = ChatMessageCn.split("/")[0];
            jemot = ChatMessageCn.split("/")[1];
            if (jemot == "apple") {
              idemot = 0;
            } else if (jemot == "google") {
              idemot = 1;
            } else if (jemot == "samsung") {
              idemot = 2;
            } else if (jemot == "microsoft") {
              idemot = 3;
            } else if (jemot == "whatsapp") {
              idemot = 4;
            } else if (jemot == "twitter") {
              idemot = 5;
            } else if (jemot == "facebook") {
              idemot = 6;
            } else if (jemot == "joypixels") {
              idemot = 7;
            } else if (jemot == "openmoji") {
              idemot = 8;
            } else if (jemot == "emojidex") {
              idemot = 9;
            } else if (jemot == "lg") {
              idemot = 10;
            } else if (jemot == "htc") {
              idemot = 11;
            } else if (!jemot) {
              idemot = 4;
            } else {
              return _chatGroupId("Exemplo: " + prefix + "emoji ☹️/whatsapp");
            }
            _chatGroupId(enviar.espere);
            if (idemot == undefined) {
              return;
            }
            emojiEmoji.get(emot).then((imageLoggingF) => {
              console.log(imageLoggingF.images[idemot]);
              ________________________________messageIndex(
                messageSender,
                imageLoggingF.images[idemot].url,
                messageIndex,
              );
            });
            break;
          case "sc":
          case "c":
          case "csticker":
          case "cstiker":
          case "stcirculo":
          case "circlesticker":
            if ((_index && !messageIndex.message.videoMessage) || userSession) {
              if (userSession) {
                post = JSON.parse(
                  JSON.stringify(messageIndex).replace("quotedM", "m"),
                ).message.extendedTextMessage.contextInfo.message.imageMessage;
              } else {
                post = messageIndex;
              }
              imagem = await downloadWhats(post, "image");
              base64 = Buffer.from([]);
              for await (const __imageToBase64 of imagem) {
                base64 = Buffer.concat([base64, __imageToBase64]);
              }
              _chatGroupId(enviar.espere);
              link = await sendFileToCha(base64);
              ranp = randomItem(".gif");
              rano = randomItem(".webp");
              ini_buffer =
                "https://api-exteam.herokuapp.com/api/circle?img=" + link;
              groupChatPart(
                "wget " +
                  ini_buffer +
                  " -O " +
                  ranp +
                  " && ffmpeg -i " +
                  ranp +
                  " -vcodec libwebp -filter:v fps=fps=15 -lossless 1 -loop 0 -preset default -an -vsync 0 -s 320:320 " +
                  rano,
                (chatGroupExsE) => {
                  fsModule.unlinkSync(ranp);
                  if (chatGroupExsE) {
                    return _chatGroupId("DEU ERROR 😞");
                  }
                  buff = fsModule.readFileSync(rano);
                  const stickerInfo = {
                    sticker: buff,
                  };
                  const _______________________________________________________________messageIndex =
                    {
                      quoted: messageIndex,
                    };
                  whatsAppWebCh.sendMessage(
                    messageSender,
                    stickerInfo,
                    _______________________________________________________________messageIndex,
                  );
                  fsModule.unlinkSync(rano);
                },
              );
            } else {
              _chatGroupId(
                "Você precisa marcar ou enviar uma imagem para isso",
              );
            }
            break;
          case "fstiker":
          case "fsticker":
          case "f":
            await enforceRateLb(chatMessages);
            if (
              ((_index && !messageIndex.message.videoMessage) || userSession) &&
              ___messageIndex.length == 0
            ) {
              const firstReceived = userSession
                ? messageIndex.message.extendedTextMessage.contextInfo
                    .quotedMessage.imageMessage
                : messageIndex.message.imageMessage;
              rane = randomItem(
                "." + (await getMessageExt(firstReceived.mimetype)),
              );
              buffimg = await _________________________messageIndex(
                firstReceived,
                "image",
              );
              fsModule.writeFileSync(rane, buffimg);
              const initialUserSn = rane;
              ran = randomItem(".webp");
              await ffm("./" + initialUserSn)
                .input(initialUserSn)
                .on("start", function (tooOffensive) {
                  console.log("Started : " + tooOffensive);
                })
                .on("error", function (rateLimitRev) {
                  console.log("Error : " + rateLimitRev);
                  fsModule.unlinkSync(initialUserSn);
                  _chatGroupId(enviar.stikga);
                })
                .on("end", function () {
                  console.log("Finish");
                  buffer = fsModule.readFileSync(ran);
                  const formattedStri = {
                    sticker: buffer,
                  };
                  const _____________________________________________________________________messageIndex =
                    {
                      quoted: messageIndex,
                    };
                  whatsAppWebCh.sendMessage(
                    messageSender,
                    formattedStri,
                    _____________________________________________________________________messageIndex,
                  );
                  fsModule.unlinkSync(initialUserSn);
                  fsModule.unlinkSync(ran);
                })
                .addOutputOptions([
                  "-vcodec",
                  "libwebp",
                  "-vf",
                  "scale='min(320,iw)':min'(320,ih)':force_original_aspect_ratio=decrease,fps=15, pad=320:320:-1:-1:color=white@0.0, split [a][b]; [a] palettegen=reserve_transparent=on:transparency_color=ffffff [p]; [b][p] paletteuse",
                ])
                .toFormat("webp")
                .save(ran);
            } else if (
              ((_index && messageIndex.message.videoMessage.seconds < 10) ||
                (receivedType &&
                  messageIndex.message.extendedTextMessage.contextInfo
                    .quotedMessage.videoMessage.seconds < 10)) &&
              ___messageIndex.length == 0
            ) {
              const __messageInfo = receivedType
                ? messageIndex.message.extendedTextMessage.contextInfo
                    .quotedMessage.videoMessage
                : messageIndex.message.videoMessage;
              rane = randomItem(
                "." + (await getMessageExt(__messageInfo.mimetype)),
              );
              buffimg = await _________________________messageIndex(
                __messageInfo,
                "video",
              );
              fsModule.writeFileSync(rane, buffimg);
              const randomImage = rane;
              ran = randomItem(".webp");
              _chatGroupId(enviar.espere);
              await ffm("./" + randomImage)
                .inputFormat(randomImage.split(".")[1])
                .on("start", function (groupChatId) {
                  console.log("Started : " + groupChatId);
                })
                .on("error", function (initializeAnd) {
                  console.log("Error : " + initializeAnd);
                  fsModule.unlinkSync(randomImage);
                  if (randomImage.endsWith(".mp4")) {
                    tipe = "video";
                  } else {
                    tipe = "gif";
                  }
                  _chatGroupId(enviar.stikga);
                })
                .on("end", function () {
                  console.log("Finish");
                  buffer = fsModule.readFileSync(ran);
                  const _whatsappStick = {
                    sticker: buffer,
                  };
                  const replyStickerT = {
                    quoted: messageIndex,
                  };
                  whatsAppWebCh.sendMessage(
                    messageSender,
                    _whatsappStick,
                    replyStickerT,
                  );
                  fsModule.unlinkSync(randomImage);
                  fsModule.unlinkSync(ran);
                })
                .addOutputOptions([
                  "-vcodec",
                  "libwebp",
                  "-vf",
                  "scale='min(320,iw)':min'(320,ih)':force_original_aspect_ratio=decrease,fps=15, pad=320:320:-1:-1:color=white@0.0, split [a][b]; [a] palettegen=reserve_transparent=on:transparency_color=ffffff [p]; [b][p] paletteuse",
                ])
                .toFormat("webp")
                .save(ran);
            } else {
              _chatGroupId(
                "Enviar imagem / vídeo / gif com legenda \n" +
                  prefix +
                  "sticker (duração do adesivo de vídeo de 1 a 9 segundos)",
              );
            }
            break;
          case "st2":
          case "sticker2":
          case "s2":
            var getParsedData = "Aleatory-Ofc";
            var ____________________________________________messageIndex =
              "" + saveChatGroup.numerodono;
            if ((_index && !messageIndex.message.videoMessage) || userSession) {
              const chatMessageOr = userSession
                ? JSON.parse(
                    JSON.stringify(messageIndex).replace("quotedM", "m"),
                  ).message.extendedTextMessage.contextInfo
                : messageIndex;
              media =
                await whatsAppWebCh.downloadAndSaveMediaMessage(chatMessageOr);
              await generateExif(
                getParsedData,
                ____________________________________________messageIndex,
              );
              out = randomItem(".webp");
              ffm(media)
                .on("error", (errorMessage) => {
                  console.log(errorMessage);
                  const errorMessageH = {
                    quoted: messageIndex,
                  };
                  whatsAppWebCh.sendMessage(
                    messageSender,
                    "Há um erro",
                    "conversação",
                    errorMessageH,
                  );
                  fsModule.unlinkSync(media);
                })
                .on("end", () => {
                  _out = randomItem(".webp");
                  __groupChat("webpmux", [
                    "-set",
                    "exif",
                    "./armor/sticker/data.exif",
                    out,
                    "-o",
                    _out,
                  ]).on("exit", () => {
                    const _______________________________________________________________________________________messageIndex =
                      {
                        quoted: messageIndex,
                      };
                    whatsAppWebCh.sendMessage(
                      messageSender,
                      fsModule.readFileSync(_out),
                      "stickerMessage",
                      _______________________________________________________________________________________messageIndex,
                    );
                    fsModule.unlinkSync(out);
                    fsModule.unlinkSync(_out);
                    fsModule.unlinkSync(media);
                  });
                })
                .addOutputOptions([
                  "-vcodec",
                  "libwebp",
                  "-vf",
                  "scale='min(160,iw)':min'(160,ih)':force_original_aspect_ratio=decrease,fps=15, pad=160:160:-1:-1:color=white@0.0, split [a][b]; [a] palettegen=reserve_transparent=on:transparency_color=ffffff [p]; [b][p] paletteuse",
                ])
                .toFormat("webp")
                .save(out);
            } else if (
              ((_index && messageIndex.message.videoMessage.seconds < 11) ||
                (receivedType &&
                  messageIndex.message.extendedTextMessage.contextInfo
                    .quotedMessage.videoMessage.seconds < 11)) &&
              ___messageIndex.length == 0
            ) {
              const getExtendedWh = receivedType
                ? JSON.parse(
                    JSON.stringify(messageIndex).replace("quotedM", "m"),
                  ).message.extendedTextMessage.contextInfo
                : messageIndex;
              const whatsAppMedia =
                await whatsAppWebCh.downloadAndSaveMediaMessage(getExtendedWh);
              var getParsedData = "Aleatory-Ofc";
              var ____________________________________________messageIndex =
                "" + saveChatGroup.numerodono;
              await generateExif(
                getParsedData,
                ____________________________________________messageIndex,
              );
              out = randomItem(".webp");
              ffm(whatsAppMedia)
                .on("error", (operationId) => {
                  console.log(operationId);
                  const whatsAppSend = {
                    quoted: messageIndex,
                  };
                  whatsAppWebCh.sendMessage(
                    messageSender,
                    "Há um erro",
                    "conversação",
                    whatsAppSend,
                  );
                  fsModule.unlinkSync(whatsAppMedia);
                })
                .on("end", () => {
                  _out = randomItem(".webp");
                  __groupChat("webpmux", [
                    "-set",
                    "exif",
                    "./armor/sticker/data.exif",
                    out,
                    "-o",
                    _out,
                  ]).on("exit", () => {
                    const ______________________________________________________________________________________messageIndex =
                      {
                        quoted: messageIndex,
                      };
                    whatsAppWebCh.sendMessage(
                      messageSender,
                      fsModule.readFileSync(_out),
                      "stickerMessage",
                      ______________________________________________________________________________________messageIndex,
                    );
                    fsModule.unlinkSync(out);
                    fsModule.unlinkSync(_out);
                    fsModule.unlinkSync(whatsAppMedia);
                  });
                })
                .addOutputOptions([
                  "-vcodec",
                  "libwebp",
                  "-vf",
                  "scale='min(160,iw)':min'(160,ih)':force_original_aspect_ratio=decrease,fps=15, pad=160:160:-1:-1:color=white@0.0, split [a][b]; [a] palettegen=reserve_transparent=on:transparency_color=ffffff [p]; [b][p] paletteuse",
                ])
                .toFormat("webp")
                .save(out);
            } else {
              _chatGroupId(
                "Enviar imagem / vídeo / gif com legenda \n" +
                  prefix +
                  "sticker (duração do adesivo de vídeo de 1 a 10 segundos)",
              );
            }
            await enforceRateLb(chatMessages);
            break;
          case "st":
          case "st":
          case "sticker":
          case "s":
            try {
              if (
                ((_index && !messageIndex.message.videoMessage) ||
                  userSession) &&
                ___messageIndex.length == 0
              ) {
                const getRandomQuot = userSession
                  ? messageIndex.message.extendedTextMessage.contextInfo
                      .quotedMessage.imageMessage
                  : messageIndex.message.imageMessage;
                rane = randomItem(
                  "." + (await getMessageExt(getRandomQuot.mimetype)),
                );
                buffimg = await _________________________messageIndex(
                  getRandomQuot,
                  "image",
                );
                fsModule.writeFileSync(rane, buffimg);
                const randomWebPFil = rane;
                rano = randomItem(".webp");
                _chatGroupId(enviar.espere);
                await ffm("./" + randomWebPFil)
                  .input(randomWebPFil)
                  .on("start", function (contextPath) {
                    console.log("Started : " + contextPath);
                  })
                  .on("error", function (messageStick) {
                    console.log("Error : " + messageStick);
                    groupChatPart(
                      "webpmux -set exif " +
                        attachMetaToB("bot", "ale") +
                        " " +
                        rano +
                        " -o " +
                        rano,
                      async (deleteStickyP) => {
                        fsModule.unlinkSync(randomWebPFil);
                        _chatGroupId(enviar.stick);
                      },
                    );
                  });
                groupChatPart(
                  "ffmpeg -i " +
                    randomWebPFil +
                    " -vcodec libwebp -filter:v fps=fps=15 -lossless 1 -loop 0 -preset default -an -vsync 0 -s 800:800 " +
                    rano,
                  (fileManipAndC) => {
                    fsModule.unlinkSync(randomWebPFil);
                    buffer = fsModule.readFileSync(rano);
                    const ______whatsAppWebCh = {
                      sticker: buffer,
                    };
                    const ____originalIndex = {
                      quoted: messageIndex,
                    };
                    whatsAppWebCh.sendMessage(
                      messageSender,
                      ______whatsAppWebCh,
                      ____originalIndex,
                    );
                    fsModule.unlinkSync(rano);
                  },
                );
              } else if (
                ((_index && messageIndex.message.videoMessage.seconds < 11) ||
                  (receivedType &&
                    messageIndex.message.extendedTextMessage.contextInfo
                      .quotedMessage.videoMessage.seconds < 11)) &&
                ___messageIndex.length == 0
              ) {
                const message = receivedType
                  ? messageIndex.message.extendedTextMessage.contextInfo
                      .quotedMessage.videoMessage
                  : messageIndex.message.videoMessage;
                rane = randomItem(
                  "." + (await getMessageExt(message.mimetype)),
                );
                buffimg = await _________________________messageIndex(
                  message,
                  "video",
                );
                fsModule.writeFileSync(rane, buffimg);
                const stickerPath = rane;
                rano = randomItem(".webp");
                await ffm("./" + stickerPath)
                  .inputFormat(stickerPath.split(".")[1])
                  .on("start", function (messageTypeTo) {
                    console.log("Started : " + messageTypeTo);
                  })
                  .on("error", function (tempVideoFile) {
                    console.log("Error : " + tempVideoFile);
                    groupChatPart(
                      "webpmux -set exif " +
                        attachMetaToB("bot", "ale") +
                        " " +
                        rano +
                        " -o " +
                        rano,
                      async (convertToStDl) => {
                        fsModule.unlinkSync(stickerPath);
                        if (stickerPath.endsWith(".mp4")) {
                          tipe = "video";
                        } else {
                          tipe = "gif";
                        }
                        _chatGroupId(
                          "Falha na conversão de " + tipe + " para sticker",
                        );
                      },
                    );
                  });
                groupChatPart(
                  "ffmpeg -i " +
                    stickerPath +
                    " -vcodec libwebp -filter:v fps=fps=15 -lossless 1 -loop 0 -preset default -an -vsync 0 -s 200:200 " +
                    rano,
                  (deleteAndPost) => {
                    fsModule.unlinkSync(stickerPath);
                    buffer = fsModule.readFileSync(rano);
                    const _stickerData = {
                      sticker: buffer,
                    };
                    const ______________________________________________________________________messageIndex =
                      {
                        quoted: messageIndex,
                      };
                    whatsAppWebCh.sendMessage(
                      messageSender,
                      _stickerData,
                      ______________________________________________________________________messageIndex,
                    );
                    fsModule.unlinkSync(rano);
                  },
                );
              } else {
                _chatGroupId(
                  "Você precisa enviar ou marcar uma imagem ou vídeo com no máximo 10 segundos",
                );
              }
            } catch {
              _chatGroupId("Ocorreu algum Error, desculpe 😔");
            }
            break;
          case "toimg":
            try {
              if (!___messageType) {
                return _chatGroupId("❌ adesivo de resposta um ❌");
              }
              _chatGroupId(enviar.espere);
              buff = await _________________________messageIndex(
                messageIndex.message.extendedTextMessage.contextInfo
                  .quotedMessage.stickerMessage,
                "sticker",
              );
              const chatSticker = {
                image: buff,
              };
              const messageData = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                chatSticker,
                messageData,
              );
            } catch (catchErrorAnd) {
              console.log(catchErrorAnd);
              _chatGroupId("ERROR!!");
            }
            break;
          case "plaq":
            if (!_messageCount) {
              return _chatGroupId(
                "É necessário que o comando seja ativado por um adm\nExemplo: " +
                  prefix +
                  "nsfw 1",
              );
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId(prefix + "plaq e digite o seu nome");
            }
            teks = determineAndP.slice(6);
            if (teks.length > 15) {
              return _chatGroupId("O texto é longo, até 15 caracteres");
            }
            _chatGroupId(enviar.espere);
            buffer = await getMessageBuf(
              "https://raptibef.sirv.com/images%20(3).jpeg?text.0.text=" +
                teks +
                "&text.0.position.gravity=center&text.0.position.x=19%25&text.0.size=45&text.0.color=000000&text.0.opacity=55&text.0.font.family=Crimson%20Text&text.0.font.weight=300&text.0.font.style=italic&text.0.outline.opacity=21",
            );
            if (verificado === true) {
              const ____groupChatMsg = {
                image: buffer,
                sendEphemeral: true,
                thumbnail: null,
                caption: " *Plaquinha feita ✓* ",
              };
              const _____________quotedMessage = {
                quoted: _chatMessages,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                ____groupChatMsg,
                _____________quotedMessage,
              );
            } else {
              const sendPrivateAo = {
                image: buffer,
                sendEphemeral: true,
                thumbnail: null,
                caption: " *Plaquinha feita ✓* ",
              };
              const ___________________________________________________________________________________messageIndex =
                {
                  quoted: messageIndex,
                };
              whatsAppWebCh.sendMessage(
                messageSender,
                sendPrivateAo,
                ___________________________________________________________________________________messageIndex,
              );
            }
            break;
          case "plaq2":
            if (!_messageCount) {
              return _chatGroupId(
                "É necessário que o comando seja ativado por um adm\nExemplo: " +
                  prefix +
                  "nsfw 1",
              );
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId(prefix + "plaq2 e digite o seu nome");
            }
            teks = determineAndP.slice(7);
            if (teks.length > 15) {
              return _chatGroupId("O texto é longo, até 15 caracteres");
            }
            _chatGroupId(enviar.espere);
            buffer = await getMessageBuf(
              "https://raptibef.sirv.com/images%20(1).jpeg?profile=Zanga%202.0&text.0.text=" +
                teks,
            );
            if (verificado === true) {
              const sendEphemeral = {
                image: buffer,
                sendEphemeral: true,
                thumbnail: null,
                caption: " *Plaquinha feita ✓* ",
              };
              const ephemeralChat = {
                quoted: _chatMessages,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                sendEphemeral,
                ephemeralChat,
              );
            } else {
              const _message = {
                image: buffer,
                sendEphemeral: true,
                thumbnail: null,
                caption: " *Plaquinha feita ✓* ",
              };
              const __sendWhatsAppV = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                _message,
                __sendWhatsAppV,
              );
            }
            break;
          case "plaq3":
            if (!_messageCount) {
              return _chatGroupId(
                "É necessário que o comando seja ativado por um adm\nExemplo: " +
                  prefix +
                  "nsfw 1",
              );
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId(prefix + "plaq3 e digite o seu nome");
            }
            teks = determineAndP.slice(7);
            if (teks.length > 15) {
              return _chatGroupId("O texto é longo, até 15 caracteres");
            }
            _chatGroupId(enviar.espere);
            buffer = await getMessageBuf(
              "https://raptibef.sirv.com/images.jpeg?profile=Zanga%203.0&text.0.text=" +
                teks +
                "&text.0.outline.blur=63",
            );
            if (verificado === true) {
              const ephMsgHelper = {
                image: buffer,
                sendEphemeral: true,
                thumbnail: null,
                caption: " *Plaquinha feita ✓* ",
              };
              const quoteMessages = {
                quoted: _chatMessages,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                ephMsgHelper,
                quoteMessages,
              );
            } else {
              const createEphemEr = {
                image: buffer,
                sendEphemeral: true,
                thumbnail: null,
                caption: " *Plaquinha feita ✓* ",
              };
              const _messageTag = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                createEphemEr,
                _messageTag,
              );
            }
            break;
          case "plaq4":
            if (!_messageCount) {
              return _chatGroupId(
                "É necessário que o comando seja ativado por um adm\nExemplo: " +
                  prefix +
                  "nsfw 1",
              );
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId(prefix + "plaq7 e digite o seu nome");
            }
            teks = determineAndP.slice(7);
            if (teks.length > 10) {
              return _chatGroupId("O texto é longo, até 10 caracteres");
            }
            _chatGroupId(enviar.espere);
            buffer = await getMessageBuf(
              "https://umethroo.sirv.com/Torcedora-da-sele%C3%A7%C3%A3o-brasileira-nua-mostrando-a-bunda-236x300.jpg?text.0.text=" +
                teks +
                "&text.0.position.x=-64%25&text.0.position.y=-39%25&text.0.size=25&text.0.color=1b1a1a&text.0.font.family=Architects%20Daughter",
            );
            plaq = " *Plaquinha feita ✓* ";
            if (verificado === true) {
              const _________whatsAppChatB = {
                image: buffer,
                sendEphemeral: true,
                thumbnail: null,
                caption: " *Plaquinha feita ✓* ",
              };
              const recentMsgQuot = {
                quoted: _chatMessages,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                _________whatsAppChatB,
                recentMsgQuot,
              );
            } else {
              const _imageMessage = {
                image: buffer,
                sendEphemeral: true,
                thumbnail: null,
                caption: " *Plaquinha feita ✓* ",
              };
              const ____quoteIndex = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                _imageMessage,
                ____quoteIndex,
              );
            }
            break;
          case "plaq5":
            if (!_messageCount) {
              return _chatGroupId(
                "É necessário que o comando seja ativado por um adm\nExemplo: " +
                  prefix +
                  "nsfw 1",
              );
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId(prefix + "plaq10 e digite o seu nome");
            }
            teks = determineAndP.slice(7);
            if (teks.length > 15) {
              return _chatGroupId("O texto é longo, até 15 caracteres");
            }
            _chatGroupId(enviar.espere);
            buffer = await getMessageBuf(
              "https://umethroo.sirv.com/peito1.jpg?text.0.text=" +
                teks +
                "&text.0.position.x=-4%25&text.0.position.y=-6%25&text.0.size=14&text.0.color=000000&text.0.font.family=Shadows%20Into%20Light&text.0.font.weight=700",
            );
            if (verificado === true) {
              const _sendImageWith = {
                image: buffer,
                sendEphemeral: true,
                thumbnail: null,
                caption: " *Plaquinha feita ✓* ",
              };
              const ChatMessageQu = {
                quoted: _chatMessages,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                _sendImageWith,
                ChatMessageQu,
              );
            } else {
              const WhatsAppEphem = {
                image: buffer,
                sendEphemeral: true,
                thumbnail: null,
                caption: " *Plaquinha feita ✓* ",
              };
              const _____originalIndex = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                WhatsAppEphem,
                _____originalIndex,
              );
            }
            break;
          case "plaq4off":
            if (!_messageCount) {
              return _chatGroupId(
                "É necessário que o comando seja ativado por um adm\nExemplo: " +
                  prefix +
                  "nsfw 1",
              );
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId(prefix + "plaq4 e digite o seu nome");
            }
            teks = determineAndP.slice(7);
            if (teks.length > 15) {
              return _chatGroupId("O texto é longo, até 15 caracteres");
            }
            _chatGroupId(enviar.espere);
            buffer = await getMessageBuf(
              "https://raptibef.sirv.com/images%20(2).jpeg?profile=Zanga%204.0&text.0.text=" +
                teks,
            );
            if (verificado === true) {
              const sendPhotoWith = {
                image: buffer,
                sendEphemeral: true,
                thumbnail: null,
                caption: " *Plaquinha feita ✓* ",
              };
              const attachmentMsG = {
                quoted: _chatMessages,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                sendPhotoWith,
                attachmentMsG,
              );
            } else {
              const privateImageB = {
                image: buffer,
                sendEphemeral: true,
                thumbnail: null,
                caption: " *Plaquinha feita ✓* ",
              };
              const ____________________________________________________________________________________messageIndex =
                {
                  quoted: messageIndex,
                };
              whatsAppWebCh.sendMessage(
                messageSender,
                privateImageB,
                ____________________________________________________________________________________messageIndex,
              );
            }
            break;
          case "placaloli":
            if (!ChatMessageCn) {
              return _chatGroupId(enviar.wrongFormat);
            }
            _chatGroupId("Aguarde..");
            lod = await fetchGroupCha(
              "https://nekobot.xyz/api/imagegen?type=kannagen&text=" +
                ChatMessageCn,
            );
            ________________________________messageIndex(
              messageSender,
              lod.message,
              enviar.success,
            );
            await enforceRateLb(chatMessages);
            break;
          case "3dstone":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/3d-stone-cracked-cool-text-effect-1029.html",
                "" + ChatMessageCn,
              )
              .then(async (sendQuotedMsg) => {
                try {
                  let _______whatsAppChatB = await getMessageBuf(sendQuotedMsg);
                  const ________whatsAppChatB = {
                    image: _______whatsAppChatB,
                  };
                  const quotationIndx = {
                    quoted: messageIndex,
                  };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    ________whatsAppChatB,
                    quotationIndx,
                  );
                  console.log(sendQuotedMsg);
                } catch (__handleError) {
                  console.log(__handleError);
                }
              });
            break;
          case "fiction":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/create-science-fiction-text-effect-online-free-1038.html",
                "" + ChatMessageCn,
              )
              .then(async (whatsappChat) => {
                try {
                  let whatsAppRawBt = await getMessageBuf(whatsappChat);
                  const whatsappPic = {
                    image: whatsAppRawBt,
                  };
                  const messageIndexD = {
                    quoted: messageIndex,
                  };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    whatsappPic,
                    messageIndexD,
                  );
                  console.log(whatsappChat);
                } catch (catchError) {
                  console.log(catchError);
                }
              });
            break;
          case "wall":
          case "break":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/break-wall-text-effect-871.html",
                "" + ChatMessageCn,
              )
              .then(async (getMessage) => {
                try {
                  let bufferedChat = await getMessageBuf(getMessage);
                  const chatImage = {
                    image: bufferedChat,
                  };
                  const ________________________________________________________________________messageIndex =
                    {
                      quoted: messageIndex,
                    };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    chatImage,
                    ________________________________________________________________________messageIndex,
                  );
                  console.log(getMessage);
                } catch (error) {
                  console.log(error);
                }
              });
            break;
          case "blood":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/blood-text-on-the-frosted-glass-941.html",
                "" + ChatMessageCn,
              )
              .then(async (messageReciep) => {
                try {
                  let groupChatMsgB = await getMessageBuf(messageReciep);
                  const chatImageData = {
                    image: groupChatMsgB,
                  };
                  const initialQuoteF = {
                    quoted: messageIndex,
                  };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    chatImageData,
                    initialQuoteF,
                  );
                  console.log(messageReciep);
                } catch (_error) {
                  console.log(_error);
                }
              });
            break;
          case "joker":
          case "jokerlogo":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/create-logo-joker-online-934.html",
                "" + ChatMessageCn,
              )
              .then(async (sendWhatsApp) => {
                try {
                  let _whatsAppData = await getMessageBuf(sendWhatsApp);
                  const __whatsAppMsg = {
                    image: _whatsAppData,
                  };
                  const ____________quotedMessage = {
                    quoted: messageIndex,
                  };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    __whatsAppMsg,
                    ____________quotedMessage,
                  );
                  console.log(sendWhatsApp);
                } catch (caughtError) {
                  console.log(caughtError);
                }
              });
            break;
          case "natal":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/create-a-christmas-holiday-snow-text-effect-1007.html",
                "" + ChatMessageCn,
              )
              .then(async (fetchAndSendF) => {
                try {
                  let __messageBuffer = await getMessageBuf(fetchAndSendF);
                  const __whatsappImage = {
                    image: __messageBuffer,
                  };
                  const _________________________________________________________________________messageIndex =
                    {
                      quoted: messageIndex,
                    };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    __whatsappImage,
                    _________________________________________________________________________messageIndex,
                  );
                  console.log(fetchAndSendF);
                } catch (___errorMessage) {
                  console.log(___errorMessage);
                }
              });
            break;
          case "asfalto":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/road-warning-text-effect-878.html",
                "" + ChatMessageCn,
              )
              .then(async (_sendWhatsAppG) => {
                try {
                  let encodedImageB = await getMessageBuf(_sendWhatsAppG);
                  const ___whatsAppImage = {
                    image: encodedImageB,
                  };
                  const __________________________________________________________________________messageIndex =
                    {
                      quoted: messageIndex,
                    };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    ___whatsAppImage,
                    __________________________________________________________________________messageIndex,
                  );
                  console.log(_sendWhatsAppG);
                } catch (handleLogging) {
                  console.log(handleLogging);
                }
              });
            break;
          case "ossos":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/skeleton-text-effect-online-929.html",
                "" + ChatMessageCn,
              )
              .then(async (whatsappChatS) => {
                try {
                  let _whatsappChatS = await getMessageBuf(whatsappChatS);
                  const ___whatsappImage = {
                    image: _whatsappChatS,
                  };
                  const _________quotedMessage = {
                    quoted: messageIndex,
                  };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    ___whatsappImage,
                    _________quotedMessage,
                  );
                  console.log(whatsappChatS);
                } catch (____errorMessage) {
                  console.log(____errorMessage);
                }
              });
            break;
          case "jeans":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/denim-text-effect-online-919.html",
                "" + ChatMessageCn,
              )
              .then(async (sendWhatAppCh) => {
                try {
                  let _getMessageBuf = await getMessageBuf(sendWhatAppCh);
                  const __whatsAppMedia = {
                    image: _getMessageBuf,
                  };
                  const _quoteIndex = {
                    quoted: messageIndex,
                  };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    __whatsAppMedia,
                    _quoteIndex,
                  );
                  console.log(sendWhatAppCh);
                } catch (errorMsg) {
                  console.log(errorMsg);
                }
              });
            break;
          case "metalblue":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/glossy-blue-metal-text-effect-967.html",
                "" + ChatMessageCn,
              )
              .then(async (_sendWhatsAppV) => {
                try {
                  let ___messageBuffer = await getMessageBuf(_sendWhatsAppV);
                  const ____whatsAppImage = {
                    image: ___messageBuffer,
                  };
                  const __quoteIndex = {
                    quoted: messageIndex,
                  };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    ____whatsAppImage,
                    __quoteIndex,
                  );
                  console.log(_sendWhatsAppV);
                } catch (errorCatcher) {
                  console.log(errorCatcher);
                }
              });
            break;
          case "carbon":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/glossy-carbon-text-effect-965.html",
                "" + ChatMessageCn,
              )
              .then(async (dataForAsyncS) => {
                try {
                  let serverMsgForW = await getMessageBuf(dataForAsyncS);
                  const _____whatsAppImage = {
                    image: serverMsgForW,
                  };
                  const referencedCha = {
                    quoted: messageIndex,
                  };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    _____whatsAppImage,
                    referencedCha,
                  );
                  console.log(dataForAsyncS);
                } catch (_catchError) {
                  console.log(_catchError);
                }
              });
            break;
          case "pink":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/holographic-3d-text-effect-975.html",
                "" + ChatMessageCn,
              )
              .then(async (sendImageMsg) => {
                try {
                  let imageMessageB = await getMessageBuf(sendImageMsg);
                  const imageMessage = {
                    image: imageMessageB,
                  };
                  const ___________________________________________________________________________messageIndex =
                    {
                      quoted: messageIndex,
                    };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    imageMessage,
                    ___________________________________________________________________________messageIndex,
                  );
                  console.log(sendImageMsg);
                } catch (______errorHandler) {
                  console.log(______errorHandler);
                }
              });
            break;
          case "style":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/1917-style-text-effect-online-980.html",
                "" + ChatMessageCn,
              )
              .then(async (sendImageWith) => {
                try {
                  let ___imageBuffer = await getMessageBuf(sendImageWith);
                  const _chatImageData = {
                    image: ___imageBuffer,
                  };
                  const ____________________________________________________________________________messageIndex =
                    {
                      quoted: messageIndex,
                    };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    _chatImageData,
                    ____________________________________________________________________________messageIndex,
                  );
                  console.log(sendImageWith);
                } catch (_errorLogger) {
                  console.log(_errorLogger);
                }
              });
            break;
          case "vidro":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/dropwater-text-effect-872.html",
                "" + ChatMessageCn,
              )
              .then(async (messageBuffer) => {
                try {
                  let _groupChatMsgB = await getMessageBuf(messageBuffer);
                  const __sendWhatsAppG = {
                    image: _groupChatMsgB,
                  };
                  const _____________________________________________________________________________messageIndex =
                    {
                      quoted: messageIndex,
                    };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    __sendWhatsAppG,
                    _____________________________________________________________________________messageIndex,
                  );
                  console.log(messageBuffer);
                } catch (__error) {
                  console.log(__error);
                }
              });
            break;
          case "areia":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/write-in-sand-summer-beach-free-online-991.html",
                "" + ChatMessageCn,
              )
              .then(async (whatsMessage) => {
                try {
                  let whatsAppRawSn = await getMessageBuf(whatsMessage);
                  const ______whatsAppImage = {
                    image: whatsAppRawSn,
                  };
                  const ______________________________________________________________________________messageIndex =
                    {
                      quoted: messageIndex,
                    };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    ______whatsAppImage,
                    ______________________________________________________________________________messageIndex,
                  );
                  console.log(whatsMessage);
                } catch (___error) {
                  console.log(___error);
                }
              });
            break;
          case "neve":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/xmas-cards-3d-online-942.html",
                "" + ChatMessageCn,
              )
              .then(async (messageRef) => {
                try {
                  let receivedData = await getMessageBuf(messageRef);
                  const imageDataFrom = {
                    image: receivedData,
                  };
                  const _triggeringMsg = {
                    quoted: messageIndex,
                  };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    imageDataFrom,
                    _triggeringMsg,
                  );
                  console.log(messageRef);
                } catch (errorPlaceh) {
                  console.log(errorPlaceh);
                }
              });
            break;
          case "neon3":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/create-a-futuristic-technology-neon-light-text-effect-1006.html",
                "" + ChatMessageCn,
              )
              .then(async (____whatsAppChatB) => {
                try {
                  let ____messageBuffer =
                    await getMessageBuf(____whatsAppChatB);
                  const attachment = {
                    image: ____messageBuffer,
                  };
                  const _quoteMessage = {
                    quoted: messageIndex,
                  };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    attachment,
                    _quoteMessage,
                  );
                  console.log(____whatsAppChatB);
                } catch (asyncError) {
                  console.log(asyncError);
                }
              });
            break;
          case "nuvem":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/create-a-cloud-text-effect-on-the-sky-online-1004.html",
                "" + ChatMessageCn,
              )
              .then(async (sendFormatted) => {
                try {
                  let chatMessageB6 = await getMessageBuf(sendFormatted);
                  const _______whatsAppImage = {
                    image: chatMessageB6,
                  };
                  const _______________________________________________________________________________messageIndex =
                    {
                      quoted: messageIndex,
                    };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    _______whatsAppImage,
                    _______________________________________________________________________________messageIndex,
                  );
                  console.log(sendFormatted);
                } catch (_caughtError) {
                  console.log(_caughtError);
                }
              });
            break;
          case "horror":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/horror-blood-text-effect-online-883.html",
                "" + ChatMessageCn,
              )
              .then(async (fetchAndSendW) => {
                try {
                  let fetchMessage = await getMessageBuf(fetchAndSendW);
                  const _messageQuote = {
                    image: fetchMessage,
                  };
                  const ________________________________________________________________________________messageIndex =
                    {
                      quoted: messageIndex,
                    };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    _messageQuote,
                    ________________________________________________________________________________messageIndex,
                  );
                  console.log(fetchAndSendW);
                } catch (__caughtError) {
                  console.log(__caughtError);
                }
              });
            break;
          case "matrix":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/matrix-style-text-effect-online-884.html",
                "" + ChatMessageCn,
              )
              .then(async (getWhatsAppCh) => {
                try {
                  let ________whatsAppImage =
                    await getMessageBuf(getWhatsAppCh);
                  const ____whatsappImage = {
                    image: ________whatsAppImage,
                  };
                  const _________________________________________________________________________________messageIndex =
                    {
                      quoted: messageIndex,
                    };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    ____whatsappImage,
                    _________________________________________________________________________________messageIndex,
                  );
                  console.log(getWhatsAppCh);
                } catch (_____errorMessage) {
                  console.log(_____errorMessage);
                }
              });
            break;
          case "berry":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/create-berry-text-effect-online-free-1033.html",
                "" + ChatMessageCn,
              )
              .then(async (whatsAppData) => {
                try {
                  let _messageData = await getMessageBuf(whatsAppData);
                  const temporaryWhat = {
                    image: _messageData,
                  };
                  const __________quotedMessage = {
                    quoted: messageIndex,
                  };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    temporaryWhat,
                    __________quotedMessage,
                  );
                  console.log(whatsAppData);
                } catch (______errorMessage) {
                  console.log(______errorMessage);
                }
              });
            break;
          case "luxury":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/3d-luxury-gold-text-effect-online-1003.html",
                "" + ChatMessageCn,
              )
              .then(async (sendQuotedWhc) => {
                try {
                  let _whatsappChatB = await getMessageBuf(sendQuotedWhc);
                  const _________whatsAppImage = {
                    image: _whatsappChatB,
                  };
                  const ___quoteIndex = {
                    quoted: messageIndex,
                  };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    _________whatsAppImage,
                    ___quoteIndex,
                  );
                  console.log(sendQuotedWhc);
                } catch (_______errorMessage) {
                  console.log(_______errorMessage);
                }
              });
            break;
          case "colaq":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/create-3d-glue-text-effect-with-realistic-style-986.html",
                "" + ChatMessageCn,
              )
              .then(async (sendImageWhAt) => {
                try {
                  let receivedImage = await getMessageBuf(sendImageWhAt);
                  const _____whatsappImage = {
                    image: receivedImage,
                  };
                  const imageIndex = {
                    quoted: messageIndex,
                  };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    _____whatsappImage,
                    imageIndex,
                  );
                  console.log(sendImageWhAt);
                } catch (errorInfo) {
                  console.log(errorInfo);
                }
              });
            break;
          case "demonfire":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/create-a-magma-hot-text-effect-online-1030.html",
                "" + ChatMessageCn,
              )
              .then(async (asyncSendWhos) => {
                try {
                  let __whatsappChatB = await getMessageBuf(asyncSendWhos);
                  const ______whatsappImage = {
                    image: __whatsappChatB,
                  };
                  const referencedQuo = {
                    quoted: messageIndex,
                  };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    ______whatsappImage,
                    referencedQuo,
                  );
                  console.log(asyncSendWhos);
                } catch (errorCapture) {
                  console.log(errorCapture);
                }
              });
            break;
          case "neondevil":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/create-neon-devil-wings-text-effect-online-free-1014.html",
                "" + ChatMessageCn,
              )
              .then(async (_whatsAppChatM) => {
                try {
                  let _whatsAppMsg = await getMessageBuf(_whatsAppChatM);
                  const whatsAppChatP = {
                    image: _whatsAppMsg,
                  };
                  const __________________________________________________________________________________messageIndex =
                    {
                      quoted: messageIndex,
                    };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    whatsAppChatP,
                    __________________________________________________________________________________messageIndex,
                  );
                  console.log(_whatsAppChatM);
                } catch (____error) {
                  console.log(____error);
                }
              });
            break;
          case "cattxt":
            if (!ChatMessageCn) {
              return _chatGroupId(
                "Digite o texto que vai aparecer na imagem | Exemplo: " +
                  (prefix + __messageIndex) +
                  " sad",
              );
            }
            _chatGroupId(enviar.espere);
            fetchUserData
              .textpro(
                "https://textpro.me/write-text-on-foggy-window-online-free-1015.html",
                "" + ChatMessageCn,
              )
              .then(async (_messageBuffer) => {
                try {
                  let receivedMsgBt = await getMessageBuf(_messageBuffer);
                  const __________chatMessage = {
                    image: receivedMsgBt,
                  };
                  const ___________quotedMessage = {
                    quoted: messageIndex,
                  };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    __________chatMessage,
                    ___________quotedMessage,
                  );
                  console.log(_messageBuffer);
                } catch (_errorHandling) {
                  console.log(_errorHandling);
                }
              });
            break;
          case "marvel":
          case "glitch":
          case "stone":
          case "space":
          case "pornhub":
          case "america":
          case "steel":
          case "grafity":
          case "glitch3":
            try {
              texto = ___messageIndex.join(" ");
              texto1 = texto.split("/")[0] || "Indefinido";
              texto2 = texto.split("/")[1] || "Indefinido";
              if (!texto.includes("/")) {
                return _chatGroupId(
                  "Cade a /\nExemplo: " +
                    (prefix + __messageIndex) +
                    " sad/sad",
                );
              }
              _chatGroupId(enviar.espere);
              bla = await fetchGroupCha(
                "http://aleatoryapi.herokuapp.com/api/" +
                  __messageIndex +
                  "?texto=" +
                  texto1 +
                  "&texto2=" +
                  texto2 +
                  "&apikey=ale203",
              );
              blabla = await getMessageBuf(bla.resultado);
              const chatEmoticon = {
                image: blabla,
              };
              const _______________________________________________________messageIndex =
                {
                  quoted: messageIndex,
                };
              whatsAppWebCh.sendMessage(
                messageSender,
                chatEmoticon,
                _______________________________________________________messageIndex,
              );
            } catch {
              _chatGroupId("ERROR!!");
            }
            break;
          case "lava":
          case "toxic":
          case "thunder":
          case "thunderv2":
          case "neongreen":
          case "neon":
          case "neon1":
          case "neon3d":
          case "demongreen":
          case "metalfire":
          case "rainbow":
          case "gelo":
          case "halloween":
          case "lapis":
          case "glitch":
          case "glitch2":
          case "3dgold":
          case "neon3d":
          case "transformer":
            try {
              _chatGroupId(enviar.espere);
              texto = ___messageIndex.join(" ") || "Indefinido";
              if (!texto) {
                return _chatGroupId("Cade o texto?");
              }
              bla = await fetchGroupCha(
                "http://aleatoryapi.herokuapp.com/api/" +
                  __messageIndex +
                  "?texto=" +
                  texto +
                  "&apikey=ale203",
              );
              blabla = await getMessageBuf(bla.resultado);
              const _messageImage = {
                image: blabla,
              };
              const _______whatsAppGroup = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                _messageImage,
                _______whatsAppGroup,
              );
            } catch {
              _chatGroupId("ERROR");
            }
            break;
          case "delvote":
          case "delvoto":
            if (!messageIndex.key.remoteJid) {
              return;
            }
            removeVote(messageSender);
            _chatGroupId("votação deletada com sucesso");
            break;
          case "votar":
          case "votacao":
          case "votação":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (!budy.includes("/")) {
              return _chatGroupId(
                "Cade a /, exemplo " +
                  prefix +
                  "votação @marca/Ele é total gay/ 1",
              );
            }
            if (!ChatMessageCn) {
              return _chatGroupId(
                "*Votação*\n\n" +
                  prefix +
                  "votar @tag marcar / pergunta  / 1 (1 = 1 Minuto)",
              );
            }
            if (
              messageIndex.message.extendedTextMessage.contextInfo.mentionedJid
                .length > 0 ||
              messageIndex.message.extendedTextMessage.contextInfo == null
            ) {
              let firstJabberId =
                messageIndex.message.extendedTextMessage.contextInfo
                  .mentionedJid[0];
              split = ___messageIndex.join(" ").replace("@", "").split("/");
              if (!Number(split[2])) {
                return _chatGroupId("cade os minutos eim?\n\n1 = 1 Minuto");
              }
              await ___________________________messageIndex(
                "Vote @" +
                  firstJabberId.split("@")[0] +
                  " para\n\n" +
                  ("voto = ✅\ndevoto = ❌\n\npergunta: " + split[1]),
                [firstJabberId],
                true,
              );
              sendVote(
                messageSender,
                split[1],
                split[0],
                split[2],
                _chatGroupId,
              );
            }
            break;
          case "infosorteio":
          case "helpsorteio":
            if (verificado === true) {
              const _______________chatMessage = {
                quoted: _chatMessages,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: _placeholder(prefix),
                },
                _______________chatMessage,
              );
            } else {
              const ____________________________________________________________________________________________messageIndex =
                {
                  quoted: messageIndex,
                };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: _placeholder(prefix),
                },
                ____________________________________________________________________________________________messageIndex,
              );
            }
            break;
          case "promover":
            if (!encryptedText) {
              return _chatGroupId("Só ADM pode utilizar este comando.");
            }
            if (!minifiedPlace) {
              return _chatGroupId(
                "O Bot Precisa ser ADM pra executar essa ação.",
              );
            }
            teks = determineAndP.slice(11);
            if (teks.length > 15) {
              return _chatGroupId("Só pode promover uma pessoa por vez..");
            }
            await ___groupChatMsg(2000);
            _chatGroupId(
              "@" + teks + " Foi promovido(a) para adm com sucesso.",
            );
            whatsAppWebCh.groupParticipantsUpdate(
              messageSender,
              [teks + "@s.whatsapp.net"],
              "promote",
            );
            break;
          case "rebaixar":
            if (!encryptedText) {
              return _chatGroupId("Só ADM pode utilizar este comando.");
            }
            if (!minifiedPlace) {
              return _chatGroupId(
                "O Bot Precisa ser ADM pra executar essa ação.",
              );
            }
            teks = determineAndP.slice(11);
            if (teks.length > 15) {
              return _chatGroupId("Só pode rebaixar uma pessoa por vez..");
            }
            await ___groupChatMsg(2000);
            _chatGroupId(
              "@" + teks + " Foi Rebaixado(a) para membro comum com sucesso...",
            );
            whatsAppWebCh.groupParticipantsUpdate(
              messageSender,
              [teks + "@s.whatsapp.net"],
              "demote",
            );
            break;
          case "sorteio":
            if (!encryptedText) {
              return _chatGroupId("Só ADM pode utilizar este comando.");
            }
            try {
              if (!userInteract) {
                return _chatGroupId(enviar.msg.grupo);
              }
              if (!ChatMessageCn) {
                return _chatGroupId(
                  "Coloque algo, após o comando sorteio, por exemplo, " +
                    prefix +
                    "sorteio de 100 R$",
                );
              }
              d = [];
              teks =
                "🎉Parabéns, por ganhar o sorteio " + ChatMessageCn + ":\n\n";
              for (i = 0; i < 1; i++) {
                r = Math.floor(
                  Math.random() * initiateChat.participants.length + 0,
                );
                teks +=
                  "🔥፝⃟\xA0\xA0➣ @" + getMessageByA[r].id.split("@")[0] + "\n";
                d.push(getMessageByA[r].id);
              }
              ___________________________messageIndex(teks, d, true);
            } catch (____errorHandler) {
              console.log(____errorHandler);
              _chatGroupId("Deu erro, tente novamente :/");
            }
            break;
          case "sorteionumero":
          case "sorteionumeros":
            if (!encryptedText) {
              return _chatGroupId("Só ADM pode utilizar este comando.");
            }
            try {
              if (!userInteract) {
                return _chatGroupId(enviar.msg.grupo);
              }
              if (!ChatMessageCn) {
                return _chatGroupId(
                  "Coloque algo, após o comando sorteio, por exemplo, " +
                    prefix +
                    "sorteionumero de 100 R$",
                );
              }
              var chooseRandomB =
                typeSpecificB[Math.floor(Math.random() * typeSpecificB.length)];
              d = [];
              teks =
                "🎉Parabéns ao número do sortudo, por ganhar o sorteio " +
                ChatMessageCn +
                ":\n\n";
              for (i = 0; i < 1; i++) {
                teks += "🔥፝⃟\xA0\xA0➣ " + chooseRandomB + "\n";
                d.push(chooseRandomB);
              }
              ___________________________messageIndex(teks, d, true);
            } catch (groupChatErr) {
              console.log(groupChatErr);
              _chatGroupId("Deu erro, tente novamente :/");
            }
            break;
          case "attp":
            try {
              if (___messageIndex.length == 0) {
                return _chatGroupId(
                  "Exemplo: " + (prefix + __messageIndex) + " Sad",
                );
              }
              _chatGroupId(enviar.espere);
              buffer = await getMessageBuf(
                "http://api-exteam.herokuapp.com/api/fun/attp?apikey=" +
                  alekey +
                  "&text=" +
                  encodeURI(ChatMessageCn),
              );
              const chatStickerBN = {
                sticker: buffer,
              };
              const referenceTo = {
                quoted: messageIndex,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                chatStickerBN,
                referenceTo,
              );
            } catch {
              try {
                buffer = await getMessageBuf(
                  "https://api.xteam.xyz/attp?file&text=" +
                    encodeURI(ChatMessageCn),
                );
                const stickerSender = {
                  sticker: buffer,
                };
                const msgQuoteIndex = {
                  quoted: messageIndex,
                };
                await whatsAppWebCh.sendMessage(
                  messageSender,
                  stickerSender,
                  msgQuoteIndex,
                );
              } catch {
                _chatGroupId("ERROR, ALGUM PROBLEMA NA API, EU ACHO.. ");
              }
            }
            break;
          case "ttp":
            try {
              _chatGroupId(enviar.espere);
              string = ___messageIndex.join(" ") || "Texto indefinido";
              post =
                "http://aleatoryapi.herokuapp.com/api/ttp?texto=" +
                string +
                "&apikey=ale203";
              const _quoteIndexes = {
                quoted: messageIndex,
              };
              ________________________________messageIndex(
                messageSender,
                post,
                _quoteIndexes,
              );
            } catch {
              _chatGroupId("ERROR!!");
            }
            break;
          case "attp2":
          case "attp3":
          case "attp4":
          case "attp5":
          case "attp6":
            try {
              if (___messageIndex.length < 1) {
                return _chatGroupId(
                  "_Coloque o texto _\n\n*Exemplo " + prefix + "attp Sad",
                );
              }
              _chatGroupId(enviar.espere);
              url = await getMessageBuf(
                "http://brizas-api.herokuapp.com/ttp/" +
                  __messageIndex +
                  "?apikey=brizaloka&text=" +
                  encodeURI(ChatMessageCn),
              );
              const stickerImage = {
                sticker: url,
              };
              const stickerTextId = {
                quoted: messageIndex,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                stickerImage,
                stickerTextId,
              );
            } catch {
              _chatGroupId("ERROR");
            }
            break;
          case "wallpaper":
            titulo = ___messageIndex.join(" ");
            if (!titulo) {
              return _chatGroupId(
                "Digite o nome de algum wallpaper que deseja pesquisar..",
              );
            }
            aleatorio = await GroupChatTool.get(
              "http://api-exteam.herokuapp.com/api/wallpaper/search?search=" +
                titulo +
                "&apikey=" +
                alekey,
            );
            fotos = aleatorio.data;
            post = JSON.parse(JSON.stringify(fotos));
            send = post[Math.floor(Math.random() * post.length)];
            p_foto = await GroupChatTool.get(
              "http://api-exteam.herokuapp.com/api/upload/telegra?url=" +
                send +
                "&apikey=" +
                alekey,
            );
            foto = await getMessageBuf(p_foto.data.imagem);
            const isCrossOrigin = {
              image: foto,
            };
            const menuLogoDonor = {
              quoted: messageIndex,
            };
            whatsAppWebCh.sendMessage(
              messageSender,
              isCrossOrigin,
              menuLogoDonor,
            );
            break;
          case "sticker":
          case "stickers":
          case "figurinha":
          case "figurinhas":
            titulo = ___messageIndex.join(" ");
            if (!titulo) {
              return _chatGroupId(
                "Digite algum personagem, sla, é figurinhas...",
              );
            }
            aleatorio = await GroupChatTool.get(
              "http://api-exteam.herokuapp.com/api/wallpaper/search?search=" +
                titulo +
                "&apikey=" +
                alekey,
            );
            fotos = aleatorio.data;
            post = JSON.parse(JSON.stringify(fotos));
            send = post[Math.floor(Math.random() * post.length)];
            p_foto = await GroupChatTool.get(
              "http://api-exteam.herokuapp.com/api/upload/telegra?url=" +
                send +
                "&apikey=" +
                alekey,
            );
            foto = await getMessageBuf(p_foto.data.imagem);
            const unusedUndef = {
              image: foto,
            };
            const chatMenuIndex = {
              quoted: messageIndex,
            };
            whatsAppWebCh.sendMessage(
              messageSender,
              unusedUndef,
              chatMenuIndex,
            );
            break;
          case "modonsfw":
          case "nsfw":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("Hmmmm");
            }
            if (Number(___messageIndex[0]) === 1) {
              if (_messageCount) {
                return _chatGroupId("O modo nsfw já está ativo");
              }
              isContentRat4.push(messageSender);
              fsModule.writeFileSync(
                "./datab/grupos/nsfw.json",
                JSON.stringify(isContentRat4),
              );
              _chatGroupId(
                "```✓Ativado com sucesso o modo nsfw +18 no grupo``` *" +
                  initiateChat.subject +
                  "*",
              );
            } else if (Number(___messageIndex[0]) === 0) {
              if (!_messageCount) {
                return _chatGroupId("O modo nsfw já está Desativado");
              }
              isContentRat4.splice(messageSender, 1);
              fsModule.writeFileSync(
                "./datab/grupos/nsfw.json",
                JSON.stringify(isContentRat4),
              );
              _chatGroupId(
                "```✓Modo Nsfw +18 desativado com sucesso no grupo``` *" +
                  initiateChat.subject +
                  "*",
              );
            } else {
              _chatGroupId("1 para ativar, 0 para desligar");
            }
            break;
          case "modobrincadeira":
          case "modobrincadeiras":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("Hmmmm");
            }
            if (Number(___messageIndex[0]) === 1) {
              if (secretChatRef) {
                return _chatGroupId("o modobrincadeira já está ativo");
              }
              manageUserExM.push(messageSender);
              fsModule.writeFileSync(
                "./datab/grupos/brincadeiras.json",
                JSON.stringify(manageUserExM),
              );
              _chatGroupId(
                "```✓Ativado com sucesso o modobrincadeiras no grupo``` *" +
                  initiateChat.subject +
                  "*",
              );
            } else if (Number(___messageIndex[0]) === 0) {
              if (!secretChatRef) {
                return _chatGroupId("o modobrincadeira já está Desativado");
              }
              manageUserExM.splice(messageSender, 1);
              fsModule.writeFileSync(
                "./datab/grupos/brincadeiras.json",
                JSON.stringify(manageUserExM),
              );
              _chatGroupId(
                "```✓Modo brincadeiras desativado com sucesso no grupo``` *" +
                  initiateChat.subject +
                  "*",
              );
            } else {
              _chatGroupId("1 para ativar, 0 para desligar");
            }
            break;
          case "nick":
          case "gerarnick":
          case "fazernick":
            try {
              nick = ___messageIndex.join(" ");
              if (!nick) {
                return _chatGroupId(
                  "Escreva o Nick ou nome que você quer personalizar.",
                );
              }
              GroupChatTool.get(
                "https://aleatoryapi.herokuapp.com/api/fazernick?nome=" +
                  nick +
                  "&apikey=ale203",
              ).then((formatAndSend) => {
                const displayMagicC = "🔮";
                nicks = formatAndSend.data;
                txt = "💈Nicks Gerados Com Sucesso!💈\n\n";
                for (
                  let nicknameAppar = 0;
                  nicknameAppar < nicks.length;
                  nicknameAppar++
                ) {
                  txt += displayMagicC + " " + nicks[nicknameAppar] + "\n";
                }
                txt += "\n\n\n➣   ▉║█▐▉▉▐▐▍█║▍▉▏▍▍\n➣   ▉║█▐▉▉▐▐▍█║▍▉▏▍▍";
                _chatGroupId("" + txt.trim());
              });
            } catch {
              _chatGroupId("ERROR");
            }
            break;
          case "pl":
            anu = await getMessageBuf(
              "https://telegra.ph/file/0855427ea91c9c74eb290.mp4",
            );
            const createChatBot = {
              video: anu,
              mimetype: "video/mp4",
            };
            const uniqueNumerod = {
              quoted: messageIndex,
            };
            whatsAppWebCh.sendMessage(
              messageSender,
              createChatBot,
              uniqueNumerod,
            );
            break;
          case "chance":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            var ______________placeholder = determineAndP.slice(7);
            const _______________placeholder = {
              text:
                "Você precisa digitar da forma correta\nExemplo: " +
                prefix +
                "chance do luuck ser gay",
            };
            const messageTypeId = {
              quoted: messageIndex,
            };
            if (___messageIndex.length < 1) {
              return whatsAppWebCh.sendMessage(
                messageSender,
                _______________placeholder,
                messageTypeId,
              );
            }
            random = "" + Math.floor(Math.random() * 100);
            hasil =
              "A chance " +
              determineAndP.slice(8) +
              "\n\né de... " +
              random +
              "%";
            const isAdmin = {
              mentionedJid: [chatMessages],
            };
            const submitButton = {
              text: hasil,
              contextInfo: isAdmin,
            };
            const _encryptedId = {
              quoted: messageIndex,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              submitButton,
              _encryptedId,
            );
            break;
          case "gay":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            rate = determineAndP.slice(5);
            _chatGroupId(
              " ❰ Pesquisando a sua ficha de gay : " + rate + " aguarde... ❱",
            );
            setTimeout(async () => {
              wew = await getMessageBuf("" + imggay);
              zxzz = random = "" + Math.floor(Math.random() * 110);
              feio = random;
              boiola = random;
              if (boiola < 20) {
                bo = "hmm... você é hetero😔";
              } else if (boiola == 21) {
                bo = "+/- boiola";
              } else if (boiola == 23) {
                bo = "+/- boiola";
              } else if (boiola == 24) {
                bo = "+/- boiola";
              } else if (boiola == 25) {
                bo = "+/- boiola";
              } else if (boiola == 26) {
                bo = "+/- boiola";
              } else if (boiola == 27) {
                bo = "+/- boiola";
              } else if (boiola == 2) {
                bo = "+/- boiola";
              } else if (boiola == 29) {
                bo = "+/- boiola";
              } else if (boiola == 30) {
                bo = "+/- boiola";
              } else if (boiola == 31) {
                bo = "tenho minha desconfiança...😑";
              } else if (boiola == 32) {
                bo = "tenho minha desconfiança...😑";
              } else if (boiola == 33) {
                bo = "tenho minha desconfiança...😑";
              } else if (boiola == 34) {
                bo = "tenho minha desconfiança...😑";
              } else if (boiola == 35) {
                bo = "tenho minha desconfiança...😑";
              } else if (boiola == 36) {
                bo = "tenho minha desconfiança...😑";
              } else if (boiola == 37) {
                bo = "tenho minha desconfiança...😑";
              } else if (boiola == 3) {
                bo = "tenho minha desconfiança...😑";
              } else if (boiola == 39) {
                bo = "tenho minha desconfiança...😑";
              } else if (boiola == 40) {
                bo = "tenho minha desconfiança...😑";
              } else if (boiola == 41) {
                bo = "você é né?😏";
              } else if (boiola == 42) {
                bo = "você é né?😏";
              } else if (boiola == 43) {
                bo = "você é né?😏";
              } else if (boiola == 44) {
                bo = "você é né?😏";
              } else if (boiola == 45) {
                bo = "você é né?😏";
              } else if (boiola == 46) {
                bo = "você é né?😏";
              } else if (boiola == 47) {
                bo = "você é né?😏";
              } else if (boiola == 4) {
                bo = "você é né?😏";
              } else if (boiola == 49) {
                bo = "você é né?😏";
              } else if (boiola == 50) {
                bo = "você é ou não?🧐";
              } else if (boiola > 51) {
                bo = "você é gay🙈";
              }
              const _randomNumber = {
                quoted: messageIndex,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  image: wew,
                  caption:
                    "  O quanto você é gay? \n\n 「 " +
                    rate +
                    " 」Você é: ❰ " +
                    random +
                    "% ❱ gay 🏳️‍🌈\n\n " +
                    bo +
                    " ",
                  thumbnail: null,
                },
                _randomNumber,
              );
            }, 7000);
            break;
          case "feio":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            rate = determineAndP.slice(6);
            _chatGroupId(
              " ❰ Pesquisando a sua ficha de feio : " + rate + ", aguarde... ❱",
            );
            setTimeout(async () => {
              wew = await getMessageBuf("" + imgfeio);
              zxzz = random = "" + Math.floor(Math.random() * 110);
              feio = random;
              if (feio < 20) {
                bo = "É não é feio";
              } else if (feio == 21) {
                bo = "+/- feio";
              } else if (feio == 23) {
                bo = "+/- feio";
              } else if (feio == 24) {
                bo = "+/- feio";
              } else if (feio == 25) {
                bo = "+/- feio";
              } else if (feio == 26) {
                bo = "+/- feio";
              } else if (feio == 27) {
                bo = "+/- feio";
              } else if (feio == 2) {
                bo = "+/- feio";
              } else if (feio == 29) {
                bo = "+/- feio";
              } else if (feio == 30) {
                bo = "+/- feio";
              } else if (feio == 31) {
                bo = "Ainda tá na média";
              } else if (feio == 32) {
                bo = "Da pra pegar umas(ns) novinha(o) ainda";
              } else if (feio == 33) {
                bo = "Da pra pegar umas(ns) novinha(o) ainda";
              } else if (feio == 34) {
                bo = "É fein, mas tem baum coração";
              } else if (feio == 35) {
                bo = "Tá na média, mas não deixa de ser feii";
              } else if (feio == 36) {
                bo = "Bonitin mas é feio com orgulho";
              } else if (feio == 37) {
                bo = "Feio e preguiçoso(a), vai se arrumar praga feia";
              } else if (feio == 3) {
                bo = "tenho ";
              } else if (feio == 39) {
                bo = "Feio, mas um banho E se arrumar, deve resolver";
              } else if (feio == 40) {
                bo =
                  "FeiN,  mas não existe gente feia, existe gente que não conhece os produtos jequity";
              } else if (feio == 41) {
                bo = "você é Feio, mas é legal, continue assim";
              } else if (feio == 42) {
                bo = "Nada que uma maquiagem e se arrumar, que não resolva 🥴";
              } else if (feio == 43) {
                bo = "Feio que dói de ver, compra uma máscara que melhora";
              } else if (feio == 44) {
                bo = "Feio mas nada que um saco na cabeça não resolva né!?";
              } else if (feio == 45) {
                bo = "você é feio, mas tem bom gosto";
              } else if (feio == 46) {
                bo = "Feio mas tem muitos amigos";
              } else if (feio == 47) {
                bo = "Feio mas tem lábia pra pegar várias novinha";
              } else if (feio == 4) {
                bo = "Feio e ainda não sabe se vestir, vixi";
              } else if (feio == 49) {
                bo = "Feiooo";
              } else if (feio == 50) {
                bo = "você é Feio, mas não se encherga 🧐";
              } else if (feio > 51) {
                bo = "você é Feio demais 🙈";
              }
              const randomNumber = {
                quoted: messageIndex,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  image: wew,
                  caption:
                    "  O quanto você é feio? \n\n 「 " +
                    rate +
                    " 」Você é: ❰ " +
                    random +
                    "% ❱ feio\n\n " +
                    bo +
                    " ",
                },
                randomNumber,
              );
            }, 7000);
            break;
          case "matar":
          case "mata":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            if (
              messageIndex.message.extendedTextMessage === undefined ||
              messageIndex.message.extendedTextMessage === null
            ) {
              return _chatGroupId("marque o alvo que você quer matar");
            }
            mentioned =
              messageIndex.message.extendedTextMessage.contextInfo.mentionedJid;
            pru = ".\n";
            for (let mentionedPeop of mentioned) {
              pru += "@" + mentionedPeop.split("@")[0] + "\n";
            }
            susp =
              "Você Acabou de matar o(a) @" +
              mentioned[0].split("@")[0] +
              " 😈👹";
            const generatedKey = fsModule.readFileSync("./logos/matar.mp4");
            const hexConstant = {
              video: generatedKey,
              gifPlayback: true,
              caption: susp,
            };
            const chatButtonPos = {
              quoted: messageIndex,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              hexConstant,
              chatButtonPos,
            );
            break;
          case "corno":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            rate = determineAndP.slice(7);
            _chatGroupId(
              " ❰ Pesquisando a ficha de corno : " + rate + ", aguarde... ❱",
            );
            setTimeout(async () => {
              wew = await getMessageBuf("" + imgcorno);
              zxzz = random = "" + Math.floor(Math.random() * 110);
              const messageQuote = {
                quoted: messageIndex,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  image: wew,
                  caption:
                    "  O quanto você é corno? \n\n 「 " +
                    rate +
                    " 」Você é: ❰ " +
                    random +
                    "% ❱  corno 🐃",
                },
                messageQuote,
              );
            }, 7000);
            break;
          case "vesgo":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            rate = determineAndP.slice(7);
            _chatGroupId(
              " ❰ Pesquisando a ficha de vesgo : " + rate + ", aguarde... ❱",
            );
            setTimeout(async () => {
              wew = await getMessageBuf("" + imgvesgo);
              zxzz = random = "" + Math.floor(Math.random() * 110);
              const ____________________________________________________________________messageIndex =
                {
                  quoted: messageIndex,
                };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  image: wew,
                  caption:
                    "O quanto você é vesgo? \n\n「 " +
                    rate +
                    " 」Você é: ❰ " +
                    random +
                    "% ❱  Vesgo 🙄😆",
                },
                ____________________________________________________________________messageIndex,
              );
            }, 7000);
            break;
          case "bebado":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            rate = determineAndP.slice(7);
            _chatGroupId(
              " ❰ Pesquisando a ficha de bebado : " + rate + ", aguarde... ❱",
            );
            setTimeout(async () => {
              wew = await getMessageBuf("" + imgbebado);
              zxzz = random = "" + Math.floor(Math.random() * 110);
              const ________quotedMessage = {
                quoted: messageIndex,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  image: wew,
                  caption:
                    "O quanto você é bebado? \n\n「 " +
                    rate +
                    " 」Você é: ❰ " +
                    random +
                    "% ❱ Bêbado 🤢🥵🥴",
                },
                ________quotedMessage,
              );
            }, 7000);
            break;
          case "gado":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            rate = determineAndP.slice(6);
            _chatGroupId(
              " ❰ Pesquisando a ficha de gado : " + rate + ", aguarde... ❱",
            );
            setTimeout(async () => {
              wew = await getMessageBuf("" + imggado);
              zxzz = random = "" + Math.floor(Math.random() * 110);
              const _currentMsgIdx = {
                quoted: messageIndex,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  image: wew,
                  caption:
                    "O quanto você é gado? \n\n「 " +
                    rate +
                    " 」Você é: ❰ " +
                    random +
                    "% ❱  gado 🐂",
                },
                _currentMsgIdx,
              );
            }, 7000);
            break;
          case "gostoso":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            rate = determineAndP.slice(9);
            _chatGroupId(
              " ❰ Pesquisando a sua ficha de gostoso : " +
                rate +
                " aguarde... ❱",
            );
            setTimeout(async () => {
              wew = await getMessageBuf("" + imggostoso);
              zxzz = random = "" + Math.floor(Math.random() * 110);
              const extraInfoByCh = {
                quoted: messageIndex,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  image: wew,
                  caption:
                    "  O quanto você é gostoso? 😏\n\n「 " +
                    rate +
                    " 」Você é: ❰ " +
                    random +
                    "% ❱ gostoso 😝",
                  gifPlayback: true,
                },
                extraInfoByCh,
              );
            }, 7000);
            break;
          case "gostosa":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            rate = determineAndP.slice(9);
            _chatGroupId(
              " ❰ Pesquisando a sua ficha de gostosa : " +
                rate +
                " aguarde... ❱",
            );
            setTimeout(async () => {
              wew = await getMessageBuf("" + imggostosa);
              zxzz = random = "" + Math.floor(Math.random() * 110);
              const __________________________________________________________________messageIndex =
                {
                  quoted: messageIndex,
                };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  image: wew,
                  caption:
                    "O quanto você é gostosa? 😏\n\n「 " +
                    rate +
                    " 」Você é: ❰ " +
                    random +
                    "% ❱  gostosa 😳",
                },
                __________________________________________________________________messageIndex,
              );
            }, 7000);
            break;
          case "beijo":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            if (
              messageIndex.message.extendedTextMessage === undefined ||
              messageIndex.message.extendedTextMessage === null
            ) {
              return _chatGroupId("Marque alguém que vc quer da um beijo");
            }
            mentioned =
              messageIndex.message.extendedTextMessage.contextInfo.mentionedJid;
            pru = ".\n";
            for (let personNameFor of mentioned) {
              pru += "@" + personNameFor.split("@")[0] + "\n";
            }
            susp =
              "Você deu um beijo gostoso na(o) @" +
              mentioned[0].split("@")[0] +
              " 😁👉👈❤";
            wew = fsModule.readFileSync("./logos/beijo.mp4");
            const cleanedImage = {
              video: wew,
              gifPlayback: true,
              caption: susp,
            };
            const ________________placeholder = {
              quoted: messageIndex,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              cleanedImage,
              ________________placeholder,
            );
            break;
          case "tapa":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            if (
              messageIndex.message.extendedTextMessage === undefined ||
              messageIndex.message.extendedTextMessage === null
            ) {
              return _chatGroupId("marque o alvo que você quer dá o tapa");
            }
            mentioned =
              messageIndex.message.extendedTextMessage.contextInfo.mentionedJid;
            pru = ".\n";
            for (let userMention of mentioned) {
              pru += "@" + userMention.split("@")[0] + "\n";
            }
            susp =
              "Você Acabou de da um tapa na raba da😏 @" +
              mentioned[0].split("@")[0] +
              " 🔥";
            const isGroupChatOn = fsModule.readFileSync("./logos/tapa.mp4");
            const _unusedVariant = {
              video: isGroupChatOn,
              gifPlayback: true,
              caption: susp,
            };
            const __buttonArray = {
              quoted: messageIndex,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              _unusedVariant,
              __buttonArray,
            );
            break;
          case "chute":
          case "chutar":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for um, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            if (
              messageIndex.message.extendedTextMessage === undefined ||
              messageIndex.message.extendedTextMessage === null
            ) {
              return _chatGroupId("marque o alvo que você quer dá um chute");
            }
            mentioned =
              messageIndex.message.extendedTextMessage.contextInfo.mentionedJid;
            pru = ".\n";
            for (let createUserTag of mentioned) {
              pru += "@" + createUserTag.split("@")[0] + "\n";
            }
            susp =
              "Você Acabou de da um chute em @" +
              mentioned[0].split("@")[0] +
              " 🤡";
            const chatMenuBtn = fsModule.readFileSync("./logos/chute.mp4");
            const ______groupChat = {
              video: chatMenuBtn,
              gifPlayback: true,
              caption: susp,
            };
            const _chatButton = {
              quoted: messageIndex,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              ______groupChat,
              _chatButton,
            );
            break;
          case "dogolpe":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for um, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            const encryptedData = {
              quoted: messageIndex,
            };
            if (___messageIndex.length < 1) {
              return await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: "coloca um nome",
                },
                encryptedData,
              );
            }
            pkt = determineAndP.slice(9);
            random = "" + Math.floor(Math.random() * 100);
            jpr =
              "*GOLPISTA ENCONTRADO👉🏻*\n\n*GOLPISTA* : *" +
              ___messageIndex[0] +
              "*\n*PORCENTAGEM DO GOLPE* : " +
              random +
              "%😂\n\nEle(a) gosta de ferir sentimentos 😢";
            _chatGroupId(jpr);
            break;
          case "shipo":
            teks = ___messageIndex.join(" ");
            if (teks.length < 10) {
              return _chatGroupId(
                "Marque uma pessoa do grupo para encontrar o par dela",
              );
            }
            membrr = [];
            const ____groupChatId = getMessageByA;
            const processData = getMessageByA;
            const __buttonDetails =
              ____groupChatId[
                Math.floor(Math.random() * ____groupChatId.length)
              ];
            const uniqueRef =
              processData[Math.floor(Math.random() * processData.length)];
            var _chatButtonDes = [
              "1%",
              "2%",
              "3%",
              "4%",
              "5%",
              "6%",
              "7",
              "%",
              "9%",
              "10",
              "11%",
              "12%",
              "13%",
              "14%",
              "15%",
              "16%",
              "17%",
              "1%",
              "19%",
              "20%",
              "21%",
              "22",
              "23%",
              "24%",
              "25%",
              "26%",
              "27%",
              "2%",
              "27%",
              "2%",
              "29%",
              "30%",
              "31%",
              "32%",
              "33%",
              "34%",
              "35%",
              "36%",
              "37%",
              "3%",
              "39%",
              "40%",
              "41%",
              "42%",
              "43%",
              "44%",
              "45%",
              "46%",
              "47%",
              "4%",
              "49%",
              "50%",
              "51%",
              "52%",
              "53%",
              "54%",
              "55%",
              "56%",
              "57%",
              "5%",
              "59%",
              "60%",
              "61%",
              "62%",
              "63%",
              "64%",
              "65%",
              "66%",
              "67%",
              "6%",
              "69%",
              "70%",
              "71%",
              "72%",
              "73%",
              "74%",
              "75%",
              "76%",
              "77%",
              "7%",
              "79%",
              "0%",
              "1%",
              "2%",
              "5%",
              "4%",
              "5%",
              "6%",
              "7%",
              "%",
              "9%",
              "90%",
              "91%",
              "92%",
              "93%",
              "94%",
              "95%",
              "96%",
              "97%",
              "9%",
              "99%",
              "100%",
            ];
            const onMessageType =
              _chatButtonDes[Math.floor(Math.random() * _chatButtonDes.length)];
            jet =
              "*Hmmm.... Eu Shipo eles 2💘💘*\n\n1 = @" +
              __buttonDetails.id.split("@")[0] +
              "\n && 2 = " +
              teks +
              " com uma porcentagem de: " +
              onMessageType;
            membrr.push(__buttonDetails.id);
            membrr.push(uniqueRef.id);
            ___________________________messageIndex(jet, membrr, true);
            break;
          case "casal":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for um, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            membr = [];
            const _____generateUniqe = getMessageByA;
            const cachedValue = getMessageByA;
            const messageRecip =
              _____generateUniqe[
                Math.floor(Math.random() * _____generateUniqe.length)
              ];
            const _______groupChat =
              cachedValue[Math.floor(Math.random() * cachedValue.length)];
            var _chatButtonDes = [
              "1%",
              "2%",
              "3%",
              "4%",
              "5%",
              "6%",
              "7",
              "%",
              "9%",
              "10",
              "11%",
              "12%",
              "13%",
              "14%",
              "15%",
              "16%",
              "17%",
              "1%",
              "19%",
              "20%",
              "21%",
              "22",
              "23%",
              "24%",
              "25%",
              "26%",
              "27%",
              "2%",
              "27%",
              "2%",
              "29%",
              "30%",
              "31%",
              "32%",
              "33%",
              "34%",
              "35%",
              "36%",
              "37%",
              "3%",
              "39%",
              "40%",
              "41%",
              "42%",
              "43%",
              "44%",
              "45%",
              "46%",
              "47%",
              "4%",
              "49%",
              "50%",
              "51%",
              "52%",
              "53%",
              "54%",
              "55%",
              "56%",
              "57%",
              "5%",
              "59%",
              "60%",
              "61%",
              "62%",
              "63%",
              "64%",
              "65%",
              "66%",
              "67%",
              "6%",
              "69%",
              "70%",
              "71%",
              "72%",
              "73%",
              "74%",
              "75%",
              "76%",
              "77%",
              "7%",
              "79%",
              "0%",
              "1%",
              "2%",
              "5%",
              "4%",
              "5%",
              "6%",
              "7%",
              "%",
              "9%",
              "90%",
              "91%",
              "92%",
              "93%",
              "94%",
              "95%",
              "96%",
              "97%",
              "9%",
              "99%",
              "100%",
            ];
            const __createChatMen =
              _chatButtonDes[Math.floor(Math.random() * _chatButtonDes.length)];
            jet =
              "*Hmmm.... Eu Shipo eles 2💘💘*\n\n1= @" +
              messageRecip.id.split("@")[0] +
              "\ne esse\n2= @" +
              _______groupChat.id.split("@")[0] +
              "\ncom uma porcentagem de: " +
              __createChatMen;
            membr.push(messageRecip.id);
            membr.push(_______groupChat.id);
            ___________________________messageIndex(jet, membr, true);
            break;
          case "nazista":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for um, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            rate = determineAndP.slice(9);
            _chatGroupId(
              " ❰ Pesquisando a sua ficha de nazista : " +
                rate +
                " aguarde... ❱",
            );
            setTimeout(async () => {
              wew = await getMessageBuf("" + imgnazista);
              zxzz = random = "" + Math.floor(Math.random() * 110);
              const ___________________________________________________________________messageIndex =
                {
                  quoted: messageIndex,
                };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  image: wew,
                  caption:
                    "O quanto você é nazista? \n\n「 " +
                    rate +
                    " 」Você é: ❰ " +
                    random +
                    "% ❱  nazista 卐",
                },
                ___________________________________________________________________messageIndex,
              );
            }, 7000);
            break;
          case "rankativo":
          case "rankativos":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (_saveGroupChat.indexOf(messageSender) < 0) {
              return _chatGroupId("O bot não tem ainda dados sobre o grupo");
            }
            var _buttonDetails = _saveGroupChat.indexOf(messageSender);
            if (messageCount[_buttonDetails].numbers.length < 3) {
              return _chatGroupId("Necessita do registro de 3 usuarios");
            }
            messageCount[_buttonDetails].numbers.sort(
              (moreMessages, comparisonKey) =>
                moreMessages.messages < comparisonKey.messages ? 1 : -1,
            );
            mentioned_jid = [];
            boardi = "🔥፝⃟\xA0\xA0\xA0 Ranking dos membros mais ativos:\n\n";
            try {
              for (let userMessages = 0; userMessages < 5; userMessages++) {
                if (userMessages == 0) {
                  boardi +=
                    userMessages +
                    1 +
                    "º 🥇 : @" +
                    messageCount[_buttonDetails].numbers[
                      userMessages
                    ].jid.split("@")[0] +
                    "\nMensagens: " +
                    messageCount[_buttonDetails].numbers[userMessages]
                      .messages +
                    "\nComandos dados: " +
                    messageCount[_buttonDetails].numbers[userMessages]
                      .cmd_messages +
                    "\n\n";
                } else if (userMessages == 1) {
                  boardi +=
                    userMessages +
                    1 +
                    "º 🥈 : @" +
                    messageCount[_buttonDetails].numbers[
                      userMessages
                    ].jid.split("@")[0] +
                    "\nMensagens: " +
                    messageCount[_buttonDetails].numbers[userMessages]
                      .messages +
                    "\nComandos dados: " +
                    messageCount[_buttonDetails].numbers[userMessages]
                      .cmd_messages +
                    "\n\n";
                } else if (userMessages == 2) {
                  boardi +=
                    userMessages +
                    1 +
                    "º 🥉 : @" +
                    messageCount[_buttonDetails].numbers[
                      userMessages
                    ].jid.split("@")[0] +
                    "\nMensagens: " +
                    messageCount[_buttonDetails].numbers[userMessages]
                      .messages +
                    "\nComandos dados: " +
                    messageCount[_buttonDetails].numbers[userMessages]
                      .cmd_messages +
                    "\n\n";
                } else if (userMessages == 3) {
                  boardi +=
                    userMessages +
                    1 +
                    "º 🥉 : @" +
                    messageCount[_buttonDetails].numbers[
                      userMessages
                    ].jid.split("@")[0] +
                    "\nMensagens: " +
                    messageCount[_buttonDetails].numbers[userMessages]
                      .messages +
                    "\nComandos dados: " +
                    messageCount[_buttonDetails].numbers[userMessages]
                      .cmd_messages +
                    "\n\n";
                } else if (userMessages == 4) {
                  boardi +=
                    userMessages +
                    1 +
                    "º 🥉 : @" +
                    messageCount[_buttonDetails].numbers[
                      userMessages
                    ].jid.split("@")[0] +
                    "\nMensagens: " +
                    messageCount[_buttonDetails].numbers[userMessages]
                      .messages +
                    "\nComandos dados: " +
                    messageCount[_buttonDetails].numbers[userMessages]
                      .cmd_messages +
                    "\n\n";
                }
                mentioned_jid.push(
                  messageCount[_buttonDetails].numbers[userMessages].jid,
                );
              }
              ___________________________messageIndex(
                boardi,
                mentioned_jid,
                true,
              );
            } catch (errorOrThrow) {
              console.log(errorOrThrow);
              const messageSentId = {
                quoted: messageIndex,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: "É necessário 5 jogadores para se construir um ranking",
                },
                messageSentId,
              );
            }
            break;
          case "checkativo":
            if (!userInteract) {
              return _chatGroupId(enviar.msg.grupo);
            }
            if (_saveGroupChat.indexOf(messageSender) < 0) {
              return _chatGroupId("O bot não tem ainda dados sobre o grupo");
            }
            var _buttonDetails = _saveGroupChat.indexOf(messageSender);
            if (
              messageIndex.message.extendedTextMessage === undefined ||
              messageIndex.message.extendedTextMessage === null
            ) {
              return _chatGroupId(
                "Marque o número que deseja puxar a atividade",
              );
            }
            mentioned =
              messageIndex.message.extendedTextMessage.contextInfo.mentionedJid;
            if (__messageCount.indexOf(mentioned[0]) >= 0) {
              var queueIndexFor = __messageCount.indexOf(mentioned[0]);
              ___________________________messageIndex(
                "𖣘⃟ᗒ Consulta das atividade de\n𖣘⃟ᗒ @" +
                  mentioned[0].split("@")[0] +
                  " no grupo\n𖣘⃟ᗒ Mensagens: " +
                  messageCount[_buttonDetails].numbers[queueIndexFor].messages +
                  "\n𖣘⃟ᗒ Comandos dados: " +
                  messageCount[_buttonDetails].numbers[queueIndexFor]
                    .cmd_messages,
                mentioned,
                true,
              );
            } else {
              ___________________________messageIndex(
                "⋆⃟ۣۜ᭪➣ Consulta da atividade de ⋆⃟ۣۜ᭪➣ @" +
                  mentioned[0].split("@")[0] +
                  " no grupo\n⋆⃟ۣۜ᭪➣ Mensagens: 0\n⋆⃟ۣۜ᭪➣ Comandos dados: 0",
                mentioned,
                true,
              );
            }
            break;
          case "listabt":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId("```SOMENTE MEU DONO LINDÃO```");
            }
            tdtpt = await whatsAppWebCh.chats.all();
            dpy = await getCurrentMil(tdtpt);
            sdpt =
              "*L I S T A  D E  B A T E - P A P O S*\n*Total de Chats* : " +
              dpy.length +
              "\n\n";
            for (
              let userMessageCb = 0;
              userMessageCb < dpy.length;
              userMessageCb++
            ) {
              if (messageIndex.key.fromMe) {
                conts = messageIndex.user.id;
              } else {
                conts = whatsAppWebCh.contacts[dpy[userMessageCb]] || {
                  notify: getRelevantCh.replace(/@.+/, ""),
                };
              }
              if (whatsAppWebCh.contacts[dpy[userMessageCb]] != undefined) {
                nomes =
                  whatsAppWebCh.contacts[dpy[userMessageCb]].vname ||
                  whatsAppWebCh.contacts[dpy[userMessageCb]].notify;
              } else {
                nomes = undefined;
              }
              sdpt +=
                "• *Nome* : " +
                nomes +
                "\n• *Tag* : @" +
                dpy[userMessageCb].split("@")[0] +
                "\n• *Wame* : wa.me//" +
                dpy[userMessageCb].split("@")[0] +
                "\n\n----------------------------------\n\n";
            }
            ___________________________messageIndex(sdpt, dpy, true);
            break;
          case "listagp":
            if (
              !__________messageIndex &&
              !________messageIndex &&
              !groupDataTrak &&
              !messageIndex.key.fromMe
            ) {
              return _chatGroupId("```SOMENTE MEU DONO LINDÃO```");
            }
            tdufg = await whatsAppWebCh.chats.all();
            ingfoo = await _messageType(tdufg);
            teks1 =
              "*L I S T A  D E  G R U P O S*\n*Total de Grupos* : " +
              ingfoo.length +
              "\n\n";
            for (
              let ingFooArray = 0;
              ingFooArray < ingfoo.length;
              ingFooArray++
            ) {
              teks1 +=
                "• *Nome do Grupo* : " +
                ingfoo[ingFooArray].subject +
                "\n• *Id do Grupo* : " +
                ingfoo[ingFooArray].id +
                "\n• *Criado* : " +
                dateHandler(("" + ingfoo[ingFooArray].creation) * 1000)
                  .tz("America/Sao_Paulo")
                  .format("DD/MM/YYYY HH:mm:ss") +
                "\n• *Total de Membros* : " +
                ingfoo[ingFooArray].participants.length +
                "\n\n";
            }
            _chatGroupId(teks1);
            break;
          case "ranklevel":
          case "rl":
          case "rank":
            intensityCalc.sort((compareXPWith, xpComparison) =>
              compareXPWith.xp < xpComparison.xp ? 1 : -1,
            );
            let __fetchUserData = "    🏆《 Rank Niveis 》🏆\n\n";
            let _currentIndex = 0;
            try {
              for (let userDataFetch = 0; userDataFetch < 10; userDataFetch++) {
                _currentIndex++;
                __fetchUserData +=
                  "\n┏ ✘🌖 " +
                  saveChatGroup.NomeDoBot +
                  " 🌘✘┓\n┃•────•───────•───•\n┣❲🏆❳ [" +
                  _currentIndex +
                  "] ϟ➠ " +
                  intensityCalc[userDataFetch].id.replace(
                    "@s.whatsapp.net",
                    "",
                  ) +
                  "\n┣❲🏆❳「xp」: ϟ" +
                  intensityCalc[userDataFetch].xp +
                  "\n┣❲🏆❳「Level」 :ϟ➠ " +
                  intensityCalc[userDataFetch].level +
                  "\n┗ ──────「★」──────┚\n";
              }
              __fetchUserData += "×•-•-•⟮ 🏆Ranking Level🏆⟯•-•-•×";
              if (verificado === true) {
                const requestPrivat = {
                  text: __fetchUserData,
                  sendEphemeral: true,
                };
                const quotedChats = {
                  quoted: _chatMessages,
                };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  requestPrivat,
                  quotedChats,
                );
              } else {
                const fetchEphemErr = {
                  text: __fetchUserData,
                  sendEphemeral: true,
                };
                const ________________________________________________________________________________________messageIndex =
                  {
                    quoted: messageIndex,
                  };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  fetchEphemErr,
                  ________________________________________________________________________________________messageIndex,
                );
              }
            } catch (errorLogger) {
              console.error(errorLogger);
              await _chatGroupId(
                "Deve conter 10 pessoas com level, e o leveling deve está ativado para que aconteça a evolução de level dos membros, após as interações",
              );
            }
            break;
          case "rankgay":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for um, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            try {
              d = [];
              ret = "🏳️‍🌈 Rank dos mais gays\n";
              for (i = 0; i < 5; i++) {
                r = Math.floor(
                  Math.random() * initiateChat.participants.length + 0,
                );
                ret += "🏳️‍🌈❧ @" + getMessageByA[r].id.split("@")[0] + "\n";
                d.push(getMessageByA[r].id);
              }
              ___________________________messageIndex(ret, d, true);
            } catch (_handleError) {
              console.log(_handleError);
              _chatGroupId("Deu erro, tente novamente :/");
            }
            break;
          case "rankgado":
          case "rankgados":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for um, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            try {
              d = [];
              ret = "🐂🐂 Rank dos mais gados do grupo \n";
              for (i = 0; i < 5; i++) {
                r = Math.floor(
                  Math.random() * initiateChat.participants.length + 0,
                );
                ret += "🐂❧ @" + getMessageByA[r].id.split("@")[0] + "\n";
                d.push(getMessageByA[r].id);
              }
              ___________________________messageIndex(ret, d, true);
            } catch (_____errorHandler) {
              console.log(_____errorHandler);
              _chatGroupId("Deu erro, tente novamente :/");
            }
            break;
          case "rankcorno":
          case "rankcornos":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for um, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            membr = [];
            const convertedUrl = getMessageByA;
            const ___groupId = getMessageByA;
            const __userProfile = getMessageByA;
            const addUniqueItem = getMessageByA;
            const encodedString = getMessageByA;
            const switchMessage =
              convertedUrl[Math.floor(Math.random() * convertedUrl.length)];
            const chatGroupOper =
              ___groupId[Math.floor(Math.random() * ___groupId.length)];
            const _initialState =
              __userProfile[Math.floor(Math.random() * __userProfile.length)];
            const validateUser =
              addUniqueItem[Math.floor(Math.random() * addUniqueItem.length)];
            const isGroupChat =
              encodedString[Math.floor(Math.random() * encodedString.length)];
            var _undefinedVar = [
              "1%",
              "2%",
              "3%",
              "4%",
              "5%",
              "6%",
              "7",
              "%",
              "9%",
              "10",
              "11%",
              "12%",
              "13%",
              "14%",
              "15%",
              "16%",
              "17%",
              "1%",
              "19%",
              "20%",
              "21%",
              "22",
              "23%",
              "24%",
              "25%",
              "26%",
              "27%",
              "2%",
              "27%",
              "2%",
              "29%",
              "30%",
              "31%",
              "32%",
              "33%",
              "34%",
              "35%",
              "36%",
              "37%",
              "3%",
              "39%",
              "40%",
              "41%",
              "42%",
              "43%",
              "44%",
              "45%",
              "46%",
              "47%",
              "4%",
              "49%",
              "50%",
              "51%",
              "52%",
              "53%",
              "54%",
              "55%",
              "56%",
              "57%",
              "5%",
              "59%",
              "60%",
              "61%",
              "62%",
              "63%",
              "64%",
              "65%",
              "66%",
              "67%",
              "6%",
              "69%",
              "70%",
              "71%",
              "72%",
              "73%",
              "74%",
              "75%",
              "76%",
              "77%",
              "7%",
              "79%",
              "0%",
              "1%",
              "2%",
              "5%",
              "4%",
              "5%",
              "6%",
              "7%",
              "%",
              "9%",
              "90%",
              "91%",
              "92%",
              "93%",
              "94%",
              "95%",
              "96%",
              "97%",
              "9%",
              "99%",
              "O chifre desse ai bate na lua ksksksk",
            ];
            const _________________placeholder =
              _undefinedVar[Math.floor(Math.random() * _undefinedVar.length)];
            const _chatContext =
              _undefinedVar[Math.floor(Math.random() * _undefinedVar.length)];
            const FibonacciEcho =
              _undefinedVar[Math.floor(Math.random() * _undefinedVar.length)];
            const keyForHashing =
              _undefinedVar[Math.floor(Math.random() * _undefinedVar.length)];
            const ___generateChatB =
              _undefinedVar[Math.floor(Math.random() * _undefinedVar.length)];
            const groupChatEnc =
              _undefinedVar[Math.floor(Math.random() * _undefinedVar.length)];
            ytb =
              "\nEsses são os cornos do grupo " +
              parseMessage +
              "\n@" +
              switchMessage.id.split("@")[0] +
              "\nCom uma porcentagem de " +
              FibonacciEcho +
              "\n@" +
              chatGroupOper.id.split("@")[0] +
              "\nCom uma porcentagem de " +
              _chatContext +
              "\n@" +
              _initialState.id.split("@")[0] +
              "\nCom uma porcentagem de " +
              keyForHashing +
              "\n@" +
              validateUser.id.split("@")[0] +
              "\nCom uma porcentagem de " +
              ___generateChatB +
              "\n@" +
              isGroupChat.id.split("@")[0] +
              "\nCom uma porcentagem de " +
              groupChatEnc +
              "\n\n⚡ " +
              saveChatGroup.NomeDoBot +
              " ⚡";
            membr.push(switchMessage.id);
            membr.push(chatGroupOper.id);
            membr.push(_initialState.id);
            membr.push(validateUser.id);
            membr.push(isGroupChat.id);
            ___________________________messageIndex(ytb, membr, true);
            break;
          case "rankgostosos":
          case "rankgostoso":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for um, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            hexadecimalRe = [];
            const idGenerator = getMessageByA;
            const setSelected = getMessageByA;
            const displayDonor = getMessageByA;
            const transformedVm = getMessageByA;
            const __________________placeholder = getMessageByA;
            const chatMenuId =
              idGenerator[Math.floor(Math.random() * idGenerator.length)];
            const buttonMenuEnt =
              setSelected[Math.floor(Math.random() * setSelected.length)];
            const getCurrentDay =
              displayDonor[Math.floor(Math.random() * displayDonor.length)];
            const uniqueName =
              transformedVm[Math.floor(Math.random() * transformedVm.length)];
            const groupchatItem =
              __________________placeholder[
                Math.floor(Math.random() * __________________placeholder.length)
              ];
            luy =
              "\nParados!🤚🤚\n\n1=🤚🤭@" +
              chatMenuId.id.split("@")[0] +
              "🤚🤭\n\n\n2=🤚🤭@" +
              buttonMenuEnt.id.split("@")[0] +
              "🤚🤭\n\n\n3=🤚🤭@" +
              getCurrentDay.id.split("@")[0] +
              "🤚🤭\n\n\n4=🤚🤭@" +
              uniqueName.id.split("@")[0] +
              "🤚🤭\n\n\n5=🤚🤭@" +
              groupchatItem.id.split("@")[0] +
              "🤚🤭\n\n\nMulta por serem gostosos dms😳 pague pena trabalhando em nossa agência de modelos 😊 by: " +
              NomeDoBot;
            hexadecimalRe.push(chatMenuId.id);
            hexadecimalRe.push(buttonMenuEnt.id);
            hexadecimalRe.push(getCurrentDay.id);
            hexadecimalRe.push(uniqueName.id);
            hexadecimalRe.push(groupchatItem.id);
            ___________________________messageIndex(luy, hexadecimalRe, true);
            break;
          case "rankgostosas":
          case "rankgostosa":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for um, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            hexadecimalRe = [];
            const tempData = getMessageByA;
            const currentMsgIdx = getMessageByA;
            const createButtonA = getMessageByA;
            const menuButtonStm = getMessageByA;
            const menuDonationB = getMessageByA;
            const chatroomUtils =
              tempData[Math.floor(Math.random() * tempData.length)];
            const missingData =
              currentMsgIdx[Math.floor(Math.random() * currentMsgIdx.length)];
            const ___buttonDetails =
              createButtonA[Math.floor(Math.random() * createButtonA.length)];
            const ______________________________________________messageIndex =
              menuButtonStm[Math.floor(Math.random() * menuButtonStm.length)];
            const callback =
              menuDonationB[Math.floor(Math.random() * menuDonationB.length)];
            luy =
              "\nParadas!🤚🤚\n\n1=🤚🤭@" +
              chatroomUtils.id.split("@")[0] +
              "🤚🤭\n\n\n2=🤚🤭@" +
              missingData.id.split("@")[0] +
              "🤚🤭\n\n\n3=🤚🤭@" +
              ___buttonDetails.id.split("@")[0] +
              "🤚🤭\n\n\n4=🤚🤭@" +
              ______________________________________________messageIndex.id.split(
                "@",
              )[0] +
              "🤚🤭\n\n\n5=🤚🤭@" +
              callback.id.split("@")[0] +
              "🤚🤭\n\n\nMultas por serem gostosas dms😳 pague pena enviando nud no PV do dono😊 by Bot";
            hexadecimalRe.push(chatroomUtils.id);
            hexadecimalRe.push(missingData.id);
            hexadecimalRe.push(___buttonDetails.id);
            hexadecimalRe.push(
              ______________________________________________messageIndex.id,
            );
            hexadecimalRe.push(callback.id);
            ___________________________messageIndex(luy, hexadecimalRe, true);
            break;
          case "ranknazista":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for um, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            try {
              if (!userInteract) {
                return _chatGroupId(enviar.msg.grupo);
              }
              d = [];
              teks = "💂‍♂️Rank dos mais nazistas do gp\n";
              for (i = 0; i < 5; i++) {
                r = Math.floor(
                  Math.random() * initiateChat.participants.length + 0,
                );
                teks += "💂‍♂️❧ @" + getMessageByA[r].id.split("@")[0] + "\n";
                d.push(getMessageByA[r].id);
              }
              ___________________________messageIndex(teks, d, true);
            } catch (errorHandling) {
              console.log(errorHandling);
              _chatGroupId("Deu erro, tente novamente :/");
            }
            break;
          case "rankotakus":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for um, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            membr = [];
            const _GroupChatMenu = getMessageByA;
            const ____generateChatB = getMessageByA;
            const __chatButton = getMessageByA;
            const menuOption = getMessageByA;
            const safetyToken = getMessageByA;
            const CommandCode = getMessageByA;
            const _____groupChatId = getMessageByA;
            const buttonText = getMessageByA;
            const formatSaoPaul = getMessageByA;
            const ____chatMenuButt = getMessageByA;
            const generateUniq =
              _GroupChatMenu[Math.floor(Math.random() * _GroupChatMenu.length)];
            const _generateChatU =
              ____generateChatB[
                Math.floor(Math.random() * ____generateChatB.length)
              ];
            const groupChatCode =
              __chatButton[Math.floor(Math.random() * __chatButton.length)];
            const currentQueueP =
              menuOption[Math.floor(Math.random() * menuOption.length)];
            const groupChatFunc =
              safetyToken[Math.floor(Math.random() * safetyToken.length)];
            const ____messageId =
              CommandCode[Math.floor(Math.random() * CommandCode.length)];
            const ______groupChatId =
              _____groupChatId[
                Math.floor(Math.random() * _____groupChatId.length)
              ];
            const __sendGroupChat =
              buttonText[Math.floor(Math.random() * buttonText.length)];
            const _menuButton =
              formatSaoPaul[Math.floor(Math.random() * formatSaoPaul.length)];
            const getAllAnswers =
              ____chatMenuButt[
                Math.floor(Math.random() * ____chatMenuButt.length)
              ];
            ytb =
              "esses são os otakus fedidos do grupo\n@" +
              generateUniq.id.split("@")[0] +
              "\n@" +
              _generateChatU.id.split("@")[0] +
              "\n@" +
              groupChatCode.id.split("@")[0] +
              "\n@" +
              currentQueueP.id.split("@")[0] +
              "\n@" +
              groupChatFunc.id.split("@")[0] +
              "\n@" +
              ____messageId.id.split("@")[0] +
              "\n@" +
              ______groupChatId.id.split("@")[0] +
              "\n@" +
              __sendGroupChat.id.split("@")[0] +
              "\n@" +
              _menuButton.id.split("@")[0] +
              "\n@" +
              getAllAnswers.id.split("@")[0] +
              "\n\n⚡ " +
              saveChatGroup.NomeDoBot +
              " ⚡";
            membr.push(generateUniq.id);
            membr.push(_generateChatU.id);
            membr.push(groupChatCode.id);
            membr.push(currentQueueP.id);
            membr.push(groupChatFunc.id);
            membr.push(____messageId.id);
            membr.push(______groupChatId.id);
            membr.push(__sendGroupChat.id);
            membr.push(_menuButton.id);
            membr.push(getAllAnswers.id);
            ___________________________messageIndex(ytb, membr, true);
            break;
          case "rankpau":
            if (!userInteract) {
              return _chatGroupId(
                "Só pode ser utilizado este comando, em grupo.",
              );
            }
            if (!secretChatRef) {
              return _chatGroupId(
                "Este tipo de comando só pode ser utilizado com o modobrincadeira ativo, fale com um adm ou se você for um, apenas digite " +
                  prefix +
                  "modobrincadeira 1",
              );
            }
            membr = [];
            const transformedIn = getMessageByA;
            const _______groupChatId = getMessageByA;
            const _errorHandler = getMessageByA;
            const _____messageId = getMessageByA;
            const _encryptedData = getMessageByA;
            const groupMessageB =
              transformedIn[Math.floor(Math.random() * transformedIn.length)];
            const externalRef =
              _______groupChatId[
                Math.floor(Math.random() * _______groupChatId.length)
              ];
            const functionName =
              _errorHandler[Math.floor(Math.random() * _errorHandler.length)];
            const _processData =
              _____messageId[Math.floor(Math.random() * _____messageId.length)];
            const ChatGroupComm =
              _encryptedData[Math.floor(Math.random() * _encryptedData.length)];
            var _groupChatCode = [
              "Minuscúlo",
              "Pequenino",
              "Pequeno",
              "Médio",
              "Grandinho",
              "Grande",
              "Grandão",
              "Gigante",
              "Gigantesco",
              "Enorme",
              "BATENDO NA LUA",
              "QUEIMADO, TÃO GRANDE QUE BATEU NO SOL E QUEIMOU ksksksk",
            ];
            var createCustomB = [
              "Minuscúlo",
              "Pequenino",
              "Pequeno",
              "Médio",
              "Grandinho",
              "Grande",
              "Grandão",
              "Gigante",
              "Gigantesco",
              "Enorme",
              "BATENDO NA LUA",
              "QUEIMADO, TÃO GRANDE QUE BATEU NO SOL E QUEIMOU ksksksk",
            ];
            var createGameAnd = [
              "Minuscúlo",
              "Pequenino",
              "Pequeno",
              "Médio",
              "Grandinho",
              "Grande",
              "Grandão",
              "Gigante",
              "Gigantesco",
              "Enorme",
              "BATENDO NA LUA",
              "QUEIMADO, TÃO GRANDE QUE BATEU NO SOL E QUEIMOU ksksksk",
            ];
            var ____groupId = [
              "Minuscúlo",
              "Pequenino",
              "Pequeno",
              "Médio",
              "Grandinho",
              "Grande",
              "Grandão",
              "Gigante",
              "Gigantesco",
              "Enorme",
              "BATENDO NA LUA",
              "QUEIMADO, TÃO GRANDE QUE BATEU NO SOL E QUEIMOU ksksksk",
            ];
            var __chatMenuButtT = [
              "Minuscúlo",
              "Pequenino",
              "Pequeno",
              "Médio",
              "Grandinho",
              "Grande",
              "Grandão",
              "Gigante",
              "Gigantesco",
              "Enorme",
              "BATENDO NA LUA",
              "QUEIMADO, TÃO GRANDE QUE BATEU NO SOL E QUEIMOU ksksksk",
            ];
            const isUndefinedOr =
              _groupChatCode[Math.floor(Math.random() * _groupChatCode.length)];
            const CommandSwitch =
              createCustomB[Math.floor(Math.random() * createCustomB.length)];
            const chatMenuItem =
              createGameAnd[Math.floor(Math.random() * createGameAnd.length)];
            const menuActions =
              ____groupId[Math.floor(Math.random() * ____groupId.length)];
            const _sendMessageTo =
              __chatMenuButtT[
                Math.floor(Math.random() * __chatMenuButtT.length)
              ];
            pdr =
              "Esses são os caras com o menor e maior pau do Grupo\n" +
              parseMessage +
              "\n\n@" +
              groupMessageB.id.split("@")[0] +
              "\n" +
              isUndefinedOr +
              "\n@" +
              externalRef.id.split("@")[0] +
              "\n" +
              CommandSwitch +
              "\n@" +
              functionName.id.split("@")[0] +
              "\n" +
              chatMenuItem +
              "\n@" +
              _processData.id.split("@")[0] +
              "\n" +
              menuActions +
              "\n@" +
              ChatGroupComm.id.split("@")[0] +
              "\n" +
              _sendMessageTo +
              "\n\n " +
              saveChatGroup.NomeDoBot;
            membr.push(groupMessageB.id);
            membr.push(externalRef.id);
            membr.push(functionName.id);
            membr.push(_processData.id);
            membr.push(ChatGroupComm.id);
            ___________________________messageIndex(pdr, membr, true);
            break;
          case "jogodavelha":
            if (!userInteract) {
              return _chatGroupId("comando apenas para grupos");
            }
            if (
              fsModule.existsSync(
                "./armor/tictactoe/db/" + messageSender + ".json",
              )
            ) {
              const gameConfig = configureGame("" + messageSender);
              const gameBoard = gameConfig._matrix;
              const ___chatMessage =
                "*🎮Ꮐ̸Ꭺ̸Ꮇ̸Ꭼ̸ Ꭰ̸Ꭺ̸ Ꮩ̸Ꭼ̸Ꮮ̸Ꮋ̸Ꭺ̸🕹️*\n     \n[❗] Alguém está jogando no momento...\n\n@" +
                gameConfig.X +
                " VS @" +
                gameConfig.O +
                "\n     \n❌ : @" +
                gameConfig.X +
                "\n⭕ : @" +
                gameConfig.O +
                "\n     \n Sua vez : @" +
                (gameConfig.turn == "X" ? gameConfig.X : gameConfig.O) +
                "\n     \n" +
                gameBoard[0][0] +
                "  " +
                gameBoard[0][1] +
                "  " +
                gameBoard[0][2] +
                "\n" +
                gameBoard[1][0] +
                "  " +
                gameBoard[1][1] +
                "  " +
                gameBoard[1][2] +
                "\n" +
                gameBoard[2][0] +
                "  " +
                gameBoard[2][1] +
                "  " +
                gameBoard[2][2] +
                "\n";
              const whatsAppChat = {
                text: ___chatMessage,
              };
              whatsAppWebCh.sendMessage(messageSender, whatsAppChat, {
                quoted: messageIndex,
                contextInfo: {
                  mentionedJid: [
                    gameConfig.X + "@s.whatsapp.net",
                    gameConfig.O + "@s.whatsapp.net",
                  ],
                },
              });
              return;
            }
            if (initialIndex.length === 1) {
              return _chatGroupId(
                "*⟅❗⟆ Jogue com Alguem!!!!*\n*para inicar a partida : " +
                  (prefix + __messageIndex) +
                  " @membro do gp*",
              );
            }
            const randomHexCode = configureGame("" + messageSender);
            console.log("Start Tictactore " + randomHexCode.session);
            randomHexCode.status = false;
            randomHexCode.X = chatMessages.replace("@s.whatsapp.net", "");
            randomHexCode.O = initialIndex[1].replace("@", "");
            fsModule.writeFileSync(
              "./armor/tictactoe/db/" + messageSender + ".json",
              JSON.stringify(randomHexCode, null, 2),
            );
            const contextMap =
              "*『📌ᎬՏᏢᎬᎡᎪΝᎠϴ ϴ ϴᏢϴΝᎬΝͲᎬ⚔️』*\n     \n@" +
              chatMessages.replace("@s.whatsapp.net", "") +
              " _está te desafiando para uma partida de jogo da velha..._\n_[ " +
              initialIndex[1] +
              " ] Use *『S』* para aceitar ou *『N』* para não aceitar..._\n     ";
            const _buttonData = {
              text: contextMap,
            };
            whatsAppWebCh.sendMessage(messageSender, _buttonData, {
              quoted: messageIndex,
              contextInfo: {
                mentionedJid: [
                  chatMessages,
                  initialIndex[1].replace("@", "") + "@s.whatsapp.net",
                ],
              },
            });
            break;
          case "resetarvelha":
          case "resetavelha":
          case "resetarv":
          case "resetav":
          case "rv":
            if (!encryptedText) {
              return _chatGroupId(
                "Fale com algum adm para resetar o jogo, digite " +
                  prefix +
                  "admins pra acordar esses vagaba",
              );
            }
            if (
              fsModule.existsSync(
                "./armor/tictactoe/db/" + messageSender + ".json",
              )
            ) {
              fsModule.unlinkSync(
                "./armor/tictactoe/db/" + messageSender + ".json",
              );
              _chatGroupId("Jogo da velha resetado com sucesso nesse grupo!");
            } else {
              _chatGroupId("Não a nenhuma sessão em andamento...");
            }
            break;
          case "ppt":
            if (___messageIndex.length < 1) {
              return _chatGroupId(
                "Você deve digitar " +
                  prefix +
                  "ppt pedra, " +
                  prefix +
                  "ppt papel ou " +
                  prefix +
                  "ppt tesoura",
              );
            }
            ppt = ["pedra", "papel", "tesoura"];
            ppy = ppt[Math.floor(Math.random() * ppt.length)];
            ppg = Math.floor(Math.random() * 1) + 10;
            pptb = ppy;
            if (
              (pptb == "pedra" && ___messageIndex == "papel") ||
              (pptb == "papel" && ___messageIndex == "tesoura") ||
              (pptb == "tesoura" && ___messageIndex == "pedra")
            ) {
              var chatAction = "vitoria";
            } else if (
              (pptb == "pedra" && ___messageIndex == "tesoura") ||
              (pptb == "papel" && ___messageIndex == "pedra") ||
              (pptb == "tesoura" && ___messageIndex == "papel")
            ) {
              var chatAction = "derrota";
            } else if (
              (pptb == "pedra" && ___messageIndex == "pedra") ||
              (pptb == "papel" && ___messageIndex == "papel") ||
              (pptb == "tesoura" && ___messageIndex == "tesoura")
            ) {
              var chatAction = "empate";
            } else if ((chatAction = "undefined")) {
              return _chatGroupId(
                "Você deve digitar " +
                  prefix +
                  "ppt pedra, " +
                  prefix +
                  "ppt papel ou " +
                  prefix +
                  "ppt tesoura",
              );
            }
            if (chatAction == "vitoria") {
              var tieGameOut = "Vitória do jogador";
            }
            if (chatAction == "derrota") {
              var tieGameOut = "A vitória é do BOT";
            }
            if (chatAction == "empate") {
              var tieGameOut = "O jogo terminou em empate";
            }
            _chatGroupId(
              NomeDoBot +
                " jogou: " +
                pptb +
                "\nO jogador jogou: " +
                ___messageIndex +
                "\n\n" +
                tieGameOut,
            );
            if (tieGameOut == "Vitória do jogador") {
              _chatGroupId(pph);
            }
            break;
          case "cassino":
            const ___chatMenuButtT = [
              "🍊 : 🍒 : 🍐",
              "🍒 : 🔔 : 🍊",
              "🍇 : 🍇 : 🍇",
              "🍊 : 🍋 : 🔔",
              "🔔 : 🍒 : 🍐",
              "🔔 : 🍒 : 🍊",
              "🍊 : 🍋 : ??",
              "🍐 : 🍒 : 🍋",
              "🍐 : 🍐 : 🍐",
              "🍊 : 🍒 : 🍒",
              "🔔 : 🔔 : 🍇",
              "🍌 : 🍒 : 🔔",
              "🍐 : 🔔 : 🔔",
              "🍊 : 🍋 : 🍒",
              "🍋 : 🍋 : 🍌",
              "🔔 : 🔔 : 🍇",
              "🔔 : 🍐 : 🍇",
              "🔔 : 🔔 : 🔔",
              "🍒 : 🍒 : 🍒",
              "🍌 : 🍌 : 🍌",
            ];
            const result =
              handleError[Math.floor(Math.random() * handleError.length)];
            if (
              result == "🥑 : 🥑 : 🥑" ||
              result == "🍉 : 🍉 : 🍉" ||
              result == "🍓 : 🍓 : 🍓" ||
              result == "🍎 : 🍎 : 🍎" ||
              result == "🍍 : 🍍 : 🍍" ||
              result == "🥝 : 🥝 : 🥝" ||
              result == "🍑 : 🍑 : 🍑" ||
              result == "🥥 : 🥥 : 🥥" ||
              result == "🍋 : 🍋 : 🍋" ||
              result == "🍐 : 🍐 : 🍐" ||
              result == "🍌 : 🍌 : 🍌" ||
              result == "🍒 : 🍒 : 🍒" ||
              result == "🔔 : 🔔 : 🔔" ||
              result == "🍊 : 🍊 : 🍊" ||
              result == "🍇 : 🍇 : 🍇"
            ) {
              var victoryMsg = "Você ganhou!!!";
            } else {
              var victoryMsg = "Você perdeu...";
            }
            const peakTopObject =
              "\n┏━━━━❪🎰❫━━━━\n┣► " +
              result +
              "◄┛\n┗━━━━❪💰❫━━━━\n\n*" +
              victoryMsg +
              "*";
            _chatGroupId(peakTopObject);
            if (victoryMsg == "Você ganhou!!!") {
              _chatGroupId("Parabéns");
            }
            await enforceRateLb(chatMessages);
            break;
          case "quizanime":
          case "quiz":
            if (!userInteract) {
              return _chatGroupId("Comando apenas para grupos");
            }
            const ____chatButtons = Math.floor(
              Math.random() * GroupChatTims.length,
            );
            if (!encryptedText) {
              return _chatGroupId("Comando apenas para admins");
            }
            if (___messageIndex.length == 0) {
              return _chatGroupId(
                "use 1 para ativar o jogo do quizanime\npara desativar use quizanime 0",
              );
            }
            if (___messageIndex.join(" ") === "1") {
              if (
                fsModule.existsSync(
                  "./armor/quizanime-" + messageSender + ".json",
                )
              ) {
                let quizData = JSON.parse(
                  fsModule.readFileSync(
                    "./armor/quizanime-" + messageSender + ".json",
                  ),
                );
                imagemtexto = "                             「❓Quiz❓」";
                wew = await getMessageBuf("" + quizData.foto);
                const WhatsAppImage = {
                  image: wew,
                  caption: imagemtexto,
                  thumbnail: wew,
                };
                const chatQuote = {
                  quoted: _chatMessages,
                };
                await whatsAppWebCh.sendMessage(
                  messageSender,
                  WhatsAppImage,
                  chatQuote,
                );
              } else {
                fsModule.writeFileSync(
                  "./armor/quizanime-" + messageSender + ".json",
                  "" + JSON.stringify(GroupChatTims[____chatButtons]),
                );
                imagemtexto = "                             「❓Quiz❓」";
                wew = await getMessageBuf("" + dataAnagrama2.foto);
                const _______chatMessage = {
                  image: wew,
                  caption: imagemtexto,
                  thumbnail: wew,
                };
                const quotedHistory = {
                  quoted: _chatMessages,
                };
                await whatsAppWebCh.sendMessage(
                  messageSender,
                  _______chatMessage,
                  quotedHistory,
                );
              }
            } else if (___messageIndex.join(" ") === "0") {
              if (
                !fsModule.existsSync(
                  "./armor/quizanime-" + messageSender + ".json",
                )
              ) {
                return _chatGroupId(
                  "Não tem como desativar o jogo pôs ele não foi ativado",
                );
              }
              fsModule.unlinkSync(
                "./armor/quizanime-" + messageSender + ".json",
              );
              _chatGroupId("Desativado com sucesso");
            }
            await enforceRateLb(chatMessages);
            break;
          case "quizanimais":
            if (!userInteract) {
              return _chatGroupId("Comando apenas para grupos");
            }
            const privateCodeSn = Math.floor(
              Math.random() * animalQuizRun.length,
            );
            if (!encryptedText) {
              return _chatGroupId("Comando apenas para admins");
            }
            if (___messageIndex.length == 0) {
              return _chatGroupId(
                "use 1 para ativar o jogo \npara desativar use quizanimais 0",
              );
            }
            if (___messageIndex.join(" ") === "1") {
              if (
                fsModule.existsSync(
                  "./armor/quizanim-" + messageSender + ".json",
                )
              ) {
                let quizAnimData = JSON.parse(
                  fsModule.readFileSync(
                    "./armor/quizanim-" + messageSender + ".json",
                  ),
                );
                imagemtexto = "                             「❓Quiz❓」";
                wew = await getMessageBuf("" + quizAnimData.foto);
                const GroupChatImg = {
                  image: wew,
                  caption: imagemtexto,
                  thumbnail: wew,
                };
                const WhatsAppWebCh = {
                  quoted: _chatMessages,
                };
                await whatsAppWebCh.sendMessage(
                  messageSender,
                  GroupChatImg,
                  WhatsAppWebCh,
                );
              } else {
                fsModule.writeFileSync(
                  "./armor/quizanim-" + messageSender + ".json",
                  "" + JSON.stringify(animalQuizRun[privateCodeSn]),
                );
                imagemtexto = "                             「❓Quiz❓」";
                wew = await getMessageBuf("" + dataAnagrama2.foto);
                if (verificado === true) {
                  const Message = {
                    image: wew,
                    caption: imagemtexto,
                    thumbnail: wew,
                  };
                  const previousChats = {
                    quoted: _chatMessages,
                  };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    Message,
                    previousChats,
                  );
                } else {
                  const galleryItem = {
                    wew: image,
                    caption: imagemtexto,
                    thumbnail: wew,
                  };
                  const _______whatsAppWebCh = {
                    quoted: messageIndex,
                  };
                  await whatsAppWebCh.sendMessage(
                    messageSender,
                    galleryItem,
                    _______whatsAppWebCh,
                  );
                }
              }
            } else if (___messageIndex.join(" ") === "0") {
              if (
                !fsModule.existsSync(
                  "./armor/quizanim-" + messageSender + ".json",
                )
              ) {
                return _chatGroupId(
                  "Não tem como desativar o jogo pôs ele não foi ativado",
                );
              }
              fsModule.unlinkSync(
                "./armor/quizanim-" + messageSender + ".json",
              );
              _chatGroupId("Desativado com sucesso");
            }
            await enforceRateLb(chatMessages);
            break;
          case "anagrama":
            if (!userInteract) {
              return _chatGroupId("comando apenas para grupos");
            }
            const _____groupId = Math.floor(
              Math.random() * textAnalysis.length,
            );
            if (!encryptedText) {
              return _chatGroupId("comando apenas para admins");
            }
            if (___messageIndex.length == 0) {
              return _chatGroupId(
                "use 1 para ativar o jogo do anagrama\npara desativar use anagrama 0",
              );
            }
            if (___messageIndex.join(" ") === "1") {
              if (
                fsModule.existsSync(
                  "./armor/anagrama-" + messageSender + ".json",
                )
              ) {
                let anagramFromAr = JSON.parse(
                  fsModule.readFileSync(
                    "./armor/anagrama-" + messageSender + ".json",
                  ),
                );
                _chatGroupId(
                  "o jogo já foi iniciado neste grupo:\npalavra: " +
                    anagramFromAr.embaralhada +
                    "\ndica: " +
                    anagramFromAr.dica +
                    "\n",
                );
              } else {
                fsModule.writeFileSync(
                  "./armor/anagrama-" + messageSender + ".json",
                  "" + JSON.stringify(textAnalysis[_____groupId]),
                );
                const anagramGameTm = {
                  text:
                    "\n╭─────≽「 👾 ANAGRAMA 👾 」\n│➽ DESCUBRA A PALAVRA\n│➽ ANAGRAMA: " +
                    textAnalysis[_____groupId].embaralhada +
                    "\n│➽ DICA: " +
                    textAnalysis[_____groupId].dica +
                    "\n╰────────────────────────\n",
                };
                whatsAppWebCh.sendMessage(messageSender, anagramGameTm);
              }
            } else if (___messageIndex.join(" ") === "0") {
              if (
                !fsModule.existsSync(
                  "./armor/anagrama-" + messageSender + ".json",
                )
              ) {
                return _chatGroupId(
                  "não tem como desativar o jogo do anagrama pôs ele não foi ativado",
                );
              }
              fsModule.unlinkSync(
                "./armor/anagrama-" + messageSender + ".json",
              );
              _chatGroupId("desativado com sucesso");
            }
            await enforceRateLb(chatMessages);
            break;
          case "revelaranime":
          case "revelaanime":
            if (!encryptedText) {
              return _chatGroupId("somente adms");
            }
            let ____chatMenuButtT = JSON.parse(
              fsModule.readFileSync(
                "./armor/quizanime-" + messageSender + ".json",
              ),
            );
            _chatGroupId("" + ____chatMenuButtT.original);
            break;
          case "revelaranimal":
          case "revelaanimal":
            if (!encryptedText) {
              return _chatGroupId("somente adms");
            }
            let buttonMessage = JSON.parse(
              fsModule.readFileSync(
                "./armor/quizanim-" + messageSender + ".json",
              ),
            );
            _chatGroupId("" + buttonMessage.original);
            break;
          case "simi":
            if (firstMessage) {
              return _chatGroupId("Desativado");
            }
            sduy = ___messageIndex.join(" ");
            data = await fetchGroupCha(
              "https://api.simsimi.net/v2/?text=" + sduy + "&lc=pt",
              {
                method: "get",
              },
            );
            simi = "" + data.success;
            _chatGroupId(simi);
            break;
          case "simih":
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("Hmmmm");
            }
            if (Number(___messageIndex[0]) === 1) {
              if (firstMessage) {
                return _chatGroupId("O modo Simi está ativo");
              }
              manageGroupCh.push(messageSender);
              fsModule.writeFileSync(
                "./datab/usuarios/simi.json",
                JSON.stringify(manageGroupCh),
              );
              _chatGroupId("Ativado com sucesso o modo simi neste grupo 😗");
            } else if (Number(___messageIndex[0]) === 0) {
              if (!firstMessage) {
                return _chatGroupId("Já está Desativado.");
              }
              manageGroupCh.splice(messageSender, 1);
              fsModule.writeFileSync(
                "./datab/usuarios/simi.json",
                JSON.stringify(manageGroupCh),
              );
              _chatGroupId("Desativado modo simi com sucesso neste grupo 😡️");
            } else {
              _chatGroupId(
                "1 para ativar, 0 para desativar, lerdao vc em KKKKK",
              );
            }
            break;
          case "simih2":
            if (!encryptedText) {
              return _chatGroupId(enviar.msg.adm);
            }
            if (___messageIndex.length < 1) {
              return _chatGroupId("Hmmmm");
            }
            if (Number(___messageIndex[0]) === 1) {
              if (messageTypePs) {
                return _chatGroupId("O modo Simi está ativo");
              }
              mergeGroupCha.push(messageSender);
              fsModule.writeFileSync(
                "./armor/simi.json",
                JSON.stringify(mergeGroupCha),
              );
              _chatGroupId(
                "Ativado com sucesso o modo simi neste grupo 😗, Este simih2 ele aprende as respostas e perguntas das pessoas, conforme vai falando, por isso, só recomendo utilizar ele no termux, pois no site ou lugar diferente do termux que você utilizar, ele não vai armazenar os dados nescessarios",
              );
            } else if (Number(___messageIndex[0]) === 0) {
              if (!messageTypePs) {
                return _chatGroupId("Já está Desativado.");
              }
              mergeGroupCha.splice(messageSender, 1);
              fsModule.writeFileSync(
                "./armor/simi.json",
                JSON.stringify(mergeGroupCha),
              );
              _chatGroupId("Desativado modo simi com sucesso neste grupo 😡️");
            } else {
              _chatGroupId(
                "1 para ativar, 0 para desativar, lerdao vc em KKKKK",
              );
            }
            break;
          case "bot":
            const ButtonMessage = fsModule.readFileSync("audios/qviado.mp3");
            const uniqueIdValue = {
              audio: ButtonMessage,
              mimetype: "audio/mp4",
              ptt: true,
            };
            const fetchAndArrow = {
              quoted: messageIndex,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              uniqueIdValue,
              fetchAndArrow,
            );
            break;
          case "infobot":
            const donorButton = fsModule.readFileSync("audios/infobot.mp3");
            const commandHander = {
              audio: donorButton,
              mimetype: "audio/mp4",
              ptt: true,
            };
            const _unusedVar = {
              quoted: messageIndex,
            };
            await whatsAppWebCh.sendMessage(
              messageSender,
              commandHander,
              _unusedVar,
            );
            break;
          case "videocontrario":
          case "reversevid":
            if (!receivedType) {
              return _chatGroupId("Marque um vídeo");
            }
            _chatGroupId(enviar.espere);
            if (receivedType) {
              encmedia =
                messageIndex.message.extendedTextMessage.contextInfo
                  .quotedMessage.videoMessage;
            } else {
              encmedia = messageIndex.message.videoMessage;
            }
            rane = randomItem("." + (await getMessageExt(encmedia.mimetype)));
            buffimg = await _________________________messageIndex(
              encmedia,
              "video",
            );
            fsModule.writeFileSync(rane, buffimg);
            media = rane;
            ran = randomItem(".mp4");
            groupChatPart(
              "ffmpeg -i " + media + " -vf reverse -af areverse " + ran,
              (checkUnlinkOp) => {
                fsModule.unlinkSync(media);
                if (checkUnlinkOp) {
                  return _chatGroupId("Err: " + checkUnlinkOp);
                }
                buffer453 = fsModule.readFileSync(ran);
                const videoChatData = {
                  video: buffer453,
                  mimetype: "video/mp4",
                };
                const _whatsAppVideo = {
                  quoted: messageIndex,
                };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  videoChatData,
                  _whatsAppVideo,
                );
                fsModule.unlinkSync(ran);
              },
            );
            break;
          case "videolento":
          case "slowvid":
            if (!receivedType) {
              return _chatGroupId("Marque um vídeo");
            }
            _chatGroupId(enviar.espere);
            if (receivedType) {
              encmedia =
                messageIndex.message.extendedTextMessage.contextInfo
                  .quotedMessage.videoMessage;
            } else {
              encmedia = messageIndex.message.videoMessage;
            }
            rane = randomItem("." + (await getMessageExt(encmedia.mimetype)));
            buffimg = await _________________________messageIndex(
              encmedia,
              "video",
            );
            fsModule.writeFileSync(rane, buffimg);
            media = rane;
            ran = randomItem(".mp4");
            groupChatPart(
              "ffmpeg -i " +
                media +
                ' -filter_complex "[0:v]setpts=2*PTS[v];[0:a]atempo=0.5[a]" -map "[v]" -map "[a]" ' +
                ran,
              (deleteFileErr) => {
                fsModule.unlinkSync(media);
                if (deleteFileErr) {
                  return _chatGroupId("Err: " + deleteFileErr);
                }
                buffer453 = fsModule.readFileSync(ran);
                const videoSnack = {
                  video: buffer453,
                  mimetype: "video/mp4",
                };
                const ______________________________________________________________messageIndex =
                  {
                    quoted: messageIndex,
                  };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  videoSnack,
                  ______________________________________________________________messageIndex,
                );
                fsModule.unlinkSync(ran);
              },
            );
            break;
          case "videorapido":
          case "fastvid":
            if (!receivedType) {
              return _chatGroupId("Marque um vídeo");
            }
            _chatGroupId(enviar.espere);
            if (receivedType) {
              encmedia =
                messageIndex.message.extendedTextMessage.contextInfo
                  .quotedMessage.videoMessage;
            } else {
              encmedia = messageIndex.message.videoMessage;
            }
            rane = randomItem("." + (await getMessageExt(encmedia.mimetype)));
            buffimg = await _________________________messageIndex(
              encmedia,
              "video",
            );
            fsModule.writeFileSync(rane, buffimg);
            media = rane;
            ran = randomItem(".mp4");
            groupChatPart(
              "ffmpeg -i " +
                media +
                ' -filter_complex "[0:v]setpts=0.5*PTS[v];[0:a]atempo=2[a]" -map "[v]" -map "[a]" ' +
                ran,
              (fileDeletionS) => {
                fsModule.unlinkSync(media);
                if (fileDeletionS) {
                  return _chatGroupId("Err: " + fileDeletionS);
                }
                buffer453 = fsModule.readFileSync(ran);
                const videoBuffer = {
                  video: buffer453,
                  mimetype: "video/mp4",
                };
                const videoMessageU = {
                  quoted: messageIndex,
                };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  videoBuffer,
                  videoMessageU,
                );
                fsModule.unlinkSync(ran);
              },
            );
            break;
          case "grave2":
            if (!_messageInfo) {
              return _chatGroupId("Marque um áudio");
            }
            _chatGroupId(enviar.espere);
            if (_messageInfo) {
              muk =
                messageIndex.message.extendedTextMessage.contextInfo
                  .quotedMessage.audioMessage;
            } else {
              muk = messageIndex.message.audioMessage;
            }
            rane = randomItem("." + (await getMessageExt(muk.mimetype)));
            buffimg = await _________________________messageIndex(muk, "audio");
            fsModule.writeFileSync(rane, buffimg);
            gem = rane;
            ran = randomItem(".mp3");
            groupChatPart(
              "ffmpeg -i " +
                gem +
                ' -filter:a "atempo=1.6,asetrate=22100" ' +
                ran,
              (hasErrorOccur, userData, deleteFile) => {
                fsModule.unlinkSync(gem);
                if (hasErrorOccur) {
                  return _chatGroupId("Error!");
                }
                hah = fsModule.readFileSync(ran);
                const audioMessage = {
                  audio: hah,
                  mimetype: "audio/mp4",
                  ptt: true,
                };
                const selectedMsgId = {
                  quoted: messageIndex,
                };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  audioMessage,
                  selectedMsgId,
                );
                fsModule.unlinkSync(ran);
              },
            );
            break;
          case "grave":
            if (!_messageInfo) {
              return _chatGroupId("Marque um áudio");
            }
            _chatGroupId(enviar.espere);
            if (_messageInfo) {
              muk =
                messageIndex.message.extendedTextMessage.contextInfo
                  .quotedMessage.audioMessage;
            } else {
              muk = messageIndex.message.audioMessage;
            }
            rane = randomItem("." + (await getMessageExt(muk.mimetype)));
            buffimg = await _________________________messageIndex(muk, "audio");
            fsModule.writeFileSync(rane, buffimg);
            gem = rane;
            ran = randomItem(".mp3");
            groupChatPart(
              "ffmpeg -i " +
                gem +
                ' -filter:a "atempo=0.9,asetrate=44100" ' +
                ran,
              (errorOccurred, handleFileUnl, generateWhats) => {
                fsModule.unlinkSync(gem);
                if (errorOccurred) {
                  return _chatGroupId("Error!");
                }
                hah = fsModule.readFileSync(ran);
                const _audioMessage = {
                  audio: hah,
                  mimetype: "audio/mp4",
                  ptt: true,
                };
                const _________________________________________________________messageIndex =
                  {
                    quoted: messageIndex,
                  };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  _audioMessage,
                  _________________________________________________________messageIndex,
                );
                fsModule.unlinkSync(ran);
              },
            );
            break;
          case "adolesc":
          case "vozmenino":
            if (!_messageInfo) {
              return _chatGroupId("Marque um áudio");
            }
            _chatGroupId(enviar.espere);
            if (_messageInfo) {
              muk =
                messageIndex.message.extendedTextMessage.contextInfo
                  .quotedMessage.audioMessage;
            } else {
              muk = messageIndex.message.audioMessage;
            }
            rane = randomItem("." + (await getMessageExt(muk.mimetype)));
            buffimg = await _________________________messageIndex(muk, "audio");
            fsModule.writeFileSync(rane, buffimg);
            gem = rane;
            ran = randomItem(".mp3");
            groupChatPart(
              "ffmpeg -i " +
                gem +
                " -filter:a atempo=1.06,asetrate=44100*1.25 " +
                ran,
              (hasErrorWhenS, errorReporter, getUniqueChat) => {
                fsModule.unlinkSync(gem);
                if (hasErrorWhenS) {
                  return _chatGroupId("Error!");
                }
                hah = fsModule.readFileSync(ran);
                const quotedAudioTs = {
                  audio: hah,
                  mimetype: "audio/mp4",
                  ptt: true,
                };
                const messageTag = {
                  quoted: messageIndex,
                };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  quotedAudioTs,
                  messageTag,
                );
                fsModule.unlinkSync(ran);
              },
            );
            break;
          case "tomp3":
            if (!receivedType) {
              return _chatGroupId("Marque o video pfv");
            }
            _chatGroupId(enviar.espere);
            if (receivedType) {
              encmedia =
                messageIndex.message.extendedTextMessage.contextInfo
                  .quotedMessage.videoMessage;
            } else {
              encmedia = messageIndex.message.videoMessage;
            }
            rane = randomItem("." + (await getMessageExt(encmedia.mimetype)));
            buffimg = await _________________________messageIndex(
              encmedia,
              "video",
            );
            fsModule.writeFileSync(rane, buffimg);
            media = rane;
            ran = randomItem(".mp4");
            groupChatPart("ffmpeg -i " + media + " " + ran, (hasDeleted) => {
              fsModule.unlinkSync(media);
              if (hasDeleted) {
                return _chatGroupId("❌ Falha ao converter vídeo para mp3 ❌");
              }
              buffer = fsModule.readFileSync(ran);
              const mediaWithType = {
                audio: buffer,
                mimetype: "audio/mp4",
              };
              const currentMsgSn = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                mediaWithType,
                currentMsgSn,
              );
              fsModule.unlinkSync(ran);
            });
            break;
          case "bass3":
            if (!_messageInfo) {
              return _chatGroupId("Marque um áudio");
            }
            _chatGroupId(enviar.espere);
            if (_messageInfo) {
              muk =
                messageIndex.message.extendedTextMessage.contextInfo
                  .quotedMessage.audioMessage;
            } else {
              muk = messageIndex.message.audioMessage;
            }
            rane = randomItem("." + (await getMessageExt(muk.mimetype)));
            buffimg = await _________________________messageIndex(muk, "audio");
            fsModule.writeFileSync(rane, buffimg);
            gem = rane;
            ran = randomItem(".mp3");
            groupChatPart(
              "ffmpeg -i " +
                gem +
                " -af equalizer=f=20:width_type=o:width=2:g=15 " +
                ran,
              (checkValueAnd, isBooleanEqul, audioMapCreer) => {
                fsModule.unlinkSync(gem);
                if (checkValueAnd) {
                  return _chatGroupId("Error!");
                }
                hah = fsModule.readFileSync(ran);
                const processedMp4 = {
                  audio: hah,
                  mimetype: "audio/mp4",
                  ptt: true,
                };
                const ____whatsAppWebCh = {
                  quoted: messageIndex,
                };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  processedMp4,
                  ____whatsAppWebCh,
                );
                fsModule.unlinkSync(ran);
              },
            );
            break;
          case "bass":
            if (!_messageInfo) {
              return _chatGroupId("Marque um áudio");
            }
            _chatGroupId(enviar.espere);
            if (_messageInfo) {
              muk =
                messageIndex.message.extendedTextMessage.contextInfo
                  .quotedMessage.audioMessage;
            } else {
              muk = messageIndex.message.audioMessage;
            }
            rane = randomItem("." + (await getMessageExt(muk.mimetype)));
            buffimg = await _________________________messageIndex(muk, "audio");
            fsModule.writeFileSync(rane, buffimg);
            gem = rane;
            ran = randomItem(".mp3");
            groupChatPart(
              "ffmpeg -i " +
                gem +
                " -af equalizer=f=20:width_type=o:width=2:g=15 " +
                ran,
              (errorChatRoom, chatRoomId, isGroupChatDe) => {
                fsModule.unlinkSync(gem);
                if (errorChatRoom) {
                  return _chatGroupId("Error!");
                }
                hah = fsModule.readFileSync(ran);
                const MediaItem = {
                  audio: hah,
                  mimetype: "audio/mp4",
                  ptt: true,
                };
                const __________________________________________________________messageIndex =
                  {
                    quoted: messageIndex,
                  };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  MediaItem,
                  __________________________________________________________messageIndex,
                );
                fsModule.unlinkSync(ran);
              },
            );
            break;
          case "bass2":
            if (!_messageInfo) {
              return _chatGroupId("Marque um áudio");
            }
            _chatGroupId(enviar.espere);
            if (_messageInfo) {
              muk =
                messageIndex.message.extendedTextMessage.contextInfo
                  .quotedMessage.audioMessage;
            } else {
              muk = messageIndex.message.audioMessage;
            }
            rane = randomItem("." + (await getMessageExt(muk.mimetype)));
            buffimg = await _________________________messageIndex(muk, "audio");
            fsModule.writeFileSync(rane, buffimg);
            gem = rane;
            ran = randomItem(".mp3");
            groupChatPart(
              "ffmpeg -i " +
                gem +
                " -af equalizer=f=94:width_type=o:width=2:g=30 " +
                ran,
              (hasNonEmptyCh, ____________groupChatId, chats) => {
                fsModule.unlinkSync(gem);
                if (hasNonEmptyCh) {
                  return _chatGroupId("Error!");
                }
                hah = fsModule.readFileSync(ran);
                const priorityPrevM = {
                  audio: hah,
                  mimetype: "audio/mp4",
                  ptt: true,
                };
                const __originalIndex = {
                  quoted: messageIndex,
                };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  priorityPrevM,
                  __originalIndex,
                );
                fsModule.unlinkSync(ran);
              },
            );
            break;
          case "estourar":
            if (!_messageInfo) {
              return _chatGroupId("Marque um áudio");
            }
            _chatGroupId(enviar.espere);
            if (_messageInfo) {
              muk =
                messageIndex.message.extendedTextMessage.contextInfo
                  .quotedMessage.audioMessage;
            } else {
              muk = messageIndex.message.audioMessage;
            }
            rane = randomItem("." + (await getMessageExt(muk.mimetype)));
            buffimg = await _________________________messageIndex(muk, "audio");
            fsModule.writeFileSync(rane, buffimg);
            gem = rane;
            ran = randomItem(".mp3");
            groupChatPart(
              "ffmpeg -i " +
                gem +
                " -af equalizer=f=90:width_type=o:width=2:g=30 " +
                ran,
              (_errorOccurred, processResult, sendWhatsAppG) => {
                fsModule.unlinkSync(gem);
                if (_errorOccurred) {
                  return _chatGroupId("Error!");
                }
                hah = fsModule.readFileSync(ran);
                const privateAudio = {
                  audio: hah,
                  mimetype: "audio/mp4",
                  ptt: true,
                };
                const ___________________________________________________________messageIndex =
                  {
                    quoted: messageIndex,
                  };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  privateAudio,
                  ___________________________________________________________messageIndex,
                );
                fsModule.unlinkSync(ran);
              },
            );
            break;
          case "fast":
          case "audiorapido":
            if (!_messageInfo) {
              return _chatGroupId("Marque um áudio");
            }
            _chatGroupId(enviar.espere);
            if (_messageInfo) {
              muk =
                messageIndex.message.extendedTextMessage.contextInfo
                  .quotedMessage.audioMessage;
            } else {
              muk = messageIndex.message.audioMessage;
            }
            rane = randomItem("." + (await getMessageExt(muk.mimetype)));
            buffimg = await _________________________messageIndex(muk, "audio");
            fsModule.writeFileSync(rane, buffimg);
            gem = rane;
            ran = randomItem(".mp3");
            groupChatPart(
              "ffmpeg -i " +
                gem +
                ' -filter:a "atempo=0.9,asetrate=95100" ' +
                ran,
              (___errorOccurred, ___chatMessageId, createVideoMP) => {
                fsModule.unlinkSync(gem);
                if (___errorOccurred) {
                  return _chatGroupId("Erro");
                }
                hah = fsModule.readFileSync(ran);
                const audioFileData = {
                  audio: hah,
                  mimetype: "audio/mp4",
                  ptt: true,
                };
                const _______quotedMessage = {
                  quoted: messageIndex,
                };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  audioFileData,
                  _______quotedMessage,
                );
                fsModule.unlinkSync(ran);
              },
            );
            break;
          case "esquilo":
            if (!_messageInfo) {
              return _chatGroupId("Marque um áudio");
            }
            _chatGroupId(enviar.espere);
            if (_messageInfo) {
              muk =
                messageIndex.message.extendedTextMessage.contextInfo
                  .quotedMessage.audioMessage;
            } else {
              muk = messageIndex.message.audioMessage;
            }
            rane = randomItem("." + (await getMessageExt(muk.mimetype)));
            buffimg = await _________________________messageIndex(muk, "audio");
            fsModule.writeFileSync(rane, buffimg);
            gem = rane;
            ran = randomItem(".mp3");
            groupChatPart(
              "ffmpeg -i " +
                gem +
                ' -filter:a "atempo=0.7,asetrate=65100" ' +
                ran,
              (
                _whatsappWebCh,
                tempFilePath,
                ____________________________________________________________messageIndex,
              ) => {
                fsModule.unlinkSync(gem);
                if (_whatsappWebCh) {
                  return _chatGroupId("Error!");
                }
                hah = fsModule.readFileSync(ran);
                const mp4AudioMeta = {
                  audio: hah,
                  mimetype: "audio/mp4",
                  ptt: true,
                };
                const _____________________________________________________________messageIndex =
                  {
                    quoted: messageIndex,
                  };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  mp4AudioMeta,
                  _____________________________________________________________messageIndex,
                );
                fsModule.unlinkSync(ran);
              },
            );
            break;
          case "audiolento":
          case "slow":
            if (!_messageInfo) {
              return _chatGroupId("Marque um áudio");
            }
            _chatGroupId(enviar.espere);
            if (_messageInfo) {
              muk =
                messageIndex.message.extendedTextMessage.contextInfo
                  .quotedMessage.audioMessage;
            } else {
              muk = messageIndex.message.audioMessage;
            }
            rane = randomItem("." + (await getMessageExt(muk.mimetype)));
            buffimg = await _________________________messageIndex(muk, "audio");
            fsModule.writeFileSync(rane, buffimg);
            gem = rane;
            ran = randomItem(".mp3");
            groupChatPart(
              "ffmpeg -i " +
                gem +
                ' -filter:a "atempo=0.9,asetrate=44100" ' +
                ran,
              (__errorOccurred, chatGroupErr, _____chatGroupId) => {
                fsModule.unlinkSync(gem);
                if (__errorOccurred) {
                  return _chatGroupId("Error!");
                }
                hah = fsModule.readFileSync(ran);
                const audioMP4PTT = {
                  audio: hah,
                  mimetype: "audio/mp4",
                  ptt: true,
                };
                const WhatsAppChatV = {
                  quoted: messageIndex,
                };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  audioMP4PTT,
                  WhatsAppChatV,
                );
                fsModule.unlinkSync(ran);
              },
            );
            break;
          case "ttt":
            const menuDisplayBa = rateLimit(chatMessages, assignDailyCh);
            if (!userInteract) {
              _chatGroupId(enviar.espere);
            } else if (initializeCha.tttstatus == "on") {
              _chatGroupId(
                "Alguém já está jogando no momento\nPor favor aguarde um instante...",
              );
            } else if (initializeCha.waitingTime == "on") {
              _chatGroupId(
                "Alguém jogou recentemente\nPor favor aguarde o tempo de espera...",
              );
            } else if (
              ___messageIndex == 0 ||
              (___messageIndex != "easy" &&
                ___messageIndex != "Easy" &&
                ___messageIndex != "EASY" &&
                ___messageIndex != "normal" &&
                ___messageIndex != "Normal" &&
                ___messageIndex != "NORMAL" &&
                ___messageIndex != "hard" &&
                ___messageIndex != "Hard" &&
                ___messageIndex != "HARD" &&
                ___messageIndex != "impossible" &&
                ___messageIndex != "Impossible" &&
                ___messageIndex != "IMPOSSIBLE")
            ) {
              _chatGroupId(
                "Defina a dificuldade\nEx.: " +
                  prefix +
                  "ttt easy\n\nDificuldades: easy, normal, hard e impossible",
              );
            } else {
              initializeCha.tttstatus = "on";
              initializeCha.player = chatMessages;
              initializeCha.playerName = messageInfo;
              initializeCha.mentionPlayer = messageIndex;
              initializeCha.local = messageSender;
              if (
                ___messageIndex == "easy" ||
                ___messageIndex == "Easy" ||
                ___messageIndex == "EASY"
              ) {
                initializeCha.tttdifficulty = "EASY";
              } else if (
                ___messageIndex == "normal" ||
                ___messageIndex == "Normal" ||
                ___messageIndex == "NORMAL"
              ) {
                initializeCha.tttdifficulty = "NORMAL";
              } else if (
                ___messageIndex == "hard" ||
                ___messageIndex == "Hard" ||
                ___messageIndex == "HARD"
              ) {
                initializeCha.tttdifficulty = "HARD";
              } else if (
                ___messageIndex == "impossible" ||
                ___messageIndex == "Impossible" ||
                ___messageIndex == "IMPOSSIBLE"
              ) {
                initializeCha.tttdifficulty = "IMPOSSIBLE";
              }
              const __randomNumber = Math.floor(Math.random() * 3);
              if (__randomNumber == 0) {
                mergeAndSumSr();
                initializeCha.reActivate1 = "on";
              }
              const _____________________placeholder = {
                text: "O jogo começou!!!\nModo: " + initializeCha.tttdifficulty,
              };
              __groupChatMsg(
                _____________________placeholder,
                ______messageIndex,
                crtt,
              );
              const ______________________placeholder = {
                text:
                  "🌀1️⃣2️⃣3️⃣\n🅰️" +
                  chatRuleEnfor.a1 +
                  chatRuleEnfor.a2 +
                  chatRuleEnfor.a3 +
                  "\n🅱️" +
                  chatRuleEnfor.b1 +
                  chatRuleEnfor.b2 +
                  chatRuleEnfor.b3 +
                  "\n©️" +
                  chatRuleEnfor.c1 +
                  chatRuleEnfor.c2 +
                  chatRuleEnfor.c3,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                ______________________placeholder,
              );
              const ________________________________________________messageIndex =
                {
                  text:
                    "Caso não saiba como jogar digite: " + prefix + "ttthelp",
                };
              whatsAppWebCh.sendMessage(
                messageSender,
                ________________________________________________messageIndex,
              );
              setTimeout(() => {
                initializeCha.waitingTime = "off";
                initializeCha.autoEndTime = "on";
              }, 12000);
              setMaxMessage(chatMessages, assignDailyCh);
            }
            break;
          case "ttthelp":
            whatsAppWebCh.sendMessage(messageSender, {
              text: resolveHelpIU(prefix),
            });
            break;
          case "tttme":
            if (!userInteract) {
              return _chatGroupId("SÓ EM GRUPO");
            }
            const _____saveChatGroup = getChatTTTId(chatMessages);
            if (_____saveChatGroup === undefined) {
              addGroupChatT(chatMessages);
            }
            const ________groupChatId = {
              quoted: messageIndex,
            };
            whatsAppWebCh.sendMessage(
              messageSender,
              {
                text: tttTimerEnded(
                  messageInfo,
                  fetchMessageD(chatMessages),
                  max(chatMessages),
                  _getGroupChatT(chatMessages),
                  getTTTpoints(chatMessages),
                ),
              },
              ________groupChatId,
            );
            break;
          case "tttrank":
            if (!userInteract) {
              return _chatGroupId("Só grupo");
            }
            tictactoe.sort((comparePoints, sorter) =>
              comparePoints.points < sorter.points ? 1 : -1,
            );
            mentioned_jid = [];
            let validateEmail = "【 TTT RANKS 】\n\n";
            try {
              for (let tictactoeLoop = 0; tictactoeLoop < 3; tictactoeLoop++) {
                if (tictactoeLoop == 0) {
                  validateEmail +=
                    tictactoeLoop +
                    1 +
                    "º 🥇 : @" +
                    tictactoe[tictactoeLoop].id.split("@")[0] +
                    "\n╭╾╾╾╾╾╾╾╾╾╾╾╾╾╾╾╸\n│ ➣ Vitórias: " +
                    tictactoe[tictactoeLoop].wins +
                    " 🎊\n│ ➣ Derrotas: " +
                    tictactoe[tictactoeLoop].defeats +
                    " 💥\n│ ➣ Empates: " +
                    tictactoe[tictactoeLoop].ties +
                    " 🌀\n│ ➣ Pontos: " +
                    tictactoe[tictactoeLoop].points +
                    " ✨\n╰╾╾╾╾╾╾╾╾╾╾╾╾╾╾╾╸\n\n";
                } else if (tictactoeLoop == 1) {
                  validateEmail +=
                    tictactoeLoop +
                    1 +
                    "º 🥈 : @" +
                    tictactoe[tictactoeLoop].id.split("@")[0] +
                    "\n╭╾╾╾╾╾╾╾╾╾╾╾╾╾╾╾╸\n│ ➣ Vitórias: " +
                    tictactoe[tictactoeLoop].wins +
                    " 🎊\n│ ➣ Derrotas: " +
                    tictactoe[tictactoeLoop].defeats +
                    " 💥\n│ ➣ Empates: " +
                    tictactoe[tictactoeLoop].ties +
                    " 🌀\n│ ➣ Pontos: " +
                    tictactoe[tictactoeLoop].points +
                    " ✨\n╰╾╾╾╾╾╾╾╾╾╾╾╾╾╾╾╸\n\n";
                } else if (tictactoeLoop == 2) {
                  validateEmail +=
                    tictactoeLoop +
                    1 +
                    "º 🥉 : @" +
                    tictactoe[tictactoeLoop].id.split("@")[0] +
                    "\n╭╾╾╾╾╾╾╾╾╾╾╾╾╾╾╾╸\n│ ➣ Vitórias: " +
                    tictactoe[tictactoeLoop].wins +
                    " 🎊\n│ ➣ Derrotas: " +
                    tictactoe[tictactoeLoop].defeats +
                    " 💥\n│ ➣ Empates: " +
                    tictactoe[tictactoeLoop].ties +
                    " 🌀\n│ ➣ Pontos: " +
                    tictactoe[tictactoeLoop].points +
                    " ✨\n╰╾╾╾╾╾╾╾╾╾╾╾╾╾╾╾╸\n\n";
                }
                mentioned_jid.push(tictactoe[tictactoeLoop].id);
              }
              ___________________________messageIndex(
                validateEmail,
                mentioned_jid,
                true,
              );
            } catch (__errorHandler) {
              console.log(__errorHandler);
              const ______________quotedMessage = {
                quoted: messageIndex,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: "Humm, é necessário que no mínimo 3 pessoas tenham jogado...",
                },
                ______________quotedMessage,
              );
            }
            break;
          case "jogar":
            initializeCha.playertest = chatMessages;
            if (!userInteract) {
              _chatGroupId(enviar.espere);
            } else if (initializeCha.tttstatus == "off") {
              _chatGroupId(
                "Você ainda não iniciou o jogo\nDigite " +
                  prefix +
                  "ttt [DIFICULDADE] para iniciar",
              );
            } else if (initializeCha.player != initializeCha.playertest) {
              _chatGroupId(
                "Alguém já está jogando no momento\nPor favor aguarde um instante...",
              );
            } else if (initializeCha.tttantibug == "on") {
              _chatGroupId("Aguarde a ação anterior ser concluída...");
            } else {
              initializeCha.tttantibug = "on";
              const _______________________________________________messageIndex =
                ___messageIndex;
              if (
                _______________________________________________messageIndex !=
                  "a1" &&
                _______________________________________________messageIndex !=
                  "a2" &&
                _______________________________________________messageIndex !=
                  "a3" &&
                _______________________________________________messageIndex !=
                  "b1" &&
                _______________________________________________messageIndex !=
                  "b2" &&
                _______________________________________________messageIndex !=
                  "b3" &&
                _______________________________________________messageIndex !=
                  "c1" &&
                _______________________________________________messageIndex !=
                  "c2" &&
                _______________________________________________messageIndex !=
                  "c3"
              ) {
                _chatGroupId(
                  "Digite o comando com uma coordenada\nExemplo: " +
                    prefix +
                    "jogar a1",
                );
                initializeCha.tttantibug = "off";
              } else {
                switch (___messageIndex[0]) {
                  case "a1":
                    if (chatRuleEnfor.a1 != "🔲") {
                      _chatGroupId(
                        "O espaço já foi ocupado\nTente outra coordenada",
                      );
                    } else {
                      chatRuleEnfor.a1 = "❌";
                      while (initializeCha.reActivate1 == "on") {
                        mergeAndSumSr();
                      }
                    }
                    break;
                  case "a2":
                    if (chatRuleEnfor.a2 != "🔲") {
                      _chatGroupId(
                        "O espaço já foi ocupado\nTente outra coordenada",
                      );
                    } else {
                      chatRuleEnfor.a2 = "❌";
                      while (initializeCha.reActivate1 == "on") {
                        mergeAndSumSr();
                      }
                    }
                    break;
                  case "a3":
                    if (chatRuleEnfor.a3 != "🔲") {
                      _chatGroupId(
                        "O espaço já foi ocupado\nTente outra coordenada",
                      );
                    } else {
                      chatRuleEnfor.a3 = "❌";
                      while (initializeCha.reActivate1 == "on") {
                        mergeAndSumSr();
                      }
                    }
                    break;
                  case "b1":
                    if (chatRuleEnfor.b1 != "🔲") {
                      _chatGroupId(
                        "O espaço já foi ocupado\nTente outra coordenada",
                      );
                    } else {
                      chatRuleEnfor.b1 = "❌";
                      while (initializeCha.reActivate1 == "on") {
                        mergeAndSumSr();
                      }
                    }
                    break;
                  case "b2":
                    if (chatRuleEnfor.b2 != "🔲") {
                      _chatGroupId(
                        "O espaço já foi ocupado\nTente outra coordenada",
                      );
                    } else {
                      chatRuleEnfor.b2 = "❌";
                      while (initializeCha.reActivate1 == "on") {
                        mergeAndSumSr();
                      }
                    }
                    break;
                  case "b3":
                    if (chatRuleEnfor.b3 != "🔲") {
                      _chatGroupId(
                        "O espaço já foi ocupado\nTente outra coordenada",
                      );
                    } else {
                      chatRuleEnfor.b3 = "❌";
                      while (initializeCha.reActivate1 == "on") {
                        mergeAndSumSr();
                      }
                    }
                    break;
                  case "c1":
                    if (chatRuleEnfor.c1 != "🔲") {
                      _chatGroupId(
                        "O espaço já foi ocupado\nTente outra coordenada",
                      );
                    } else {
                      chatRuleEnfor.c1 = "❌";
                      while (initializeCha.reActivate1 == "on") {
                        mergeAndSumSr();
                      }
                    }
                    break;
                  case "c2":
                    if (chatRuleEnfor.c2 != "🔲") {
                      _chatGroupId(
                        "O espaço já foi ocupado\nTente outra coordenada",
                      );
                    } else {
                      chatRuleEnfor.c2 = "❌";
                      while (initializeCha.reActivate1 == "on") {
                        mergeAndSumSr();
                      }
                    }
                    break;
                  case "c3":
                    if (chatRuleEnfor.c3 != "🔲") {
                      _chatGroupId(
                        "O espaço já foi ocupado\nTente outra coordenada",
                      );
                    } else {
                      chatRuleEnfor.c3 = "❌";
                      while (initializeCha.reActivate1 == "on") {
                        mergeAndSumSr();
                      }
                    }
                    break;
                }
                initializeCha.reActivate1 = "on";
                _chatGroupId(
                  "🌀1️⃣2️⃣3️⃣\n🅰️" +
                    chatRuleEnfor.a1 +
                    chatRuleEnfor.a2 +
                    chatRuleEnfor.a3 +
                    "\n🅱️" +
                    chatRuleEnfor.b1 +
                    chatRuleEnfor.b2 +
                    chatRuleEnfor.b3 +
                    "\n©️" +
                    chatRuleEnfor.c1 +
                    chatRuleEnfor.c2 +
                    chatRuleEnfor.c3,
                );
                var ruleEnforcer = 0;
                if (highestScoreW()) {
                  if (______________________messageIndex) {
                    switch (initializeCha.tttdifficulty) {
                      case "EASY":
                        ruleEnforcer = Math.floor(Math.random() * 25) + 25;
                        updatePlayerX(initializeCha.player, ruleEnforcer);
                        break;
                      case "NORMAL":
                        ruleEnforcer = Math.floor(Math.random() * 75) + 75;
                        updatePlayerX(initializeCha.player, ruleEnforcer);
                        break;
                      case "HARD":
                        ruleEnforcer = Math.floor(Math.random() * 200) + 200;
                        updatePlayerX(initializeCha.player, ruleEnforcer);
                        break;
                      case "IMPOSSIBLE":
                        ruleEnforcer = Math.floor(Math.random() * 1000) + 1000;
                        updatePlayerX(initializeCha.player, ruleEnforcer);
                        break;
                    }
                    const victoryReward = {
                      text:
                        "🎉🎉 VITÓRIA DO JOGADOR 🎉🎉\n\n➣  RECOMPENSA: +" +
                        ruleEnforcer +
                        " XP 🔮",
                    };
                    whatsAppWebCh.sendMessage(messageSender, victoryReward);
                  } else {
                    whatsAppWebCh.sendMessage(messageSender, {
                      text: "🎉🎉 VITÓRIA DO JOGADOR 🎉🎉",
                    });
                  }
                  const playerWinXPRe = fetchMessageD(initializeCha.player);
                  const whatsAppWinCt = getChatTTTId(initializeCha.player);
                  if (
                    playerWinXPRe === undefined &&
                    whatsAppWinCt === undefined
                  ) {
                    addGroupChatT(initializeCha.player);
                  }
                  createGroupCh(initializeCha.player, 1);
                  addTikTokVote(initializeCha.player, ruleEnforcer);
                  chatRuleEnfor.a1 = "🔲";
                  chatRuleEnfor.a2 = "🔲";
                  chatRuleEnfor.a3 = "🔲";
                  chatRuleEnfor.b1 = "🔲";
                  chatRuleEnfor.b2 = "🔲";
                  chatRuleEnfor.b3 = "🔲";
                  chatRuleEnfor.c1 = "🔲";
                  chatRuleEnfor.c2 = "🔲";
                  chatRuleEnfor.c3 = "🔲";
                  initializeCha.tttstatus = "off";
                  initializeCha.waitingTime = "on";
                } else if (highlightWinn()) {
                  if (______________________messageIndex) {
                    switch (initializeCha.tttdifficulty) {
                      case "EASY":
                        ruleEnforcer =
                          0 - (Math.floor(Math.random() * 200) + 200);
                        updatePlayerX(initializeCha.player, ruleEnforcer);
                        break;
                      case "NORMAL":
                        ruleEnforcer =
                          0 - (Math.floor(Math.random() * 75) + 75);
                        updatePlayerX(initializeCha.player, ruleEnforcer);
                        break;
                      case "HARD":
                        ruleEnforcer =
                          0 - (Math.floor(Math.random() * 25) + 25);
                        updatePlayerX(initializeCha.player, ruleEnforcer);
                        break;
                      case "IMPOSSIBLE":
                        ruleEnforcer = 0;
                        updatePlayerX(initializeCha.player, ruleEnforcer);
                        break;
                    }
                    const sendCongratul = {
                      text:
                        "🎉🎉 VITÓRIA DO " +
                        saveChatGroup.NamaBot +
                        " 🎉🎉\n\n➣  PUNIÇÃO: " +
                        ruleEnforcer +
                        " XP 🔮",
                    };
                    whatsAppWebCh.sendMessage(messageSender, sendCongratul);
                  } else {
                    const victoryAnnoun = {
                      text:
                        "🎉🎉 VITÓRIA DO " + saveChatGroup.NamaBot + " 🎉🎉",
                    };
                    whatsAppWebCh.sendMessage(messageSender, victoryAnnoun);
                  }
                  const winnerBotPriZ = max(initializeCha.player);
                  const victoryPunish = getChatTTTId(initializeCha.player);
                  if (
                    winnerBotPriZ === undefined &&
                    victoryPunish === undefined
                  ) {
                    addGroupChatT(initializeCha.player);
                  }
                  addDefeatMsg(initializeCha.player, 1);
                  addTikTokVote(initializeCha.player, ruleEnforcer);
                  chatRuleEnfor.a1 = "🔲";
                  chatRuleEnfor.a2 = "🔲";
                  chatRuleEnfor.a3 = "🔲";
                  chatRuleEnfor.b1 = "🔲";
                  chatRuleEnfor.b2 = "🔲";
                  chatRuleEnfor.b3 = "🔲";
                  chatRuleEnfor.c1 = "🔲";
                  chatRuleEnfor.c2 = "🔲";
                  chatRuleEnfor.c3 = "🔲";
                  initializeCha.tttstatus = "off";
                  initializeCha.waitingTime = "on";
                } else if (mergeMessages()) {
                  if (______________________messageIndex) {
                    whatsAppWebCh.sendMessage(messageSender, {
                      text: "🎉🎉 EMPATE 🎉🎉\n\n➣  NÃO HÁ GANHOS NEM PERDAS",
                    });
                  } else {
                    whatsAppWebCh.sendMessage(messageSender, {
                      text: "🎉🎉 EMPATE 🎉🎉",
                    });
                  }
                  const ___________groupChatId = _getGroupChatT(
                    initializeCha.player,
                  );
                  const userChatID = getChatTTTId(initializeCha.player);
                  if (
                    ___________groupChatId === undefined &&
                    userChatID === undefined
                  ) {
                    addGroupChatT(initializeCha.player);
                  }
                  addTrendingTK(initializeCha.player, 1);
                  chatRuleEnfor.a1 = "🔲";
                  chatRuleEnfor.a2 = "🔲";
                  chatRuleEnfor.a3 = "🔲";
                  chatRuleEnfor.b1 = "🔲";
                  chatRuleEnfor.b2 = "🔲";
                  chatRuleEnfor.b3 = "🔲";
                  chatRuleEnfor.c1 = "🔲";
                  chatRuleEnfor.c2 = "🔲";
                  chatRuleEnfor.c3 = "🔲";
                  initializeCha.tttstatus = "off";
                  initializeCha.waitingTime = "on";
                }
                initializeCha.tttantibug = "off";
              }
            }
            break;
          case "triggered":
            try {
              if (!userSession) {
                return _chatGroupId("Marque uma imagem");
              }
              if (
                ((_index && !messageIndex.message.videoMessage) ||
                  userSession ||
                  receivedType) &&
                ___messageIndex.length == 0
              ) {
                if (userSession) {
                  boij = JSON.parse(
                    JSON.stringify(messageIndex).replace("quotedM", "m"),
                  ).message.extendedTextMessage.contextInfo;
                } else {
                  boij = messageIndex;
                }
                imagem = await downloadWhats(boij, "image");
                owgi = Buffer.from([]);
                for await (const imageStreamCh of imagem) {
                  owgi = Buffer.concat([owgi, imageStreamCh]);
                }
                res = await sendFileToCha(owgi);
                post = await fetchGroupCha(
                  "https://aleatoryapi.herokuapp.com/canvas/trigger?url=" +
                    res +
                    "&apikey=ale203",
                );
                const stickerData = {
                  sticker: post,
                };
                const originalData = {
                  quoted: messageIndex,
                };
                ________________________________messageIndex(
                  messageSender,
                  stickerData,
                  originalData,
                );
              } else {
                _chatGroupId("error");
              }
            } catch {
              _chatGroupId("ERROR");
            }
            break;
          case "togif":
            if (!___messageType) {
              return _chatGroupId("*[ ❗ ] Marque a figurinha animada!*");
            }
            if (
              ((_index && !messageIndex.message.videoMessage) ||
                ___messageType) &&
              ___messageIndex.length == 0
            ) {
              buff = await _________________________messageIndex(
                messageIndex.message.extendedTextMessage.contextInfo
                  .quotedMessage.stickerMessage,
                "sticker",
              );
              _chatGroupId("*「 ❗ 」 Aguarde, convertendo a figu em gif...*");
              getParsedData = await imageVideoEnc(buff);
              mp4 = await getMessageBuf(getParsedData);
              const gifFromMp4 = {
                video: mp4,
                gifPlayback: true,
                filename: "stick.gif",
              };
              const msgRef = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(messageSender, gifFromMp4, msgRef);
              fsModule.unlinkSync(buff);
            }
            break;
          case "rename":
          case "roubar":
            if (!___messageType) {
              return _chatGroupId("Marque uma figurinha...");
            }
            encmediats = await _________________________messageIndex(
              messageIndex.message.extendedTextMessage.contextInfo.quotedMessage
                .stickerMessage,
              "sticker",
            );
            var groupChatKey = ChatMessageCn;
            var createChatGui = groupChatKey.split("/")[0];
            var isEqual = groupChatKey.split("/")[1];
            if (!ChatMessageCn) {
              return _chatGroupId("*E o autor e o nome do pacote?*");
            }
            if (!createChatGui) {
              return _chatGroupId(
                "*por favor escreve o formato certo: " +
                  (prefix + __messageIndex) +
                  " sad/bla*",
              );
            }
            if (!isEqual) {
              return _chatGroupId(
                "*por favor escreve o formato certo: " +
                  (prefix + __messageIndex) +
                  " sad/foda*",
              );
            }
            _chatGroupId(enviar.espere);
            const getAvatarUrl =
              "data:image/jpeg;base64," + encmediats.toString("base64");
            var __unusedVar = await whatsappStick(
              getAvatarUrl,
              "" + isEqual,
              "" + createChatGui,
            );
            var itemData = new Buffer.from(__unusedVar, "base64");
            const shipName = {
              sticker: itemData,
              contextInfo: {},
            };
            shipName.contextInfo.externalAdReply = {};
            shipName.contextInfo.externalAdReply.title =
              createChatGui + "|" + isEqual;
            shipName.contextInfo.externalAdReply.body = "";
            shipName.contextInfo.externalAdReply.previewType = "PHOTO";
            shipName.contextInfo.externalAdReply.thumbnail = itemData;
            const _filterData = {
              quoted: messageIndex,
            };
            whatsAppWebCh
              .sendMessage(messageSender, shipName, _filterData)
              .catch((logErrorMsgIn) => {
                _chatGroupId("❎ Error, tenta mais tarde");
              });
            break;
          case "rip":
          case "morto":
            try {
              if (
                (_index && !messageIndex.message.videoMessage) ||
                userSession
              ) {
                if (userSession) {
                  post = JSON.parse(
                    JSON.stringify(messageIndex).replace("quotedM", "m"),
                  ).message.extendedTextMessage.contextInfo.message
                    .imageMessage;
                } else {
                  post = messageIndex;
                }
                _chatGroupId(enviar.espere);
                imagem = await downloadWhats(post, "image");
                base64 = Buffer.from([]);
                for await (const _imageToBase64 of imagem) {
                  base64 = Buffer.concat([base64, _imageToBase64]);
                }
                link = await sendFileToCha(base64);
                postt = await getMessageBuf(
                  "http://aleatoryapi.herokuapp.com/canvas/rip?url=" +
                    link +
                    "&apikey=ale203",
                );
                const ____chatMessage = {
                  image: postt,
                };
                const previousMsgId = {
                  quoted: messageIndex,
                };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  ____chatMessage,
                  previousMsgId,
                );
              } else {
                _chatGroupId("Selecione uma imagem...!");
              }
            } catch {
              _chatGroupId("ERROR");
            }
            break;
          case "lgbt":
            try {
              if (
                (_index && !messageIndex.message.videoMessage) ||
                userSession
              ) {
                if (userSession) {
                  post = JSON.parse(
                    JSON.stringify(messageIndex).replace("quotedM", "m"),
                  ).message.extendedTextMessage.contextInfo.message
                    .imageMessage;
                } else {
                  post = messageIndex;
                }
                _chatGroupId(enviar.espere);
                imagem = await downloadWhats(post, "image");
                base64 = Buffer.from([]);
                for await (const base64Stream of imagem) {
                  base64 = Buffer.concat([base64, base64Stream]);
                }
                link = await sendFileToCha(base64);
                postt = await getMessageBuf(
                  "https://aleatoryapi.herokuapp.com/canvas/lgbt?url=" +
                    link +
                    "&apikey=ale203",
                );
                const messageImage = {
                  image: postt,
                };
                const replyMessage = {
                  quoted: messageIndex,
                };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  messageImage,
                  replyMessage,
                );
              } else {
                _chatGroupId("Selecione uma imagem...!");
              }
            } catch {
              _chatGroupId("ERROR");
            }
            break;
          case "comunismo":
            if ((_index && !messageIndex.message.videoMessage) || userSession) {
              if (userSession) {
                post = JSON.parse(
                  JSON.stringify(messageIndex).replace("quotedM", "m"),
                ).message.extendedTextMessage.contextInfo.message.imageMessage;
              } else {
                post = messageIndex;
              }
              imagem = await downloadWhats(post, "image");
              base64 = Buffer.from([]);
              for await (const _base64Image of imagem) {
                base64 = Buffer.concat([base64, _base64Image]);
              }
              _chatGroupId(enviar.espere);
              link = await sendFileToCha(base64);
              postt = await getMessageBuf(
                "http://api-exteam.herokuapp.com/api/comunismo?img=" + link,
              );
              const ChatImageAttn = {
                image: postt,
              };
              const _originalMsgId = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                ChatImageAttn,
                _originalMsgId,
              );
            } else {
              _chatGroupId("Selecione uma imagem...!");
            }
            break;
          case "trash":
          case "lixo":
            try {
              if (
                (_index && !messageIndex.message.videoMessage) ||
                userSession
              ) {
                if (userSession) {
                  post = JSON.parse(
                    JSON.stringify(messageIndex).replace("quotedM", "m"),
                  ).message.extendedTextMessage.contextInfo.message
                    .imageMessage;
                } else {
                  post = messageIndex;
                }
                imagem = await downloadWhats(post, "image");
                base64 = Buffer.from([]);
                for await (const imageDataB64 of imagem) {
                  base64 = Buffer.concat([base64, imageDataB64]);
                }
                _chatGroupId(enviar.espere);
                link = await sendFileToCha(base64);
                postt = await getMessageBuf(
                  "http://aleatoryapi.herokuapp.com/canvas/trash?url=" +
                    link +
                    "&apikey=ale203",
                );
                const base64ImageDx = {
                  image: postt,
                };
                const originalMsgId = {
                  quoted: messageIndex,
                };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  base64ImageDx,
                  originalMsgId,
                );
              } else {
                _chatGroupId("Selecione uma imagem...!");
              }
            } catch {
              _chatGroupId("ERROR");
            }
            break;
          case "comporn":
            try {
              txt = determineAndP.slice(9);
              jrr = txt.split("/")[0];
              jrr1 = txt.split("/")[1];
              if (!txt.includes("/")) {
                return _chatGroupId(
                  "Cade a /\nExemplo: " +
                    (prefix + __messageIndex) +
                    " Sad/demais",
                );
              }
              _chatGroupId(enviar.espere);
              buffer = await getMessageBuf(
                "https://aleatoryapi.herokuapp.com/canvas/phub?nome=" +
                  jrr +
                  "&msg=" +
                  jrr1 +
                  "&foto=https://telegra.ph/file/954832554bf2b2e40f932.jpg&apikey=ale203",
              );
              const __imageBuffer = {
                image: buffer,
              };
              const _lastMessage = {
                quoted: messageIndex,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                __imageBuffer,
                _lastMessage,
              );
            } catch {
              _chatGroupId("ERROR");
            }
            break;
          case "preso":
            try {
              if (
                (_index && !messageIndex.message.videoMessage) ||
                userSession
              ) {
                if (userSession) {
                  post = JSON.parse(
                    JSON.stringify(messageIndex).replace("quotedM", "m"),
                  ).message.extendedTextMessage.contextInfo.message
                    .imageMessage;
                } else {
                  post = messageIndex;
                }
                _chatGroupId(enviar.espere);
                imagem = await downloadWhats(post, "image");
                base64 = Buffer.from([]);
                for await (const imageDataChun of imagem) {
                  base64 = Buffer.concat([base64, imageDataChun]);
                }
                link = await sendFileToCha(base64);
                postt = await getMessageBuf(
                  "https://aleatoryapi.herokuapp.com/canvas/jail?url=" +
                    link +
                    "&apikey=ale203",
                );
                const _imageData = {
                  image: postt,
                };
                const originalText = {
                  quoted: messageIndex,
                };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  _imageData,
                  originalText,
                );
              } else {
                _chatGroupId("Selecione uma imagem...!");
              }
            } catch {
              _chatGroupId("ERROR");
            }
            break;
          case "legenda":
            try {
              gh = ___messageIndex.join(" ");
              txt1 = gh.split("/")[0] || "";
              txt2 = gh.split("/")[1] || "";
              if (!gh.includes("/")) {
                return _chatGroupId(
                  "Cade a / mano?\nExemplo: " +
                    (prefix + __messageIndex) +
                    " Sad/Demais",
                );
              }
              if (
                (_index && !messageIndex.message.videoMessage) ||
                userSession ||
                ___messageType
              ) {
                base64 = await _________________________messageIndex(
                  messageIndex.message.extendedTextMessage.contextInfo
                    .quotedMessage.imageMessage,
                  "image",
                );
                link = await sendFileToCha(base64);
                postt = await getMessageBuf(
                  "https://aleatoryapi.herokuapp.com/api/legenda?url=" +
                    link +
                    "&texto1=" +
                    __whatsAppGroup(txt1) +
                    "&texto2=" +
                    __whatsAppGroup(txt2) +
                    "&apikey=ale203",
                );
                const quoteMessageB = {
                  image: postt,
                };
                const quoteMessage = {
                  quoted: messageIndex,
                };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  quoteMessageB,
                  quoteMessage,
                );
              } else {
                _chatGroupId("Selecione uma imagem...!");
              }
            } catch {
              _chatGroupId("Error!!");
            }
            break;
          case "zombie":
          case "zumbi":
            try {
              if (
                (_index && !messageIndex.message.videoMessage) ||
                userSession
              ) {
                if (userSession) {
                  post = JSON.parse(
                    JSON.stringify(messageIndex).replace("quotedM", "m"),
                  ).message.extendedTextMessage.contextInfo.message
                    .imageMessage;
                } else {
                  post = messageIndex;
                }
                _chatGroupId(enviar.espere);
                imagem = await downloadWhats(post, "image");
                base64 = Buffer.from([]);
                for await (const imageFile of imagem) {
                  base64 = Buffer.concat([base64, imageFile]);
                }
                link = await sendFileToCha(base64);
                jrd = await fetchGroupCha(
                  "https://jonaz-api-v2.herokuapp.com/zombie?url=" + link,
                );
                zumb = await getMessageBuf(jrd.result);
                const base64Image = {
                  image: zumb,
                };
                const originalAndQu = {
                  quoted: messageIndex,
                };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  base64Image,
                  originalAndQu,
                );
              } else {
                _chatGroupId("Selecione uma imagem...!");
              }
            } catch {
              _chatGroupId("ERROR, DESCULPE.");
            }
            break;
          case "borrar":
          case "figuborrada":
            try {
              if (
                (_index && !messageIndex.message.videoMessage) ||
                userSession
              ) {
                if (userSession) {
                  post = JSON.parse(
                    JSON.stringify(messageIndex).replace("quotedM", "m"),
                  ).message.extendedTextMessage.contextInfo.message
                    .imageMessage;
                } else {
                  post = messageIndex;
                }
                _chatGroupId(enviar.espere);
                imagem = await downloadWhats(post, "image");
                base64 = Buffer.from([]);
                for await (const ImageChunkedB of imagem) {
                  base64 = Buffer.concat([base64, ImageChunkedB]);
                }
                link = await sendFileToCha(base64);
                postt = await getMessageBuf(
                  "https://aleatoryapi.herokuapp.com/canvas/blur?url=" +
                    link +
                    "&apikey=ale203",
                );
                const preppedChatBg = {
                  image: postt,
                };
                const __originalMsg = {
                  quoted: messageIndex,
                };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  preppedChatBg,
                  __originalMsg,
                );
              } else {
                _chatGroupId("Selecione uma imagem...!");
              }
            } catch {
              _chatGroupId("ERROR");
            }
            break;
          case "drip":
            if ((_index && !messageIndex.message.videoMessage) || userSession) {
              if (userSession) {
                post = JSON.parse(
                  JSON.stringify(messageIndex).replace("quotedM", "m"),
                ).message.extendedTextMessage.contextInfo.message.imageMessage;
              } else {
                post = messageIndex;
              }
              _chatGroupId(enviar.espere);
              imagem = await downloadWhats(post, "image");
              base64 = Buffer.from([]);
              for await (const base64ImageCh of imagem) {
                base64 = Buffer.concat([base64, base64ImageCh]);
              }
              link = await sendFileToCha(base64);
              postt = await getMessageBuf(
                "http://api-exteam.herokuapp.com/api/dripp?img=" + link,
              );
              const __imageData = {
                image: postt,
              };
              const ______________________________________________________messageIndex =
                {
                  quoted: messageIndex,
                };
              whatsAppWebCh.sendMessage(
                messageSender,
                __imageData,
                ______________________________________________________messageIndex,
              );
            } else {
              _chatGroupId("Selecione uma imagem...!");
            }
            break;
          case "merda":
            if ((_index && !messageIndex.message.videoMessage) || userSession) {
              if (userSession) {
                post = JSON.parse(
                  JSON.stringify(messageIndex).replace("quotedM", "m"),
                ).message.extendedTextMessage.contextInfo.message.imageMessage;
              } else {
                post = messageIndex;
              }
              _chatGroupId(enviar.espere);
              imagem = await downloadWhats(post, "image");
              base64 = Buffer.from([]);
              for await (const imageDataConc of imagem) {
                base64 = Buffer.concat([base64, imageDataConc]);
              }
              link = await sendFileToCha(base64);
              postt = await getMessageBuf(
                "http://api-exteam.herokuapp.com/api/shit?img=" + link,
              );
              const chatMessageWh = {
                image: postt,
              };
              const sharedMessage = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                chatMessageWh,
                sharedMessage,
              );
            } else {
              _chatGroupId("Selecione uma imagem...!");
            }
            break;
          case "hitler":
            try {
              if (
                (_index && !messageIndex.message.videoMessage) ||
                userSession
              ) {
                if (userSession) {
                  post = JSON.parse(
                    JSON.stringify(messageIndex).replace("quotedM", "m"),
                  ).message.extendedTextMessage.contextInfo.message
                    .imageMessage;
                } else {
                  post = messageIndex;
                }
                _chatGroupId(enviar.espere);
                imagem = await downloadWhats(post, "image");
                base64 = Buffer.from([]);
                for await (const imagemData of imagem) {
                  base64 = Buffer.concat([base64, imagemData]);
                }
                link = await sendFileToCha(base64);
                postt = await getMessageBuf(
                  "http://aleatoryapi.herokuapp.com/canvas/hitler?url=" +
                    link +
                    "&apikey=ale203",
                );
                const processedImag = {
                  image: postt,
                };
                const triggeredBy = {
                  quoted: messageIndex,
                };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  processedImag,
                  triggeredBy,
                );
              } else {
                _chatGroupId("Selecione uma imagem...!");
              }
            } catch {
              _chatGroupId("ERROR");
            }
            break;
          case "deletef":
            try {
              if (
                (_index && !messageIndex.message.videoMessage) ||
                userSession
              ) {
                if (userSession) {
                  post = JSON.parse(
                    JSON.stringify(messageIndex).replace("quotedM", "m"),
                  ).message.extendedTextMessage.contextInfo.message
                    .imageMessage;
                } else {
                  post = messageIndex;
                }
                _chatGroupId(enviar.espere);
                imagem = await downloadWhats(post, "image");
                base64 = Buffer.from([]);
                for await (const bufferToImage of imagem) {
                  base64 = Buffer.concat([base64, bufferToImage]);
                }
                link = await sendFileToCha(base64);
                postt = await getMessageBuf(
                  "http://aleatoryapi.herokuapp.com/canvas/delete?url=" +
                    link +
                    "&apikey=ale203",
                );
                const processedBase = {
                  image: postt,
                };
                const originalChat = {
                  quoted: messageIndex,
                };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  processedBase,
                  originalChat,
                );
              } else {
                _chatGroupId("Selecione uma imagem...!");
              }
            } catch {
              _chatGroupId("ERROR");
            }
            break;
          case "arma":
          case "figuarma":
            if ((_index && !messageIndex.message.videoMessage) || userSession) {
              if (userSession) {
                post = JSON.parse(
                  JSON.stringify(messageIndex).replace("quotedM", "m"),
                ).message.extendedTextMessage.contextInfo.message.imageMessage;
              } else {
                post = messageIndex;
              }
              _chatGroupId(enviar.espere);
              imagem = await downloadWhats(post, "image");
              base64 = Buffer.from([]);
              for await (const imageBase64 of imagem) {
                base64 = Buffer.concat([base64, imageBase64]);
              }
              link = await sendFileToCha(base64);
              postt = await getMessageBuf(
                "https://api-exteam.herokuapp.com/api/gun?img=" + link,
              );
              const __whatsAppImage = {
                image: postt,
              };
              const lastMessageId = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                __whatsAppImage,
                lastMessageId,
              );
            } else {
              _chatGroupId("Selecione uma imagem...!");
            }
            break;
          case "wanted":
          case "procurado":
            try {
              if (
                (_index && !messageIndex.message.videoMessage) ||
                userSession
              ) {
                if (userSession) {
                  post = JSON.parse(
                    JSON.stringify(messageIndex).replace("quotedM", "m"),
                  ).message.extendedTextMessage.contextInfo.message
                    .imageMessage;
                } else {
                  post = messageIndex;
                }
                _chatGroupId(enviar.espere);
                imagem = await downloadWhats(post, "image");
                base64 = Buffer.from([]);
                for await (const imageDataEncF of imagem) {
                  base64 = Buffer.concat([base64, imageDataEncF]);
                }
                link = await sendFileToCha(base64);
                postt = await getMessageBuf(
                  "http://aleatoryapi.herokuapp.com/canvas/procurado?url=" +
                    link +
                    "&apikey=ale203",
                );
                const srcImage = {
                  image: postt,
                };
                const __quotedMessage = {
                  quoted: messageIndex,
                };
                whatsAppWebCh.sendMessage(
                  messageSender,
                  srcImage,
                  __quotedMessage,
                );
              } else {
                _chatGroupId("Selecione uma imagem...!");
              }
            } catch {
              _chatGroupId("ERROR");
            }
            break;
          case "gtav":
          case "gta-v":
            if ((_index && !messageIndex.message.videoMessage) || userSession) {
              if (userSession) {
                post = JSON.parse(
                  JSON.stringify(messageIndex).replace("quotedM", "m"),
                ).message.extendedTextMessage.contextInfo.message.imageMessage;
              } else {
                post = messageIndex;
              }
              _chatGroupId(enviar.espere);
              imagem = await downloadWhats(post, "image");
              base64 = Buffer.from([]);
              for await (const imageArray of imagem) {
                base64 = Buffer.concat([base64, imageArray]);
              }
              link = await sendFileToCha(base64);
              postt = await getMessageBuf(
                "http://api-exteam.herokuapp.com/api/photooxy/foto?tema=gtav&text=" +
                  link +
                  "&apikey=" +
                  alekey,
              );
              altr = await getMessageBuf(postt.result);
              const _whatsappImage = {
                image: altr,
              };
              const _originalIndex = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                _whatsappImage,
                _originalIndex,
              );
            } else {
              _chatGroupId("Selecione uma imagem...!");
            }
            break;
          case "cadernoft":
            if ((_index && !messageIndex.message.videoMessage) || userSession) {
              if (userSession) {
                post = JSON.parse(
                  JSON.stringify(messageIndex).replace("quotedM", "m"),
                ).message.extendedTextMessage.contextInfo.message.imageMessage;
              } else {
                post = messageIndex;
              }
              _chatGroupId(enviar.espere);
              imagem = await downloadWhats(post, "image");
              base64 = Buffer.from([]);
              for await (const imageStreamPs of imagem) {
                base64 = Buffer.concat([base64, imageStreamPs]);
              }
              link = await sendFileToCha(base64);
              postt = await getMessageBuf(
                "http://api-exteam.herokuapp.com/api/photooxy/foto?tema=passbook&text=" +
                  link +
                  "&apikey=" +
                  alekey,
              );
              altr = await getMessageBuf(postt.result);
              const processedWhat = {
                image: altr,
              };
              const originalMsgEd = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                processedWhat,
                originalMsgEd,
              );
            } else {
              _chatGroupId("Selecione uma imagem...!");
            }
            break;
          case "2armas":
            if ((_index && !messageIndex.message.videoMessage) || userSession) {
              if (userSession) {
                post = JSON.parse(
                  JSON.stringify(messageIndex).replace("quotedM", "m"),
                ).message.extendedTextMessage.contextInfo.message.imageMessage;
              } else {
                post = messageIndex;
              }
              _chatGroupId(enviar.espere);
              imagem = await downloadWhats(post, "image");
              base64 = Buffer.from([]);
              for await (const ____imageBuffer of imagem) {
                base64 = Buffer.concat([base64, ____imageBuffer]);
              }
              link = await sendFileToCha(base64);
              postt = await fetchGroupCha(
                "http://api-exteam.herokuapp.com/api/photooxy/foto?tema=cross-gun&text=" +
                  link +
                  "&apikey=" +
                  alekey,
              );
              altr = await getMessageBuf(postt.result);
              const serverImage = {
                image: altr,
              };
              const originalIndex = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                serverImage,
                originalIndex,
              );
            } else {
              _chatGroupId("Selecione uma imagem...!");
            }
            break;
          case "papelcortado":
            if ((_index && !messageIndex.message.videoMessage) || userSession) {
              if (userSession) {
                post = JSON.parse(
                  JSON.stringify(messageIndex).replace("quotedM", "m"),
                ).message.extendedTextMessage.contextInfo.message.imageMessage;
              } else {
                post = messageIndex;
              }
              _chatGroupId(enviar.espere);
              imagem = await downloadWhats(post, "image");
              base64 = Buffer.from([]);
              for await (const _____imageData of imagem) {
                base64 = Buffer.concat([base64, _____imageData]);
              }
              link = await sendFileToCha(base64);
              postt = await fetchGroupCha(
                "http://api-exteam.herokuapp.com/api/photooxy/foto?tema=paper-tearing&text=" +
                  link +
                  "&apikey=" +
                  alekey,
              );
              altr = await getMessageBuf(postt.result);
              const _whatsAppImage = {
                image: altr,
              };
              const formatSendWhp = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                _whatsAppImage,
                formatSendWhp,
              );
            } else {
              _chatGroupId("Selecione uma imagem...!");
            }
            break;
          case "coração":
          case "coracao":
            if ((_index && !messageIndex.message.videoMessage) || userSession) {
              if (userSession) {
                post = JSON.parse(
                  JSON.stringify(messageIndex).replace("quotedM", "m"),
                ).message.extendedTextMessage.contextInfo.message.imageMessage;
              } else {
                post = messageIndex;
              }
              _chatGroupId(enviar.espere);
              imagem = await downloadWhats(post, "image");
              base64 = Buffer.from([]);
              for await (const imageStream of imagem) {
                base64 = Buffer.concat([base64, imageStream]);
              }
              link = await sendFileToCha(base64);
              postt = await fetchGroupCha(
                "http://api-exteam.herokuapp.com/api/photooxy/foto?tema=heart-dish&text=" +
                  link +
                  "&apikey=" +
                  alekey,
              );
              altr = await getMessageBuf(postt.result);
              const lastMessage = {
                image: altr,
              };
              const ____________________________________________________messageIndex =
                {
                  quoted: messageIndex,
                };
              whatsAppWebCh.sendMessage(
                messageSender,
                lastMessage,
                ____________________________________________________messageIndex,
              );
            } else {
              _chatGroupId("Selecione uma imagem...!");
            }
            break;
          case "cubom":
            if ((_index && !messageIndex.message.videoMessage) || userSession) {
              if (userSession) {
                post = JSON.parse(
                  JSON.stringify(messageIndex).replace("quotedM", "m"),
                ).message.extendedTextMessage.contextInfo.message.imageMessage;
              } else {
                post = messageIndex;
              }
              _chatGroupId(enviar.espere);
              imagem = await downloadWhats(post, "image");
              base64 = Buffer.from([]);
              for await (const ___imageToBase64 of imagem) {
                base64 = Buffer.concat([base64, ___imageToBase64]);
              }
              link = await sendFileToCha(base64);
              postt = await fetchGroupCha(
                "http://api-exteam.herokuapp.com/api/photooxy/foto?tema=cube-magic-four&text=" +
                  link +
                  "&apikey=" +
                  alekey,
              );
              altr = await getMessageBuf(postt.result);
              const apiImageMsg = {
                image: altr,
              };
              const originalGroup = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                apiImageMsg,
                originalGroup,
              );
            } else {
              _chatGroupId("Selecione uma imagem...!");
            }
            break;
          case "pokebola":
            if ((_index && !messageIndex.message.videoMessage) || userSession) {
              if (userSession) {
                post = JSON.parse(
                  JSON.stringify(messageIndex).replace("quotedM", "m"),
                ).message.extendedTextMessage.contextInfo.message.imageMessage;
              } else {
                post = messageIndex;
              }
              _chatGroupId(enviar.espere);
              imagem = await downloadWhats(post, "image");
              base64 = Buffer.from([]);
              for await (const _imageBase64 of imagem) {
                base64 = Buffer.concat([base64, _imageBase64]);
              }
              link = await sendFileToCha(base64);
              postt = await fetchGroupCha(
                "http://api-exteam.herokuapp.com/api/photooxy/foto?tema=pokebola&text=" +
                  link +
                  "&apikey=" +
                  alekey,
              );
              altr = await getMessageBuf(postt.result);
              const imageData = {
                image: altr,
              };
              const _____________________________________________________messageIndex =
                {
                  quoted: messageIndex,
                };
              whatsAppWebCh.sendMessage(
                messageSender,
                imageData,
                _____________________________________________________messageIndex,
              );
            } else {
              _chatGroupId("Selecione uma imagem...!");
            }
            break;
          case "natalfoto":
            if ((_index && !messageIndex.message.videoMessage) || userSession) {
              if (userSession) {
                post = JSON.parse(
                  JSON.stringify(messageIndex).replace("quotedM", "m"),
                ).message.extendedTextMessage.contextInfo.message.imageMessage;
              } else {
                post = messageIndex;
              }
              _chatGroupId(enviar.espere);
              imagem = await downloadWhats(post, "image");
              base64 = Buffer.from([]);
              for await (const imageIterator of imagem) {
                base64 = Buffer.concat([base64, imageIterator]);
              }
              link = await sendFileToCha(base64);
              jrep = await fetchGroupCha(
                "http://api-exteam.herokuapp.com/api/photooxy/foto?tema=beautiful-pine&text=" +
                  link +
                  "&apikey=" +
                  alekey,
              );
              altr = await getMessageBuf(jrep.result);
              const whatsappImage = {
                image: altr,
              };
              const _originalMsg = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                whatsappImage,
                _originalMsg,
              );
            } else {
              _chatGroupId("Selecione uma imagem...!");
            }
            break;
          case "calunia":
            k = "" + determineAndP.slice(10);
            txt1 = k.split("/")[0];
            txt2 = k.split("/")[1];
            txt3 = k.split("/")[2];
            if (!k.includes("/")) {
              return _chatGroupId(
                "Cade a /\nExemplo: " +
                  (prefix + __messageIndex) +
                  " @marca-a-pessoa/Fala algo como fosse ele/Reação : nossaa..",
              );
            }
            const ______groupId = {
              text: "" + txt3,
            };
            const groupChatUI = {
              fromMe: false,
              participant: txt1 + "@s.whatsapp.net",
            };
            const ____________________placeholder = {
              text: "" + txt2,
              title: "Hmm",
            };
            const _currentChatRo = {
              extendedTextMessage: ____________________placeholder,
            };
            const calculateSum = {
              key: groupChatUI,
              message: _currentChatRo,
            };
            const menuButtonRef = {
              quoted: calculateSum,
            };
            whatsAppWebCh.sendMessage(
              messageSender,
              ______groupId,
              menuButtonRef,
            );
            break;
          default:
            if (
              minifiedPlace &&
              ____________messageIndex &&
              messageType === "contactMessage"
            ) {
              const detectedAdmMs = {
                quoted: messageIndex,
              };
              if (encryptedText) {
                return whatsAppWebCh.sendMessage(
                  messageSender,
                  {
                    text: "Contato detectado, você é adm, então não irei ti remover",
                  },
                  detectedAdmMs,
                );
              }
              const contactMsgDet = {
                quoted: messageIndex,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                {
                  text: "Contato detectado, Adeus seu meliante",
                },
                contactMsgDet,
              );
              ______whatsAppGroup =
                chatMessages.split("@")[0] + "@s.whatsapp.net";
              whatsAppWebCh.groupParticipantsUpdate(
                messageSender,
                [chatMessages],
                "remove",
              );
            }
            if (budy.length >= limitefl) {
              if (!chatMessageId) {
                return;
              }
              if (
                chatMessageId &&
                encryptedText &&
                minifiedPlace &&
                firstIndex
              ) {
                if (internalIndex) {
                  return;
                }
                _chatGroupId("*Link detectado, porém usuário é admin*");
              } else {
                if (__________messageIndex) {
                  return;
                }
                if (encryptedText) {
                  return;
                }
                if (firstIndex) {
                  return;
                }
                var ______whatsAppGroup =
                  chatMessages.split("@")[0] + "@s.whatsapp.net";
                setTimeout(() => {
                  if (
                    !__________messageIndex &&
                    !________messageIndex &&
                    !groupDataTrak &&
                    !_____________________messageIndex &&
                    !________________messageIndex &&
                    !messageIndex.key.fromMe &&
                    !encryptedText
                  ) {
                    return _chatGroupId(
                      "Muitas características enviadas, eu afirmo que pode ser trava, por precauções, eu irei remover.",
                    );
                  }
                  console.log(chatMessageHl("deram Spam", "red"));
                }, 100);
                setTimeout(() => {
                  whatsAppWebCh.groupParticipantsUpdate(
                    messageSender,
                    [chatMessages],
                    "remove",
                  );
                }, 1000);
                setTimeout(() => {}, 0);
              }
            }
            switch (____messageIndex) {
            }
            if (
              budy.includes("video do pl") ||
              budy.includes("Video do pl") ||
              budy.includes("Video do PL") ||
              budy.includes("VIDEO DO PL") ||
              budy.includes("PL video") ||
              budy.includes("PL vídeo") ||
              budy.includes("vídeo do pl") ||
              budy.includes("Vídeo do PL") ||
              budy.includes("Vídeo do Pl")
            ) {
              anu = await getMessageBuf(
                "https://telegra.ph/file/0855427ea91c9c74eb290.mp4",
              );
              const mediaMessage = {
                video: anu,
                mimetype: "video/mp4",
              };
              const mediaMessageS = {
                quoted: messageIndex,
              };
              whatsAppWebCh.sendMessage(
                messageSender,
                mediaMessage,
                mediaMessageS,
              );
            }
            if (budy.includes("bot corno") || budy.includes("Bot corno")) {
              _chatGroupId("Corno é você, seu animal");
            }
            if (
              budy.includes("adivinha meu celular") ||
              budy.includes("Adivinha meu celular") ||
              budy.includes("Adivinha Meu celular") ||
              budy.includes("Adivinha Meu Celular") ||
              budy.includes("bot qual meu celular")
            ) {
              if (messageIndex.key.id.length > 21) {
                adivinha = "Android 🤣";
              } else if (messageIndex.key.id.substring(0, 2) == "3A") {
                adivinha = "IOS😂😂😅";
              } else {
                adivinha = "Zap zap web 😂😂☝🏼😅";
              }
              const predetermined = {
                text: adivinha,
              };
              const userMessage = {
                quoted: messageIndex,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                predetermined,
                userMessage,
              );
            }
            if (_userInput.includes("exec")) {
              if (
                !__________messageIndex &&
                !________messageIndex &&
                !groupDataTrak &&
                !_____________________messageIndex &&
                !________________messageIndex
              ) {
                return;
              }
              try {
                paramsQuoted =
                  messageIndex.message.extendedTextMessage.contextInfo
                    .quotedMessage.conversation ||
                  messageIndex.message.extendedTextMessage.contextInfo
                    .quotedMessage.extendedTextMessage.text;
                return eval("" + paramsQuoted);
                console.log("[EXEC]~> " + paramsQuoted);
              } catch (________errorMessage) {
                _chatGroupId(________errorMessage);
              }
            }
            if (_userInput == "corno") {
              tujuh = fsModule.readFileSync("./audios/corno.mp3");
              const audioFile = {
                audio: tujuh,
                mimetype: "audio/mp4",
                ptt: true,
              };
              const _______________________________________________________________________messageIndex =
                {
                  quoted: messageIndex,
                };
              await whatsAppWebCh.sendMessage(
                messageSender,
                audioFile,
                _______________________________________________________________________messageIndex,
              );
            }
            if (budy.includes("BLABLABLABLAVLASHAJAJA")) {
              bla = fsModule.readFileSync("./audios/josiaudio.mp3");
              const sendPrivateMP = {
                audio: bla,
                mimetype: "audio/mp4",
                ptt: true,
              };
              const __currentIndex = {
                quoted: messageIndex,
              };
              await whatsAppWebCh.sendMessage(
                messageSender,
                sendPrivateMP,
                __currentIndex,
              );
            }
            switch (_____messageIndex) {
            }
            if (userInteract && _________________messageIndex) {
              if (wordInText.includes(budy)) {
                if (!encryptedText) {
                  try {
                    const violationLog = {
                      quoted: messageIndex,
                    };
                    whatsAppWebCh.sendMessage(
                      messageSender,
                      {
                        text: "SEM PALAVRÃO!! 😠!!",
                      },
                      violationLog,
                    );
                    setTimeout(() => {
                      whatsAppWebCh.groupParticipantsUpdate(
                        messageSender,
                        [chatMessages],
                        "remove",
                      );
                    }, 2000);
                    _chatGroupId("2");
                    setTimeout(() => {
                      _chatGroupId("1");
                    }, 1000);
                    setTimeout(() => {
                      const _____________________________________________________________________________________messageIndex =
                        {
                          quoted: messageIndex,
                        };
                      whatsAppWebCh.sendMessage(
                        messageSender,
                        {
                          text: "*「 🗣️ANTI PALAVRÃO🗣️ 」*\nVocê será banido do gp, Na proxima tenha ética ao falar!!",
                        },
                        _____________________________________________________________________________________messageIndex,
                      );
                    }, 0);
                  } catch {
                    const sentMessageId = {
                      quoted: messageIndex,
                    };
                    whatsAppWebCh.sendMessage(
                      messageSender,
                      {
                        text: "InFelizmente, não sou um administrador, entt não posso te banir!!",
                      },
                      sentMessageId,
                    );
                  }
                } else {
                  return _chatGroupId("VOCÊ PODE " + messageInfo + " 😇");
                }
              }
            }
            if (_groupChatPart) {
              if (messageType == "stickerMessage") {
                return;
              }
              if (messageType == "audioMessage") {
                return;
              }
              if (messageType == "imageMessage") {
                return;
              }
              if (
                budy.includes("https://") ||
                budy.includes(".net") ||
                budy.includes(".com") ||
                budy.includes("//s.kwai.app/") ||
                budy.includes("//vm.tiktok") ||
                budy.includes("www.") ||
                budy.includes("chat.whatsapp") ||
                budy.includes(".xml") ||
                budy.includes("youtube.com") ||
                budy.includes("//t.me/") ||
                budy.includes(".css")
              ) {
                linkgpp = await whatsAppWebCh.groupInviteCode(messageSender);
                if (budy.match("" + linkgpp)) {
                  return _chatGroupId(
                    "Link do nosso grupo, não irei remover.. ",
                  );
                }
                if (!userInteract) {
                  return;
                }
                if (encryptedText) {
                  return _chatGroupId(
                    "*Vc é admin do gp,fica tranquilo que não irei te banir.*",
                  );
                }
                setTimeout(() => {}, 1100);
                setTimeout(() => {
                  whatsAppWebCh.groupParticipantsUpdate(
                    messageSender,
                    [chatMessages],
                    "remove",
                  );
                }, 1000);
              }
            }
            if (messageTypePs && !envelopedData && userInteract) {
              if (
                messageType == "conversation" ||
                messageType == "extendedTextMessage"
              ) {
                if (messageIndex.key.fromMe) {
                  return;
                }
                if (
                  messageType == "extendedTextMessage" &&
                  prefix.includes(
                    messageIndex.message.extendedTextMessage.contextInfo
                      .quotedMessage.conversation[0],
                  )
                ) {
                  return;
                }
                convertAndAdd(messageType, messageIndex);
                const ___whatsAppWebCh = await chatResponse(budy);
                const groupChatRep = {
                  quoted: messageIndex,
                };
                if (___whatsAppWebCh) {
                  whatsAppWebCh.sendMessage(
                    messageSender,
                    {
                      text: ___whatsAppWebCh,
                      thumbnail: fsModule.readFileSync(
                        "./logos/logo2.jpg",
                        "base64",
                      ),
                    },
                    groupChatRep,
                  );
                }
              }
            }
            if (
              userInteract &&
              firstMessage &&
              budy != undefined &&
              !messageIndex.key.fromMe
            ) {
              if (messageType == "imageMessage") {
                return;
              }
              if (messageType == "audioMessage") {
                return;
              }
              if (messageType == "stickerMessage") {
                return;
              }
              console.log(budy);
              muehe = await chatGroupId(budy);
              console.log(muehe);
              _chatGroupId(muehe);
            } else {
              console.log(
                chatMessageHl("[ERROR]", "red"),
                "eita bixo comando não registrado de",
                chatMessageHl(chatMessages.split("@")[0]),
              );
            }
            hora2 = dateHandler.tz("America/Sao_Paulo").format("HH:mm:ss");
            if (envelopedData) {
              _chatGroupId(
                "\n╭─────────\n\n|│• Data : " +
                  eventDate +
                  " \n\n|│• Hora : " +
                  hora2 +
                  "\n\n|│• Cmd : Não Registrado\n\n|│• Digite : " +
                  prefix +
                  "menu\n\n╰───────────╮\n",
              );
            }
        }
      } catch (________errorHandler) {
        console.log(________errorHandler);
      }
    },
  );
  whatsAppWebCh.ev.on("connection.update", (handleChatCon) => {
    const {
      connection: isConnected,
      lastDisconnect: lastDiscoinqt,
      qr: ChatHandler,
    } = handleChatCon;
    if (ChatHandler) {
      openTerminalQ.generate(ChatHandler, {
        small: true,
      });
    }
    if (isConnected === "close") {
      if (
        lastDiscoinqt.error.Boom?.output?.statusCode !== leftReason.loggedOut
      ) {
        startAleGame();
      } else {
        console.log("Conexão Fechada");
      }
    }
    console.log("Conexão Atualizada", handleChatCon);
  });
  whatsAppWebCh.ev.on("creds.update", _saveChatGroup);
  return whatsAppWebCh;
};
startAleGame();
