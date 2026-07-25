import express from "express";

import {
    getUsers,
    getUserById,
    updateUserRole,
    updateUser,
    deleteUser
}
from "../controllers/userController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get(
    "/",
    authMiddleware,
    roleMiddleware("ADMIN"),
    getUsers
);

router.get(
    "/:id",
    authMiddleware,
    roleMiddleware("ADMIN"),
    getUserById
);

router.put(
    "/:id/role",
    authMiddleware,
    roleMiddleware("ADMIN"),
    updateUserRole
);

router.put(
    "/:id",
    authMiddleware,
    updateUser
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("ADMIN"),
    deleteUser
);



export default router;