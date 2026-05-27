class UserController {
    constructor(userService) {
        this.userService = userService;
    }

    async register(req, res) {
        try {
            const { email, password, name} = req.body;
            const result = await this.userService.registerUser(email, password, name);
            res.status(201).json(result);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async login(req, res) {
        try {
            const { email, password} = req.body;
            const result = await this.userService.loginUser(email, password);
            res.status(200).json(result);
        }
        catch (error) {
            res.status(400).json({ error: error.message});
        }
    }
}
export default UserController;
