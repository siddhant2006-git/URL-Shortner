import mongoose from "mongoose";


const ShortURL_schema = new mongoose.Schema({
  Full_Url: {
    type: String,
    required: true,
  },
  Short_URL: {
    type: String,
    required: true,
    index: true,
    unique: true 
  } ,
  Click: {
    type: Number,
    required: true,
    default: 0,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true 
    
  }
  
});

const shortUrl = mongoose.model("shortUrl", ShortURL_schema)

export default shortUrl

