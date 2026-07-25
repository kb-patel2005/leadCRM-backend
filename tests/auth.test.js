import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

import app from "../app.js";

import User from "../models/User.js";


let mongo;

beforeAll(async () => {

    mongo = await MongoMemoryServer.create();


    await mongoose.connect(
        mongo.getUri()
    );

});

afterAll(async () => {

    await mongoose.connection.close();

    await mongo.stop();

});

afterEach(async () => {

    await User.deleteMany();

});

describe(
    "Authentication Test",
    () => {
        test("User Register",
            async () => {

                const response =
                    await request(app)
                        .post("/api/auth/register")
                        .send({
                            name: "John",
                            email: "john@test.com",
                            password: "123456",
                            role: "MEMBER"
                        });

                expect(response.statusCode)
                    .toBe(201);

                expect(response.body.message)
                    .toBe("User created");
            });

        test(
            "User Login",
            async () => {
                await request(app)
                    .post("/api/auth/register")
                    .send({
                        name: "Admin",
                        email: "admin@test.com",
                        password: "123456",
                        role: "ADMIN"
                    });

                const response =
                    await request(app)
                        .post("/api/auth/login")
                        .send({

                            email: "admin@test.com",

                            password: "123456"

                        });

                expect(response.statusCode).toBe(200);

                expect(response.body.token).toBeDefined();

            });


    });