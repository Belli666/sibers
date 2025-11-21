const express = require("express");
const mysql = require("mysql2");
const nodemailer = require("nodemailer");
const cors = require("cors");
const http = require("http");
const WebSocket = require("ws");

const app = express();
app.use(cors());
app.use(express.json());

//MySQL--------------------------
const pool = mysql.createPool({
  host: "localhost",
  user: "root",//<-- user mysql (default is root)
  password: "",//<-- mysql password your
  database: "sibers",
  connectionLimit: 5
});

//WebSocket----------------------
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

//userId - ws-------------------------------
let clients = new Map();

wss.on("connection", (ws) => {
  ws.on("message", (raw) => {
    let data = JSON.parse(raw);

    //user connected
    if (data.type === "connect") {
      clients.set(data.userId, ws);
      return;
    }
    //user sends a message
    if (data.type === "sendMessage") {
      const { from, to, message } = data;

      pool.query(
        "INSERT INTO messages (id_user1, id_user2, message) VALUES (?, ?, ?)",
        [from, to, message],
        (err) => {
          if (err) console.log(err);

          //push to receiver
          let receiver = clients.get(to);
          if (receiver && receiver.readyState === WebSocket.OPEN) {
            receiver.send(JSON.stringify({
                type: "newMessage",
                from,
                to,
                message,
                created_at
              })
            );
          }
        }
      );
    }
  });

  ws.on("close", () => {
    clients.forEach((socket, id) => {
      if (socket === ws) clients.delete(id);
    });
  });
});

//nodemailer--------------------------------------------------------
let codes = {};

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: ''//<-- sender code email
    , pass: '' //<-- nodemailer code email https://myaccount.google.com/apppasswords
  }
});

app.post("/api/send-code", (req, res) => {
  const { email } = req.body;

  if (!email) return res.json({ error: "Email обязателен" });

  const code = Math.floor(1000 + Math.random() * 9000).toString();
  codes[email] = code;

  transporter.sendMail(
    {
      from: '',//<-- sender code email
      to: email,
      subject: 'Ваш код авторизации',
      text: `Ваш код: ${code}`
    },
    (err) => {
      if (err) return res.json({ error: "Ошибка отправки письма" });
      res.json({ success: true });
    }
  );
  res.json({ success: true, code });//test
});

app.post("/api/verify-code", (req, res) => {
  const { email, code } = req.body;

  if (codes[email] === code) {
    delete codes[email];
    res.json({ success: true, email });
  } else {
    res.json({ error: "Неверный код" });
  }
});
// //chats
// app.post("/api/chats", (req, res) => {
//   const {id_user} = req.body;
//   if (!id_user) return res.status(400).json({ error: "no user" });
//   pool.query(
//     "SELECT id_chat FROM chat_members WHERE id_user = ?",
//     [id_user],
//     (err, data) => {
//       if (err) return res.status(500).json({ error: "Ошибка базы" });
//       if (!data || data.length === 0) {
//         return res.json([]);
//       }
//       const id_chat = data.map(row => row.id_chat);
//       pool.query(
//         "SELECT * FROM chats WHERE id IN (?)",
//         [id_chat],
//         (err, data1) => {
//           if (err) return res.status(500).json({ error: "Ошибка базы" });
//           res.json(data1);
//         }
//       );
//     }
//   );
// });
// //chat members
// app.post("/api/chat_members", (req, res) => {
//   const {id_user} = req.body;
//   if (!id_user) return res.status(400).json({ error: "no user" });
//     pool.query(
//       "SELECT * FROM chat_members WHERE id_user = ?",
//       [id_user],
//       (err, data) => {
//         if (err) return res.status(500).json({ error: "Ошибка базы" });
//         res.json(data);
//       }
//     );
//   }
// );
// //create chat
// app.post("/api/create-chat", (req, res) => {
//   const { name, avatar, currentUser, selectedUser } = req.body;
//   if (!name || currentUser == undefined || selectedUser == undefined) 
//     return res.status(400).json({ error: "no data" });

//   pool.query(
//     "INSERT INTO chats (name, avatar) VALUES (?, ?)",
//     [name, avatar],
//     (err, result) => {
//       if (err) return res.status(500).json({ error: "Ошибка создания чата" });

//       const id = result.insertId;
//       pool.query(
//         "INSERT INTO chat_members (id_chat, id_user, role) VALUES (?, ?, ?)",
//         [id, currentUser, "admin"],
//         (err) => {
//           if (err) return res.status(500).json({ error: "Ошибка добавления админа" });

//           pool.query(
//             "INSERT INTO chat_members (id_chat, id_user, role) VALUES (?, ?, ?)",
//             [id, selectedUser, "member"],
//             (err) => {
//               if (err) return res.status(500).json({ error: "Ошибка добавления участника" });

//               res.json({ success: true, id_chat: id });
//             }
//           );
//         }
//       );
//     }
//   );
// });
//messages------------------
app.post("/api/messages", (req, res) => {
  const {id_user} = req.body;
  pool.query(
    `SELECT * FROM messages
     WHERE id_user1 = ? OR id_user2 = ?
     ORDER BY created_at ASC`,
    [id_user, id_user],
    (err, data) => {
      if (err) return res.status(500).json({ error: "Ошибка базы" });
      res.json({ messages: data });
    }
  );
});

//starter server-------------------
server.listen(5000, () => console.log("back is work"));
