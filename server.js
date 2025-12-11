const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));

const jsonFilePath = path.join(__dirname, "data", "CVdata.json");

function readCvData(response, onSuccess) {
    fs.readFile(jsonFilePath, "utf8", (error, dataFromFile) => {
        if (error) {
            console.error("Failed to read from file", error);
            return response.status(500).send("Failed to read from file");
        }

        try {
            const jsonData = JSON.parse(dataFromFile);
            onSuccess(jsonData);
        } catch (parseError) {
            console.error("Failed to parse JSON", parseError);
            return response.status(500).send("Failed to parse JSON");
        }
    });
}

app.get("/", (request, response) => {
    readCvData(response, (jsonData) => {
        response.render("index", { CV: jsonData });
    });
});

app.get("/data.json", (request, response) => {
    readCvData(response, (jsonData) => {
        response.json(jsonData);
    });
});

app.listen(PORT, () => {
    console.log("Server is running on port: " + PORT)
});
