
const jwt = require("jsonwebtoken");
const secretKey = "heyiam secret948762376r38";
const idtouserdata = new Map();

const setinfo = (data)=>{
    const payload = {
        email : data.email,
        _id : data._id
    }

   const token = jwt.sign(payload , secretKey);
   return token 

}

const getinfo = (token)=>{
    try {
       const user  =  jwt.verify(token , secretKey );
       return user ; 
    } catch (error) {
       return null;
    }  
}

module.exports = {setinfo , getinfo};