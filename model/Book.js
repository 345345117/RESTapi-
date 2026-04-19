
const mongoose= require('mongoose')


const bookschema= new mongoose.Schema({
    title:{type:String,
        require:true

    },

    author:{type:String,
        require:true
        
    },
    price:{type:Number,
        requare:true
    },
    createdAt:{
        type:Date,
        default:Date.now
    }

})
module.exports=mongoose.model('Book',bookschema)
