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
exports.createbook= async(req, res)=>{
    try{
        const books= await BOOKS.create(req.body)
    res.status(201).json(books)
}
catch(err){
    res.status(500).json({error:err.message})
    
}
    
    
}
//post delete

exports.Deletebook=async(req, res)=>{
    try{
        await book.findOneAndDelete(req.params.id)
        res.status(204).json()

    }
    catch(err){
        res.status(500).json({error:err.message});
        }

    }

    


