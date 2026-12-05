import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import 'dotenv/config';
import userService from '../services/userService.js';

const authController = {
    login: async (req, res) => {
        try{
            const {email, password} = req.body;

            const userExists = await userService.recuperarusuarioPorEmail(
                email
            );

            if(!userExists || userExists.lenght === 0){
                return res.status(401).json({
                    message: "Usuário não encontrado"
                })
            }

            const validPassword = await bcrypt.compare(
                password,
                userExists.password
            )
            if(!validPassword){
                return res.status(401).json({
                    message: "Senha inválida!!"
           
             })
            
            }
            const accesstoken = jwt.sign(
                {
                    id: userExists.id,
                    email: userExists.email,
                    name: userExists.name
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: '5m'
                }
            )
            return res.json({
                message: "Login realizado com sucesso",
                token: accesstoken
            })
        }
        catch (error) {
            console.log(error);
            return res.status(500).json({
                message: "Ocorreu um erro no servidor!",
                errormessage: error.message
            })
            
        }
    }
}

export default authController;