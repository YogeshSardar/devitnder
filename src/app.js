const express = require('express');
const app = express();

app.use("/test",(req, res)=>{
    res.send("f");
})
app.listen(3000, () => {
  console.log('Server is  on port 3000');
});