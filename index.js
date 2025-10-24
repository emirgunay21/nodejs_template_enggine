const express = require('express');
const path = require('path');
const app = express();

// Set EJS as templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use('/photo', express.static('photo'))
app.use( express.static('css'))

app.get('/', (req, res) => { res.render('home');

});
app.get('/productDetails', (req, res) => { res.render('productDetails');
});

app.get('/productFilterPage', (req, res) => { res.render('productFilterPage');
});
app.get('/productPage', (req, res) => { res.render('productPage');
});

app.get('/ShoppingCard', (req, res) => { res.render('ShoppingCard');

});

app.get('/ShoppingCart', (req, res) => { res.render('ShoppingCart');

});

app.get('/Step1', (req, res) => { res.render('Step1');

});

app.get('/Step2', (req, res) => { res.render('Step2');

});

app.get('/Step3', (req, res) => { res.render('Step3');  });


const server = app.listen(4000, function () {
    console.log('listening to port 4000')
});