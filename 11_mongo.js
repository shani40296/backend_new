const express = require('express')
const app = express();

const userModel = require('./usermodel');

app.get('/', (req, res) =>{
res.send("hey")
});

app.get('/create',async (req, res) =>{
 let creteduser = await userModel.create({
    name: "harsh",
    email: "harch@gmailcom",
    username:"harsh"
   
})
res.send(creteduser);
});

app.get('/update',async (req, res) =>{
let updateduser = await userModel.findOneAndUpdate({username:"harsh"}, {name:"harsh sharma new"}, {new:true})

 res.send(updateduser);
});

app.get("/read", async (req, res) => {
   let users = await userModel.find();
   res.send(users);
})

 app.get("/delete", async (req, res) =>{
     let users = await userModel.findOneAndDelete({username:"harsh"})
     res.send(users);
 })
app.listen(3000);