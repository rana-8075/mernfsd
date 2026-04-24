const express =require ('express')
require('./Connection')
var stumodel=require("./model/student")
var cors =require('cors')

const app = express()
app.use(express.json())
app.use(cors())

app.get('/', (req, res) => {
  res.send('Hello World')
})

app.get('/trail', (req, res) => {
  res.send('this is a trail API')
})

app.post("/add",(req,res)=>{
    stumodel(req.body).save()
res.send("Data added")
})

//view Api
app.get("/view",async(req,res)=>{
    var data=await stumodel.find()
    res.send(data)
 })
 //update Api
app.put("/edit/:id", async(req, res) => {
    await stumodel.findByIdAndUpdate(req.params.id, req.body)
    res.send('Data updated')
})
//delete Api
app.delete("/remove/:id", async(req, res) => {
    await stumodel.findByIdAndDelete(req.params.id)
    res.send('Data deleted')
})    





app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})
