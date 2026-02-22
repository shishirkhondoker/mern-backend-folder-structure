import { TokenDecode } from "../utility/TokenUtility.js";

export default (req,res,next)=>{
    let token = req.headers["token"];
   
    let decode = TokenDecode(token);
    if(decode ===null){
        return res.status(401).json({message:"Unauthorize"});
    }
    else{
        let email = decode.email;
        let user_id = decode.user_id;

        req.headers.email=email;
        req.headers.user_id = user_id;
        next();
    }
    
}