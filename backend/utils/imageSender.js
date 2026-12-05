const multer = require('multer');

const imageStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploadImages/');
  },

  filename: function (req, file, cb) {
    let uniqueImagenames = 'image'+'-'+Date.now()
    cb(null, uniqueImagenames + "-" + file.originalname);
  }
});

const upload = multer({ storage: imageStorage });

module.exports =upload