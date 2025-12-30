import { User } from "lucide-react";

const Register = async(req,res)=>{
  try{
    const {fullname,email,password} = req.body;
    if(!fullname|| !email || !password){
      return res.status(401).json({
        message:"Invalid date",
        succes:false
      })
    }
    const user = await User.findOne({email});
    if(user){
      return res.status(401).json({
        message:"This email is already use",
        succes:false,
      })

    }
    await User.create({
      fullname,
      email,
      password
    });

    return res.status(201).json({
    message:"Account created successfully"
  });
  }
  
  catch(error){
    console.log(error);
  }
}