const express = require('express')
const app = express()
const port = 3000

app.get('/',(req,res)=>{
    res.send('Um homem nao pode esculpir a si mesmo sem se ferir, pois ao mesmo tempo que é o marmore tambem é o escultor')
})

app.listen(port, () =>{
    console.log(`executando porta: ${port}`)
})