const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Contact =
require("./models/Contact");

const app = express();

/* MIDDLEWARE */

app.use(cors());

app.use(express.json());

/* DATABASE */

mongoose.connect(
"mongodb://127.0.0.1:27017/mehrajtech"
)

.then(()=>{

  console.log("MongoDB Connected");

})

.catch((error)=>{

  console.log(error);

});

/* HOME ROUTE */

app.get("/",(req,res)=>{

  res.send("Backend Running");

});

/* CONTACT ROUTE */

app.post("/contact",
async(req,res)=>{

  try{

    const {name,email,message}
    = req.body;

    const newContact =
    new Contact({

      name,
      email,
      message

    });

    await newContact.save();

    res.status(200).json({

      success:true,

      message:
      "Message Sent Successfully"

    });

  }catch(error){

    console.log(error);

    res.status(500).json({

      success:false,

      message:"Server Error"

    });

  }

});

/* SERVER */

app.listen(5000, ()=>{

  console.log(
    "Server Running On Port 5000"
  );

});