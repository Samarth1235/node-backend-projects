const express = require('express');
const app = express();

//Middleware
app.use(express.json());
 //Without express.json(), json output will be undefined 
 //Express does not automatically understand JSON.


  
let books = [
    {
        id:'1',
        title:'book1'
    },
    {
        id:'2',
        title:'book2'
    },
    
    {
        id:'3',
        title:'book3'

    },

];



//Intro
app.get('/',(req,res)=>{
    res.json({
        message : 'Welcome to our book store'
    });
})


//Get all books
app.get('/get',(req,res)=>{
    res.json(books);
})


//Get a single book
app.get('/single/:id',(req,res)=>{
    const book = books.find(item=>item.id === req.params.id)
    if(book){
        res.json(book);
    }else{
        res.status(404).json({ message: "Book not found" });
    }
})


/*
📌 Case 1: id stored as string (your current code)
const book = books.find(item => item.id === req.params.id); 

📌 Case 2: id stored as number
 const book = books.find(item => item.id === id);
 */


//add a new book
app.post('/add' , (req,res)=>{
    const newBook = {
        id: String(books.length+1),
        title:`book ${books.length+1}`
    }
    books.push(newBook)
    res.status(200).json(newBook);
})


//update an exsiting book 
app.put('/update/:id', (req, res) => {
    const currentBook = books.find(item => item.id === req.params.id);

    if (!currentBook) {
        return res.status(404).json({ message: "Book not found" });
    }

    if (!req.body || !req.body.title) {
        return res.status(400).json({ message: "Please provide a valid title" });
    }

    currentBook.title = req.body.title;

    res.json({
        message: "Book updated successfully",
        book: currentBook
    });
});


//delete an exsisting book 




const port = 3000;
app.listen(port);





