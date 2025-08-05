const express=require('express');
const {connectToMongoDB}=require("./connect")
const URL=require('./models/url')
const urlRoute=require("./routes/url")
const cookieParser=require('cookie-parser')
const {checkForAuthentication,restrictTo}=require('./middlewares/auth')
const path=require('path')
const app=express();
const staticRoute=require('./routes/staticRouter')
const userRoute=require('./routes/user')
const PORT=8001;


app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use(checkForAuthentication)


app.get('/url/:shortid',async (req,res)=>{
const shortId=req.params.shortid;
const entry=await URL.findOneAndUpdate({
shortId
},{$push:{
visitHistory:{timestamp:Date.now(),}
},
});
res.redirect(entry.redirectURL)
})


connectToMongoDB('mongodb+srv://asmatzahra:asmat51214@cluster0.z7joqdt.mongodb.net/url_shortner?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => {
      console.log(`Server started at PORT: ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });


app.set("view engine","ejs");

app.set('views',path.resolve('./views'))

app.get("/test",async(req,res)=>{
  const allUrls=await URL.find({});
  return res.render('home',{
    urls:allUrls,
  })
})

app.use('/',staticRoute);
app.use('/url',restrictTo(["NORMAL","ADMIN"]),urlRoute);
app.use('/user', userRoute);