import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer }
    from "mongodb-memory-server";
import app from "../app.js";
import User from "../models/User.js";

let mongo;

let token;

beforeAll(async () => {


    mongo =
        await MongoMemoryServer.create();


    await mongoose.connect(
        mongo.getUri()
    );


});

afterAll(async () => {

    await mongoose.connection.close();

    await mongo.stop();

});

test(
    "Public create lead",
    async () => {


        const response =
            await request(app)
                .post("/api/leads/public")
                .send({

                    name: "Krish",

                    email: "krish@test.com",

                    phone: "9999999999",

                    message: "Need product"

                });



        expect(
            response.statusCode
        )
            .toBe(201);



        expect(
            response.body.lead.status
        )
            .toBe("NEW");


    });

test(
    "Member login and access leads",
    async () => {


        await request(app)
            .post("/api/auth/register")
            .send({

                name: "Member",

                email: "member@test.com",

                password: "123456",

                role: "MEMBER"

            });



        const login =
            await request(app)
                .post("/api/auth/login")
                .send({

                    email: "member@test.com",

                    password: "123456"

                });



        token =
            login.body.token;



        const response =
            await request(app)
                .get("/api/leads")
                .set(
                    "Authorization",
                    `Bearer ${token}`
                );



        expect(
            response.statusCode
        )
            .toBe(200);



    });
