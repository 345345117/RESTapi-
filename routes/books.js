const express= require('express')
const router=express.Router()


let books=[
    {id:1,title:'The Alchemist',author:'paulo coelho',price:300},
    {id:2,title:'Atomatic habit',author:'james clear',price:400}

]

let nextId=3;
 // create the route

 router.get('/',(req,res)=>{
    res.json(books)
 })

 router.get('/:id',(req,res)=>{
    const id=parseInt(req.params.id)
    const book = books.find(b=>b.id===id)
    if(!book){
        return res.status(404).json({error:'book not found'})

    }
    res.json(book);


 })

 //post
 router.post('/',(req,res)=>{
    const {title,author, price}=req.body;
    if(!title||!author||!price){
        res.status(400).json({error:"book not found"})
    }
    const newbook={
        id:nextId++,
        title,
        author,
        price

    }
    books.push(newbook)
    res.status(201).json(newbook)
 })
// put/books/:id replace
router.put('/',(req,res)=>{
    const id= parseInt(req.params.id)
    const index=books.findIndex(b=>b.id===id)
    if(index===-1) return res.status(404).json({error:'not found'})
        books[index]={id,...req.body}
    res.json(books[idx]);

})
//PATCH/book/:id update partial
router.get('/:id',(req,res)=>{
    const id = parseInt(req.params.id)
    const book = books.find(u=>u.id===id)
    if(!book){
        return res.status(404).json({error:'book not found'})
    }
    Object.assign(book,req.body)
    res.json(book)



})


//delete book id
router.get('/:id',(req,res)=>{
    const id=parseInt(req.params.id)
    const index=books.findIndex(b=>b.id===id)
    if(!index===-1) return res.status(404).json({error:'not found'})

    books.splice(index,1)
    res.status(204).send



})
module.exports = router;


