var express = require('express');
var router = express.Router();
const { checkBody } = require('../middlewares/checkBody');
const { readDb } = require('../middlewares/readDB');
const { createPath } = require('../helpers');
const fs = require('fs').promises;

/* post register listing. */
router.get('/reg', function(req, res) {
  res.render('reg');
});

router.post('/register', checkBody, readDb, async (req, res) => {
  try {
        const { validBody, db } = res.locals;
        validBody.id = Date.now();
        validBody.isLogin = false;
        delete validBody.repeat_password;
        
        db.push(validBody);
        await fs.writeFile(createPath('db', 'db.json'), JSON.stringify(db, null, 2))
        
        return res.redirect('/login');
      } catch(err) {
        console.error(err);
        res.status(400).set({
          'content-type' : 'application/json',
          'Cache-Control' : 'no-store'
        }).json({ message : "error : user is not created." })
      }
})

module.exports = router;
