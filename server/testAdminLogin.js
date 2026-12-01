import 'dotenv/config'

const response = await fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: process.env.ADMIN_EMAIL,
    password: process.env.ADMIN_PASSWORD,
    requestedRole: 'admin'
  })
})

const data = await response.json()

console.log('HTTP Status:', response.status)
console.log('Message:', data.message || 'Login successful')
console.log('User role:', data.user?.role || 'Not returned')
console.log('Token received:', Boolean(data.token))
