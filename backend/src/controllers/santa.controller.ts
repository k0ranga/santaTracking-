import {getSantaLocation} from "../services/santa.service.js";

export const getSantaLocationController = async (req: Request , res: Response) =>{
    try{
        const 

    }catch(e){
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Server issue",
        })
    }
}