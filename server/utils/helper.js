const path = require('path'); // Node.js built-in module used for handling file paths safely. public/images/file.png
const uuid = require("uuid").v4;  // Generates random unique ID.  we dont want original name of images that we upload.


module.exports = {
    success: function (res, message = "", body = {}) {
        return res.status(200).json({
            success: true,
            status: 200,
            message: message,
            body: body
        });
    },
    failure: function (res, message = "", body = {}) {
        return res.status(400).json({
            success: false,
            status: 400,
            message: message,
            body: body
        });
    },
    error: function (res, message = "", body = {}) {
        return res.status(403).json({
            success: false,
            status: 403,
            message: message,
            body: body
        });
    },
    forbidden: function (res, message = "", body = {}) {
        return res.status(402).json({
            success: false,
            status: 402,
            message: message,
            body: body
        });
    },

    // for image upload
    fileUpload: async (file) => {
        if (!file) return null;

        try {
            const extension = path.extname(file.name);
            const filename = uuid() + extension;
            const uploadPath = path.join(process.cwd(), "public", "images", filename);

            await file.mv(uploadPath);

            return `/images/${filename}`;
        } catch (err) {
            throw err;
        }
    },

      // the validator is imported but this logic is custom here for that validator. The validator library only validates data,
    //  but it does not decide how your API should return errors.
   
    checkValidation: async (v) => {
        var errorsResponse;
        const match = await v.check().then(function (matched) {
            if (!matched) {
                var valdErrors = v.errors;
                var respErrors = [];
                Object.keys(valdErrors).forEach(function (key) {
                    if (valdErrors && valdErrors[key] && valdErrors[key].message) {
                        respErrors.push(valdErrors[key].message);
                    }
                });
                errorsResponse = respErrors.length > 0 ? respErrors[0] : '';
            }
        });
        return errorsResponse;
    },

       // getting the current time  , but in unix time format.  using this way becuase diffrent countries have diffrent time zones , hence a number string 
    unixTimestamp: function () {
        var time = Date.now();
        var n = time / 1000;
        return (time = Math.floor(n));
    },
    
}