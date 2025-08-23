const express = require("express");
const path = require("path");
const app = express();
const fs = require("fs");

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine","ejs");

app.get("/",(req, res)=>{
    fs.readdir(`./files`, (err, files)=>{
        console.log(files);
        res.render("index",{files:files}); 
    })
})
app.post("/create",(req, res)=>{
    console.log(req.body);
    fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`,req.body.details,(err)=>{
        res.redirect("/");
    })
})
app.get("/file/:filename",(req, res)=>{
    fs.readFile(path.join(__dirname, "files", req.params.filename),"utf-8",(err, filedata)=>{
        res.render("show", {
            filename: req.params.filename,
            filedata: filedata
        })
    })
})
app.get("/edit/:filename",(req, res)=>{
   res.render("edit", {filename: req.params.filename});
})

app.post("/edit", (req, res)=>{
    fs.rename(`files/${req.body.prevName}`,`files/${req.body.newName}`, (err)=>{
        res.redirect("/");
    })
})


app.listen("3000");