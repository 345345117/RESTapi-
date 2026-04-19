const express=require('express')
const app=express()
// middleware
app.use(express.json())

const bookRoutes=require('./routes/books')
app.use('/books',bookRoutes)

app.get('/',(req,res)=>{
    res.json({message:'Book store API is runing'})
})

let PORT =3000

app.listen(PORT,()=>{
    console.log(`server running${PORT}`)
})

require('dotenv').config();
const mongoose=require('mongoose');

mongoose.connect(process.env.MONGO_URL).then(()=>console.log('MongoDB connected'))
.catch((err=> console.log('DB Error:', err)))

