const express = require('express');
const router = express.Router();
router.route('/write')
.get((req,res)=>{
    res.render('register');
})
.post(async(req,res)=>{
    const {userid, title, content} = req.body;
    if( !userid || !title || !content ) {
        return res.status(400).send('필수값이 입력되지 않았습니다.');
    }
    const dbConn = require('../db/dbConnect');
    try{
        let sql = `insert into user values('${userid}',password('${passwd}'),'${name}','${email}',now())`;
        let [results] = await dbConn.query(sql);
        console.log('사용자 등록 성공:', results);
        return res.render('register_res', {error:false, name: name});
    } catch(err) {
        console.error('쿼리 실행 오류:', err);
        return res.status(400).send('쿼리 실행 오류');
    }
});

module.exports = router;