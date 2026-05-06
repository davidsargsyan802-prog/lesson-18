var express = require('express');
const { checkLoginBody } = require('../middlewares/checkLoginBody');
const { readDb } = require('../middlewares/readDB');
var router = express.Router();

/* GET login listing. */
router.get('/login', function(req, res) {
  res.render('login');
});

router.get('/register', checkLoginBody, readDb, async (req, res) => {
    const { validBody, db } = res.locals;
    db.find(u => u.id === req.body.id);
    
})

module.exports = router;
