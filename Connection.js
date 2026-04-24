const mongoose = require('mongoose');

mongoose.connect("mongodb+srv://fathimarana:RaNa@cluster0.hx2dsbq.mongodb.net/?appName=Cluster0")
.then(() => {
    console.log("Connected");
})
.catch((err)=> {
    console.log(err)
})