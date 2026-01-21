const express = require("express");
const path = require("path");
const app = express();
const port = 8000;


// EXPRESS SPECIFIC STUFF 
app.use('/static', express.static('static'));// For serving static files
app.use(express.urlencoded())

// PUG SPECIFIC STUFF 
app.set('view engine', 'pug');// set the template engine as pug
app.set('views', path.join(__dirname, 'views'));// set the views directory 


// ENDPOINTS
app.get('/', (req, res) => {
        const Par = {  }
    res.status(200).render('index.pug', Par);
});

// START THE SERVER
app.listen(port, () => {
    console.log(`The application started successfilly on port ${port}`)
});