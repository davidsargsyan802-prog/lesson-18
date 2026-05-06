var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res) {
  if (!req.user) {
    return res.redirect('/reg');
  }
  res.render('index');
});

module.exports = router;
