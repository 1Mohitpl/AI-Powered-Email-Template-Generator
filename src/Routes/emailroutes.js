const express = require("express");
const generateEmail = require("../Controller/emailController.js");

const router = express.Router();

router.post("/generate", generateEmail);

module.exports =  {
    router
}