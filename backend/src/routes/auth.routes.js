import { Router } from "express";
import UserController from "../controllers/auth.controller.js";
import UserRepository from "../repositories/user.repository.js";
import AuthService from "../services/auth.service.js";
import { LoginUserSchema, RegisterUserSchema } from "../validators/auth.validator.js";

const router = Router();

const userRepository = UserRepository;
const authService = new AuthService(userRepository);
const userController = new UserController(authService);

router.post("/register", async (req, res) => {
    try {
        const validatedData = RegisterUserSchema.parse(req.body);
        await userController.register({ body: validatedData }, res);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.post("/login", async (req, res) => {
    try {
        const validatedData = LoginUserSchema.parse(req.body);
        await userController.login({ body: validatedData }, res);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

export default router;