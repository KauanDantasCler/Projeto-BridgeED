import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';


class AuthService {
    constructor(UserRepository) {
        this.UserRepository = UserRepository;
    }

    async registerUser(email, password, name) {
        if ( !email || !password || !name) {
            throw new Error("Email, senha e nome são obrigatorios");
        }

        const existingUser = await this.UserRepository.findUserByEmail(email);
        if (existingUser) {
            throw new Error("Usuário já cadastrado!");
        }

        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        const newUser = await this.UserRepository.createUser({
            email,
            password: hashedPassword,
            name
        });

        return {message: "Usuário registrado com sucesso!"};

    }

    async loginUser(email, password) {
        if ( !email || !password) {
            throw new Error("Email e senha são obrigatorios");
        }

        const user = await this.UserRepository.findUserByEmail(email);
        if (!user) {
            throw new Error("Usuário não encontrado!");
        }

        const passwordMatch = await bcrypt.compare(password, user.password)

        if (!passwordMatch) {
            throw new Error("Senha incorreta!");
        }

        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

        return { token };
    }
}

export default AuthService;