const UserModel = require("../model/user");
const bcryptjs = require("bcryptjs")
 


//By marking the function ass async js knows that some parts of this function will needs extra time to complete
const Register = async (req, res) => {
    //data which we getting from user in req.body
    const body = req.body;
    try {
        //check if username already exists
        //await is used an asyn function and tells js to wait for task to finish before moving on to next line
        const usernameexists = await UserModel.findOne({ UserName:body.UserName })
        if (usernameexists) {
            return res.status(404).json({message:'username already exists' })
        }
        //hasing the passwoed
        const hasedpassword = await bcryptjs.hash(req.body.password,10)
        const saveData =await UserModel.create({
            UserName : body.UserName,
            password : hasedpassword,
            Email : body.Email
        })
        //sending sucess mesg to frontend 
        res.status(200).json({message:"registered sucessfully",data:saveData})
    } catch (error) {
        console.log(error)

res.status(500).json({message:"internal server error"})
    }
}
const Login = async (req, res) => {
const body = req.body;
try {
    console.log(body)
    //check if username exists
    const finduser = await UserModel.findOne({UserName:body.UserName})
    //if it dosent exists sending msg to client
    if(!finduser){
        return res.status(404).json({message:"username already exists"})
    }
    //compare entered password with stored hash password
    const passwordmatch = await bcryptjs.compare(body.password,finduser.password)
    //if password dosent match sending msg to client
    if(!passwordmatch){
        return res.status(404).json({message:"invalid password"})
    }
    res.status(200).json({message:"login sucessfull",data:finduser})
} catch (error) {
    res.status(500).json({message:"internal server error"})
    
}
}

module.exports = { Register, Login }
