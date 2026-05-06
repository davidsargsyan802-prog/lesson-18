var express = require('express');
var router = express.Router();

/* GET register listing. */
router.get('/reg', function(req, res) {
  res.render('reg');
});

module.exports = router;
