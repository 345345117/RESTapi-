const book=require('../model/Book')

exports.getAllbooks=async (req,res)=>{
    try{
        const books= await Book.find();
        res.json(books)
    }

    catch(err){
        res.status(500).json({error: err.message})

    }
}

// POST cerated book
