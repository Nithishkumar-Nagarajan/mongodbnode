const exp=require("express");
const mongo=require("./dbconnection") 

const app=exp();

app.use(exp.json());

app.post("/postdata",async(req,res)=>{


    const getdata=req.body;

    const db= await mongo();
const collect = await  db.collection("student");

const storedb=await  collect.insertOne(getdata);

res.json({message:"posted"});

})
app.get("/getdata",async (req,res)=>{

    const db = await mongo();
    const collect = db.collection("student");

    const getdatas = await collect.find().toArray();

    res.json(getdatas);




})
app.put("/updatedata", async (req, res) => {
    const db = await mongo();
    const collect = db.collection("student");


    const updata = await collect.updateOne(
        { DOC: req.body.DOC },
        { $set: { Name: req.body.Name } }
    );


    res.json({
        message: "Updated successfully",
        result: updata
    });
})
app.delete("/deletedata",async (req,res)=>{
const db = await mongo();
    const collect = db.collection("student");

        const deletdata = await collect.deleteMany({});
   res.json({message:"Deleted!"})
}).listen(9001,()=>{

    console.log("Server connected!")
});