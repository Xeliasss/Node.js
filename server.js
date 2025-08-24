const express = require("express");
const {task} = require('./task.js');
const invetory = require("./inventory.js");

const server = express();

server.use(express.json());

server.get("/inventory",(req,res)=>{
    res.json(invetory);
});

server.post("/inventory",(req,res)=>{
    const newitem = req.body;
    newitem.id = invetory.length +1;
    invetory.push(newitem);
    res.json({message:'Product added',item: newitem});
});

server.put('/inventory/:id',(req,res)=>{
    const id = Number(req.params.id);
    const item = invetory.find((item)=>item.id ===id);

    if(!item){
        res.status(404).json({message:'item not found'});
    }else{
        Object.assign(item,req.body)
        res.json({message:'item update',item})
    }

});

server.delete('/inventory/:id',(req,res)=>{
    const id = Number(req.params.id);
    const item = invetory.findindex((item)=>item.id ===id);

    if(index === -1){
        return res.status(404).json({message:'item not found'});
    }

    const deleteditem = invetory.splice(indexm,1)[0];
    res.json({message:'item deleted',item:deleteditem})
    
});






server.listen(3005);
