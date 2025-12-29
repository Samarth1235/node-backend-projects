const Book = require('../models/book')
const getAllBooks = async(req,res)=>{
    try{
            const allBooks = await Book.find({});
            if(allBooks?.length>0){
             res.status(200).json({
                success:true,
                message : 'List of books fetched successfully',
                data : allBooks
             })   
            }
            else{
                res.status(404).json({
                    success: false,
                    message:"No book found"
                })
            }
    }catch(e){
        console.log(e);
        res.status(500).json({
            success:false,
            message:'Something went wrong'
        })
    }
};

const getSingleBookById = async(req,res)=>{
    try{
        const getCurrentBookID = req.params.id;
        const bookDetailsByID = await Book.findById(getCurrentBookID);
        if(!bookDetailsByID){
            return res.status(404).json({
                success:false,
                message: 'Book not found'
            })
        }
        res.status(200).json({
            success:true,
            data: bookDetailsByID,
        })
    }
    catch(e){
        console.log(e);
        res.status(500).json({
            success:false,
            message:'Something went wrong'
        })
    }
};

const addNewBook = async(req,res)=>{
    try{
        const newBookFormData = req.body;
        const newlyCreatedBook = await Book.create(newBookFormData)
        if(newBookFormData){
            res.status(201).json({
                success : true ,
                message : 'Book added',
                data : newlyCreatedBook,
            });
        }
    }catch(e){
        console.log(e);
    }
};

const updateBook = async (req, res) => {
    try {
        const updatedBookFormData = req.body;
        const getCurrentBookID = req.params.id;

        const updatedBook = await Book.findByIdAndUpdate(
            getCurrentBookID,
            updatedBookFormData,
            { new: true } // ensures updated document is returned
        );

        if (!updatedBook) {
            return res.status(404).json({
                success: false,
                message: "Book not found with this ID",
            });
        }

        res.status(200).json({
            success: true,
            message: "Book updated successfully",
            data: updatedBook
        });
    } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

const deleteBook = async(req,res)=>{
    try{
        const getCurrentBookID = req.params.id;
        const deletedBook = await Book.findByIdAndDelete(getCurrentBookID);

        if(!deletedBook){
            res.status(404).json({
                success:false,
                message:"Book not found with this ID",
            })
        }
        res.status(200).json({
            success:true,
            data:deletedBook 

        });
    }catch(e){
        console.log(e);
        res.status(500).json({
            success:false,
            message:'Something went wrong'
        })
    }
};

module.exports = {getAllBooks , 
    getSingleBookById , 
    addNewBook , 
    updateBook , 
    deleteBook};

