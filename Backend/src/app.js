const express = require('express');
const app = express();
const multer = require('multer');
const cors = require('cors')
app.use(cors())
app.use(express.json());
const upload = multer({ storage: multer.memoryStorage() })/*is case ma hum multer islie istemal krenge bcz app.use(express.json()) hamare pass sirif raw text ke lie hota ha lekin is case ma hum file send kr rahe ha so file ko read krne ka uske operations kaafi different hote ha as compare to normal raw text islie hum yaha multer ka instemaal karenge uske lie pehle hum npm i multer krke package download krenge then hum usko istemaal krenge aur uske lie humne jo command line 4 and 5 ma likhi ha uski zaroorat paregi */
const uploadFile = require('./services/storage.services');
const postModel = require('./models/post.model')
app.post('/create-post', upload.single("image"), async (req, res) => {
       console.log(req.body);
       console.log(req.file);
       const result = await uploadFile(req.file.buffer)
       const post = await postModel.create({
              image: result.url,
              caption: req.body.caption
       })
       return res.status(201).json({
              message: 'File And Captions Uploaded',
              post
       })

})
app.get('/post', async (req, res) => {
       const post = await postModel.find()
       return res.status(200).json({
              message:'displayed Successfully',
              post
       })
})

module.exports = app;
