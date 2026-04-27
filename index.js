const express = require('express')
const bodyParser = require('body-parser')
const app = express()
const port = 3000

const { url } = require('inspector')

app.use(bodyParser.json())

// biar bisa akses folder public
app.use(express.static('Public'))

app.get('/', (req, res) => {
  console.log('ini adalah landingPage')
  res.sendFile(path.join(__dirname, 'Public/index.html'))
})

app.post('/login', (req, res) => {
  console.log({reqDariFrontEnd: req.body})
  res.sendFile(path.join(__dirname, 'Public/login.html'))
})

app.put('/username', (req, res)=> {
  console.log({updateUsername: req.body})
  res.send('update username berhasil')
  const namaUserLama = req.body.username
  const namaUserBaru = req.body.new_username
})

app.get('/testQuery', (req, res) => {
  console.log({testParam: req.query})
  const namaUser = req.query.name
  const alamarUser = req.query.alamat
  if(namaUser === namaDariDbExist) {
    res.status(400).send('akun anda sudah di daftarkan')
  }
  res.send(`halo ini adalah routes testQuery, nama kamu adalah ${namaUser}, dan kamu tinggal di ${alamarUser}`)
})


app.listen(port, () => {
    console.log(`Server nyala di http://localhost:${port}`);
});                                                                                  