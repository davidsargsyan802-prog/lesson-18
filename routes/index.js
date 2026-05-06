var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/reg', function(req, res) {
  res.render('reg');
});




module.exports = router;
