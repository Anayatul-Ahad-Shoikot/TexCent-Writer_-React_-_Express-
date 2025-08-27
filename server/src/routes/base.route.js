import { Router } from "express"
import getAccentedText from "../controllers/accent.controller.js"

const baseRoute = Router()

baseRoute.get('/', (req, res) => {
    res.json( { msg: "Hello Express"})
})

baseRoute.post('/accentwriter', getAccentedText)

export default baseRoute