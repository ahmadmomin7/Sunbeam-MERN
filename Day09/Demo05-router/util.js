const { Router } = require("express")

function success(data) {
    return{success: success , data}
}
function error(message) {
    return{error : error , message}
    
}

module.exports = {success,error}