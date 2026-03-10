import { fileURLToPath } from "node:url"
import * as path from "node:path"
import ejs from "ejs"
import express from "express"



const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const PORT = parseInt(process.env.PORT) || 3005
const app = express()

const images = [
    {
        imgURL: "/images/pic01.jpg",
    },
    {
        imgURL: "/images/pic02.jpg",
    },
    {
        imgURL: "/images/pic03.jpg",
    },
    {
        imgURL: "/images/pic04.jpg",
    },
    {
        imgURL: "/images/pic05.jpg",
    },
    {
        imgURL: "/images/pic06.jpg",
    },
    {
        imgURL: "/images/pic07.jpg",
    },
    {
        imgURL: "/images/pic08.jpg",
    },
    {
        imgURL: "/images/pic09.jpg",
    },
    {
        imgURL: "/images/pic10.jpg",
    },
    {
        imgURL: "/images/pic11.jpg",
    },
]

const items = [
    { title: "Item1", description: "Ante turpis integer aliquet porttitor.", price: 33.99 },
    { title: "Item2", description: "Vis ac commodo adipiscing arcu aliquet.", price: 19.99 },
    { title: "Item3", description: "Morbi faucibus arcu accumsan lorem.", price: 123.99 },
    { title: "Item4", description: "Vitae integer tempus condimentum.", price: 38.99 },
    { title: "Item5", description: "Ante turpis integer aliquet porttitor.", price: 40.99 },
];


app.use(express.json())

app.use(express.static(path.join(__dirname, "..", "public")))



console.log(__dirname, "..", "public");


app.engine("html", ejs.renderFile)
app.set("view engine", "html")

app.set("views", path.join(__dirname, "views"))



app.get("/", (req, res) => res.render("index", { images }))
app.get("/generic", (req, res) => res.render("generic"))
app.get("/elements", (req, res) => {
    // Total price ni hisoblash
    const total = items.reduce((sum, item) => sum + item.price, 0);

    res.render("elements", { items, total });
});






app.listen(PORT, () => {

    console.info(`Server ready at: ${PORT}`)
})

