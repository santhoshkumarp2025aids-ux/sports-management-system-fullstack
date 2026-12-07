const ratelimit = require("express-rate-limit")

const limiter =ratelimit({
    windowMS:1*60*1000,
    limit:20,
    message:{
        success:false,
        message:"To many requests try after something"
    },
    standardHeaders :"draft-8",
    legacyHeaders:false
})

module.exports=limiter;