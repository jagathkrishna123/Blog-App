

// var imagekit = new ImageKit({
//     publicKey : "",
//     privateKey: "",
//     urlEndpoint: ""
// })

// var ImageKit = require("imagekit");
import ImageKit from "imagekit";

var imagekit = new ImageKit({
  publicKey : process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

export default imagekit