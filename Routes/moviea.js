const express = require('express');
const fs = require('fs');
const { type } = require('os');
const router = express.Router();

async function readFile(filePath) {
  const data = await new Promise((resolve, reject) => {
    fs.readFile(filePath, (err, data) => {     
        if (err) {
            reject(err);
        }
        else{
            resolve(JSON.parse(data));
        }
     });
    });
    return data;
}

//For Listing Movies
router.get('/',async  (req, res) => {
    const data = await readFile('./server/movies_metadata.json');
    res.status(200).json(data);
  
});

//This route will return a single movie by ID
router.get('/:id', async (req, res) => {
    const movieId = parseInt(req.params.id);
   const movies = await readFile('./server/movies_metadata.json');
  //console.log(movies);
    const movie = movies.find(m => m["id"] === movieId);  
    if (movie) {
        return res.status(200).json(movie);
    } 
    res.status(404).json({"message":"Not Found"} );
   });
  
    
module.exports = router;