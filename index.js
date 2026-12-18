import express from "express";

const app = express();
const port = 3000;

app.get('/', (_, res) =>{
    res.send("Test: All is OK!");
});
app.post('/', (_,res)=>{
    res.send("Test: All is OK!");
});
app.patch('/', (_,res)=>{
    res.send("Test: All is OK!");
});
app.delete('/', (_,res)=>{
    res.send("Test: All is OK!");
});

app.listen(port, ()=>{
    console.log(`Example running on port ${port}.`);
});