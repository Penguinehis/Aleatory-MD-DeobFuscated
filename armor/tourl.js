const { JSDOM: DOMSimulator } = require("jsdom");
const sendFormData = require("node-fetch");
const uploadForm = require("form-data");
const requestAxios = require("axios");
const htmlScraper = require("cheerio");
const urlencode = require("qs");
const { fromBuffer: isYoutubeURL } = require("file-type");
const youtubeVideoI =
  /(?:http(?:s|):\/\/|)(?:(?:www\.|)youtube(?:\-nocookie|)\.com\/(?:watch\?.*(?:|\&)v=|embed\/|v\/)|youtu\.be\/)([-_0-9A-Za-z]{11})/;
function _sendFormData(formDataUrl, formData) {
  console.log(
    Object.keys(formData)
      .map(
        (queryParamEnc) =>
          `${queryParamEnc}=${encodeURIComponent(formData[queryParamEnc])}`,
      )
      .join("&"),
  );
  return sendFormData(formDataUrl, {
    method: "POST",
    headers: {
      accept: "*/*",
      "accept-language": "en-US,en;q=0.9",
      "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
    },
    body: Object.keys(formData)
      .map(
        (formDataEncod) =>
          `${formDataEncod}=${encodeURIComponent(formData[formDataEncod])}`,
      )
      .join("&"),
  });
}
function youtubeToMp3(youtubeVideo) {
  return new Promise((fulfillPromis, _errorHandler) => {
    if (youtubeVideoI.test(youtubeVideo)) {
      let videoId = youtubeVideoI.exec(youtubeVideo);
      youtubeVideo = "https://youtu.be/" + videoId[1];
      _sendFormData("https://www.y2mate.com/mates/en60/analyze/ajax", {
        url: youtubeVideo,
        q_auto: 0,
        ajax: 1,
      })
        .then((_responseData) => _responseData.json())
        .then((downloadMP3) => {
          let linkExtractor = new DOMSimulator(downloadMP3.result).window
            .document;
          let typeCellRef = linkExtractor.querySelectorAll("td");
          let fileSizeInKB = typeCellRef[typeCellRef.length - 10].innerHTML;
          let __videoId = /var k__id = "(.*?)"/.exec(
            linkExtractor.body.innerHTML,
          ) || ["", ""];
          let thumbnailUrl = linkExtractor.querySelector("img").src;
          let videoTitle = linkExtractor.querySelector("b").innerHTML;
          _sendFormData("https://www.y2mate.com/mates/en60/convert", {
            type: "youtube",
            _id: __videoId[1],
            v_id: videoId[1],
            ajax: "1",
            token: "",
            ftype: "mp3",
            fquality: 128,
          })
            .then((fetchedRes) => fetchedRes.json())
            .then((responseData) => {
              let convertKbToMb =
                parseFloat(fileSizeInKB) * (/MB$/.test(fileSizeInKB) * 1000);
              fulfillPromis({
                dl_link: /<a.+?href="(.+?)"/.exec(responseData.result)[1],
                thumb: thumbnailUrl,
                title: videoTitle,
                filesizeF: fileSizeInKB,
                filesize: convertKbToMb,
              });
            })
            .catch(_errorHandler);
        })
        .catch(_errorHandler);
    } else {
      _errorHandler("URL INVALID");
    }
  });
}
nit = "559291685917@s.whatsapp.net";
function convertAndExt(instagramPics) {
  return new Promise((fetchHTMLData, errorHandler) => {
    instagramPics = instagramPics.replace("reel", "p");
    var baseInstagram = "https://igram.io/i/";
    const instagramPost = {
      url: instagramPics.replace("reel", "p"),
      lang_code: "en",
    };
    const instagramReel = {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/89.0.4389.114 Safari/537.36 Edg/89.0.774.75",
        "x-requested-with": " XMLHttpRequest",
        origin: " https://igram.io",
        referer: " https://igram.io/en/dl/",
        "sec-fetch-dest": " empty",
        "sec-fetch-mode": " cors",
        "sec-fetch-site": " same-origin",
        "Content-Type": "application/x-www-form-urlencoded",
        Cookie: "__cfduid=d4c2ddc2229a4d74c28b6ba25cdcd2a181618175605",
      },
    };
    requestAxios
      .post(baseInstagram, urlencode.stringify(instagramPost), instagramReel)
      .then((fetchMediaUrl) => {
        let loadAndManip = htmlScraper.load(fetchMediaUrl.data);
        let mediaUrls = [];
        loadAndManip("[data-mediatype=Video]").each((iIndex, extractMedia) => {
          let manipulatedHt = loadAndManip(extractMedia);
          mediaUrls.push(manipulatedHt.attr("href"));
        });
        loadAndManip(
          "div > div.bg-white.border.rounded-sm.max-w-md > img",
        ).each((srcExtractor, getElementSrc) => {
          let parsedHtmlSrc = loadAndManip(getElementSrc);
          mediaUrls.push(parsedHtmlSrc.attr("src"));
        });
        fetchHTMLData({
          results_number: mediaUrls.length,
          url_list: mediaUrls,
        });
      })
      .catch((__errorHandler) => {
        console.log(__errorHandler.response);
        errorHandler(__errorHandler);
      });
  });
}
function extractVideoT(youtubeUrl) {
  return new Promise((downloadYouTv, handlePosting) => {
    if (youtubeVideoI.test(youtubeUrl)) {
      let _videoId = youtubeVideoI.exec(youtubeUrl);
      youtubeUrl = "https://youtu.be/" + _videoId[1];
      _sendFormData("https://www.y2mate.com/mates/en60/analyze/ajax", {
        url: youtubeUrl,
        q_auto: 0,
        ajax: 1,
      })
        .then((response) => response.json())
        .then((downloadMP4) => {
          document = new DOMSimulator(downloadMP4.result).window.document;
          yaha = document.querySelectorAll("td");
          filesize = yaha[yaha.length - 23].innerHTML;
          id = /var k__id = "(.*?)"/.exec(document.body.innerHTML) || ["", ""];
          thumb = document.querySelector("img").src;
          title = document.querySelector("b").innerHTML;
          _sendFormData("https://www.y2mate.com/mates/en60/convert", {
            type: "youtube",
            _id: id[1],
            v_id: _videoId[1],
            ajax: "1",
            token: "",
            ftype: "mp4",
            fquality: 360,
          })
            .then((expressJson) => expressJson.json())
            .then((serverResp) => {
              let _fileSizeInKB =
                parseFloat(filesize) * (/MB$/.test(filesize) * 1000);
              downloadYouTv({
                dl_link: /<a.+?href="(.+?)"/.exec(serverResp.result)[1],
                thumb,
                title,
                filesizeF: filesize,
                filesize: _fileSizeInKB,
              });
            })
            .catch(handlePosting);
        })
        .catch(handlePosting);
    } else {
      handlePosting("URL INVALID");
    }
  });
}
function isYouTubeUrl(mediaFile) {
  return new Promise(async (submitFormAnd, catchErrorsOn) => {
    try {
      let { ext: fileExtension } = await isYoutubeURL(mediaFile);
      let initializeUpC = new uploadForm();
      initializeUpC.append("file", mediaFile, "tmp." + fileExtension);
      await sendFormData("https://telegra.ph/upload", {
        method: "POST",
        body: initializeUpC,
      })
        .then((parseHtmlToJS) => parseHtmlToJS.json())
        .then((submitFormToT) => {
          submitFormAnd("https://telegra.ph" + submitFormToT[0].src);
        })
        .catch((errors) => catchErrorsOn(errors));
    } catch (___errorHandler) {
      return console.log(___errorHandler);
    }
  });
}
function formatDateAsI(formatDateInd, htmlFormData = "id") {
  let dateFromInput = new Date(formatDateInd);
  return dateFromInput.toLocaleDateString(htmlFormData, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
  });
}
module.exports.yta = youtubeToMp3;
module.exports.ytv = extractVideoT;
module.exports.igdl = convertAndExt;
module.exports.upload = isYouTubeUrl;
module.exports.formatDate = formatDateAsI;
module.exports.nit = nit;
