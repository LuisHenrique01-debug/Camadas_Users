import bcrypt from 'bcrypt';
import userRepository from "../repositories/userRepository.js";

const userService = {
    recuperarusuarios: async () => {
        try {
            const resultado = await userRepository.selecionar();
            return resultado;
        }
        catch (error){
            console.log(error);
            throw new Error("erro ao recuperar usuários: " + error.message);
            
        }
    },
    criarusuario: async (user) => {
        try {
            const resultado = await userRepository.criar(
                user.name, user.email, user.password);
                return resultado;
            }
    catch(error) {
            console.log(error);
            throw new Error("erro ao criar usuário.") 
        }
    },
    deletarusuarios: async (id) => {
        try {
            const resultado = await userRepository.deletar(id)
                return resultado
        }
        catch(error) {
            console.log(error);
            throw new Error("erro ao deletar usuário.")
            
        }
    },
    atualizarusuarios: async (name, email, password, id) => {
        try {
            const resultado = await userRepository.atualizar(name, email, password, id)
            return resultado
        }
        catch(error) {
            console.log(error);
            throw new Error("Erro ao atualizar usuário.")
            
        }
    },
    recuperarusuarioPorEmail: async (email) => {
        try {
            const resultado = await userRepository.selecionarPorEmail(email);
                return resultado;
        }  
        catch (error) {
            throw new  Error("Erro ao recuperar por email: " + error, message)
        }
    },
    hashPassword: async (password) => {
        const hashedPassword = await bcrypt.hash(password, 10);
        return hashedPassword;
    }
}

export default userService;