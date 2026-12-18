import express from "express";

const app = express();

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

export default app;