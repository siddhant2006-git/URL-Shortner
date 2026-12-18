import express from "express"
import { nanoid } from "nanoid"
import connectDB from "./src/config/mongo.config.js"
import shortUrl from "./src/models/schema.js"
const app = express()


// app.use - it is used to tell about the middleware can be registed in the application .

app.use(express.json())
app.use(express.urlencoded ({extended:true}))


// listen - it is method of express which are used to http server making incoming request to them .
// send - it is method used for send reponse for  the http from server to client 

app.get("/api/create", (req, res) => {
  const url=req.body 
  const shortUrl = res.send(nanoid(7))
  const newUrl = new urlSchema({
    OriginalUrl: url,
    shortUrl :shortUrl
  });
  newUrl.save()
  res.send(nanoid)


  

})


app.listen(5000, () => {
  connectDB()
  console.log("server is running to http://localhost:5000 ")
})


// get - redirection 
// post -create short url 
