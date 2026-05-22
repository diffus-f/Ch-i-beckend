const express = require('express')
const axios = require('axios')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

const API_KEY = process.env.CHAI_API_KEY

app.post('/chat', async (req, res) => {

    try {

        const response = await axios.post(
            'https://api.chai-research.com/v1/chat',
            {
                message: req.body.message
            },
            {
                headers: {
                    Authorization: `Bearer ${API_KEY}`,
                    'Content-Type': 'application/json'
                }
            }
        )

        res.json(response.data)

    } catch (e) {

        console.log(e.response?.data)

        res.status(500).json({
            error:'API error'
        })
    }
})

app.get('/',(req,res)=>{
    res.send('Backend works')
})

const PORT =
process.env.PORT || 3000

app.listen(PORT, ()=>{
    console.log('Server started')
})