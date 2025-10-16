// ===== BACKEND (Node.js + Express) =====
// Save as: server.js
import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';


const app = express();
app.use(cors());
app.use(express.json());


app.post('/api/contact', async (req, res) => {
const { name, email, message } = req.body;
if (!name || !email || !message) {
return res.status(400).send('All fields are required');
}


try {
const transporter = nodemailer.createTransport({
service: 'gmail',
auth: {
user: 'your_email@gmail.com',
pass: 'your_app_password',
},
});


await transporter.sendMail({
from: email,
to: 'your_email@gmail.com',
subject: `Portfolio Message from ${name}`,
text: message,
});


res.status(200).send('Message sent successfully');
} catch (err) {
console.error(err);
res.status(500).send('Failed to send message');
}
});


app.listen(5000, () => console.log('Server running on http://localhost:5000'));


/* ===== Instructions =====
1. FRONTEND:
- Create a React project with Tailwind (Vite recommended).
- Install dependencies: npm i framer-motion lucide-react
2. BACKEND:
- npm init -y && npm i express cors nodemailer
- Replace 'your_email@gmail.com' and 'your_app_password' with valid credentials.
- Run backend: node server.js
3. Run frontend and backend together, ensure API calls target http://localhost:5000/api/contact.
*/