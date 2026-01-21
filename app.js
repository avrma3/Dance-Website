const express = require("express");
const path = require("path");
const app = express();
const mongoose = require('mongoose');
const bodyParser = require("body-parser");
mongoose.connect('mongodb://0.0.0.0:27017/Dance' , {useNewUrlParser: true});
const port = 8800;

// Define mongoose schema
var contactSchema = new mongoose.Schema({
    name: String,
    phone: String,
    email: String,
    address: String,
    desc: String,
    date: String
});

var Contact = mongoose.model('Contact', contactSchema);

// EXPRESS SPECIFIC STUFF 
app.use('/static', express.static('static'));// For serving static files
app.use(express.urlencoded())

// PUG SPECIFIC STUFF 
app.set('view engine', 'pug');// set the template engine as pug
app.set('views', path.join(__dirname, 'views'));// set the views directory 

// ENDPOINTS
app.get('/', (req, res) => {
     const Par = { }
    res.status(200).render('home.pug', Par);
});


app.get('/contact', (req, res) => {
     const Par = { }
    res.status(200).render('contact.pug', Par);
});

app.get('/about', (req, res) => {
        const Par = { }
        res.status(200).render('about.pug', Par);
    });

app.get('/services', (req, res) => {
        const Par = { }
        res.status(200).render('services.pug', Par);
    });


app.get('/classinfo', (req, res) => {
        const Par = { }
        res.status(200).render('classinfo.pug', Par);
    });


app.post('/contact', (req, res) => {
    var myData = new Contact(req.body);
    myData.save().then(() => {
        res.send("This item has been saved to the database")
    }).catch(() => {
        res.status(400).send("Item was not saved to the database")
    });

    res.status(200).render('contact.pug');
});


// START THE SERVER
app.listen(port, () => {
    console.log(`The application started successfilly on port ${port}`)
});