import app from './app.js'

const PORT = 3000

try {
    app.listen( PORT, () => {
        console.log(`Server is running at http://localhost:${PORT}`)
    })
} catch (err) {
    console.log('Server failed to start: ', err)
}