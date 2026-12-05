import User from "../models/User.js";
import userService from "../services/userService.js";

const userController = {
    selecionar: async (req, res) => {
        try {
            const resultado = await userService.recuperarusuarios();
            res.status(200).json({
            message: "Usuários recuperados com sucesso!",
            data: resultado
        })
    }
        catch(error) {
            console.log(error);
            res.status(500).json({
                message: "Error ao recuperar usuários",
                "error": error.message
            })
        }
    },
    criar: async ( req, res ) => {
        const { name, email, password } = req.body;
        
        const hashedPassword = await userService.hashPassword(password);

        const user = new User(name, email, hashedPassword);


        try {
            const resultado = await userService.criarusuario(user);
            res.status(201).json({
                message: "Usuário criado com sucesso!"
            })
        }
        catch(error) {
            console.log(error);
            res.status(500).json({
                message: "Erro ao criar usuário.",
                error: error.message
            })
        }
    },
    deletar: async ( req, res ) => {
        const { id } = req.params;
        try {
            const resultado = await userService.deletarusuarios(id);
            res.status(200).json({
                message: "Sucesso ao deletar usuário..."
            })

        }
        catch(error) {
            console.log(error);
            res.status(500).json({
                message: "Erro ao excluir usuário.",
                error: error.message
            })
            
        }
    },
    atualizar: async (req, res) => {
        const { id } = req.params;
        const {name, email, password} = req.body;

        try {
            const resultado = await userService.atualizarusuarios(name, email, password, id);
            res.status(202).json({
                message: "Sucesso ao atualizar usuário."
            })
        }
        catch {
            console.log(error);
            res.status(500).json({
                message: "Erro ao atualizar usuário...",
                error: error.message
            })
            
        }
    }
}



export default userController;