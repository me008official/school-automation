import bcrypt from "bcryptjs"

export const verifyHash= async (a,b)=>{
    const res = await bcrypt.compare(a,b) 
    return res
}