//local host: http://localhost:7807

const express = require("express");
const app = express()
const PORT = 7807

const data = {
    "name": "shruti"
}

app.use(express.json()) //middleware

app.get('/about', (req, res) => {
    console.log("we hit the about route")
    res.send("<h1>about page</h1>")
})
app.post('/data', (req, res) => {
    const newEntry = req.body
    console.log(newEntry);
    data.push(newEntry.name)

    res.status(200).json({
        message: "Data received successfully",
        data: newEntry
    });
    res.status(200)
})
app.get('/', (req, res) => {
    res.status(200).send(`
        <body style="background-color:blue;color:white;text-align:center;">
            <h1>DATA:</h1>
            <p>${JSON.stringify(data)}</p>
        </body>
    `)
})



app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})
