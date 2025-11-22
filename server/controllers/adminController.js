import jwt from 'jsonwebtoken'
export const adminLogin = async (req, res) => {
    try {
        const {email, password} = req.body;

        if(email !== process.env.ADMIN_EMAIL || password !== process.env.
        ADMIN_PASSWORD){
            return res.json({success: false, message: "Invalid Credentials"})
        }
//token gen
        const token = jwt.sign({email}, process.env.JWT_SECRET)
        res.json({sucess:true, token})

    } catch (error) {
        res.json({sucess:false, message:error.message})
    }
}
//from this req body we get emailid password and then we verify, if the emailid and passwd are same, we will allow the user to login and provide an authentication token