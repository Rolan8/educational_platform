
// const fileUpload = require('express-fileupload');

module.exports = {
    filterImage(image,body){
        // let sub = image.name.substring(0,8);
            body.image = "clientImages/" + image
            image.mv("public/" + body.image)
            return body
    }
}