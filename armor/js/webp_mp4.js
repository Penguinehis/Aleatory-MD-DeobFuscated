const postAndConver = require("node-fetch");
const FormDataUtil = require("form-data");
const { JSDOM: simulatedDOM } = require("jsdom");
async function convertWebPTo(tempImageData) {
  let prepareFormTo = new FormDataUtil();
  prepareFormTo.append("new-image-url", "");
  prepareFormTo.append("new-image", tempImageData, "image.webp");
  let postUrlAndCon = await postAndConver("https://s6.ezgif.com/webp-to-mp4", {
    method: "POST",
    body: prepareFormTo,
  });
  let imageToMP4URL = await postUrlAndCon.text();
  let { document: mp4DocumentRe } = new simulatedDOM(imageToMP4URL).window;
  let formData = new FormDataUtil();
  let _convertWebPTo = {};
  for (let __convertWebPTo of mp4DocumentRe.querySelectorAll(
    "form input[name]",
  )) {
    _convertWebPTo[__convertWebPTo.name] = __convertWebPTo.value;
    formData.append(__convertWebPTo.name, __convertWebPTo.value);
  }
  let convertedMP4 = await postAndConver(
    "https://ezgif.com/webp-to-mp4/" + _convertWebPTo.file,
    {
      method: "POST",
      body: formData,
    },
  );
  let processedWebp = await convertedMP4.text();
  let { document: windowRef } = new simulatedDOM(processedWebp).window;
  return new URL(
    windowRef.querySelector("div#output > p.outfile > video > source").src,
    convertedMP4.url,
  ).toString();
}
module.exports = convertWebPTo;
