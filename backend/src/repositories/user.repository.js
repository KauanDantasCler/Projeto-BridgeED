import { PrismaClient } from '../generated/prisma/index.js'

import dotenv from "dotenv";
dotenv.config();


const prisma = new PrismaClient()
const UserRepository = {

    async createUser(data) {
        return await prisma.user.create({
            data,
        });
    },

    async findUserByEmail(email) {
        return await prisma.user.findUnique({
            where: { email },
        });
    },

    async findUserById(id) {
        return await prisma.user.findUnique({
            where: { id },
        });
    },
};

export default UserRepository;