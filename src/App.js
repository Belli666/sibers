import './App.css';
import Main from './component/Main';
import Login from './component/Login';
import { useState, useEffect } from 'react';
import ChatCreate from './component/ChatCreate';

function App() {
  const [loginForm, setLoginForm] = useState(false);//state form login
  const [chatCreateForm, setChatCreateForm] = useState(false);//state form chat add
  const [users, setUsers] = useState([]);//other
  const [chats, setChats] = useState([])//your chats
  const [chatMembers, setChatMembers] = useState([])//chats members
  const [user, setUser] = useState(() => {//you
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });
  const [answer, setAnswer] = useState([]);//answer messeges
  const [ws, setWs] = useState(null);//real time messages

  const clickCloseLogin = () => setLoginForm(false);//close form login
  const clickLogin = () => {
    if (!user) {
      setLoginForm(true)//open form login
    } else {
      setUser(null);// logout
      localStorage.removeItem("user");
    }
  };
  const clickCloseChatCreate = () => setChatCreateForm(false);//close form chat add
  const clickOpenChatCreate = () => setChatCreateForm(true);//open form chat add
  useEffect(() => {
    //chats----------------------------------------------------
    // const getChats = async () => {
    //   try {
    //     const response = await fetch("http://localhost:5000/api/chats", {
    //       method: "POST",
    //       headers: {"Content-Type": "application/json",},
    //       body: JSON.stringify({id_user: user?.id}),
    //     });
    //     const data = await response.json();
    //     const filtChats = data.map(chat => ({
    //       id: chat.id,
    //       name: chat.name,
    //       avatar: chat.avatar
    //     }));
    //     setChats(filtChats);
    //   } catch (err) {
    //     console.error("Error sending data:", err);
    //   }
    // };
    // getChats();
    // const getChatMembers = async () => {
    //   try {
    //     const response = await fetch("http://localhost:5000/api/chat_members", {
    //       method: "POST",
    //       headers: {"Content-Type": "application/json",},
    //       body: JSON.stringify({id_user: user?.id}),
    //     });
    //     const data = await response.json();
    //     const filtChatMembers = data.map(chat => ({
    //       id_chat: chat.id_chat,
    //       id_user: chat.id_user,
    //       role: chat.role,
    //       joined_at: chat.joined_at
    //     }));
    //     setChatMembers(filtChatMembers);
    //   } catch (err) {
    //     console.error("Error sending data:", err);
    //   }
    // };
    // getChatMembers();
    //other users----------------------------------------------
    fetch("https://hr2.sibers.com/test/frontend/users.json")
      .then(res => res.json())
      .then(data => {
        const filtUsers = data.map(users => ({
          id: users.id,
          username: users.username,
          avatar: users.avatar
        }));
      setUsers(filtUsers);

    });
  }, [user]);
  //webSocket-----------------------------------------------
  useEffect(() => {
    const socket = new WebSocket("ws://localhost:5000");
    setWs(socket);
    return () => socket.close();
  }, []);
  //login user-----------------------------------------------------------------------------
  const handleSendCode = async (email) => {
    try {
      // verify email
      const res = await fetch("https://hr2.sibers.com/test/frontend/users.json");
      let result = await res.json();
      result.find(u=>u.email===email)
      if (result) {
        //send code
        const mailRes = await fetch("http://localhost:5000/api/send-code", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email })
        });
        const data = await mailRes.json();
        if (!data.success) return { error: data.error || "Ошибка отправки кода" };

      } else {
        return { error: "Почта не найден" };
      }
    } catch (err) {
      console.error(err);
      return { error: "Ошибка проверки почты" };
    }
  };
  //verify code
  const verifyCode = async ({ email, code }) => {
    const res = await fetch("http://localhost:5000/api/verify-code", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, code })
    });
    const data = await res.json();
    if (data.success){
      const resUsers = await fetch("https://hr2.sibers.com/test/frontend/users.json");
      const allUsers = await resUsers.json();
      const found = allUsers.find(u => u.email === email)
      setUser({
        id: found.id,
        username: found.username,
        avatar: found.avatar
      })
    }
    return data;
  };
  //ws send message-------------------------------------------------------
  const sendMsg = (message, id_user2) => {
    if (!ws || ws.readyState !== WebSocket.OPEN || !user) return;
    ws.send(JSON.stringify({
        type: "sendMessage",
        from: user?.id,
        to: id_user2,
        message
      })
    );
    setAnswer(prev => [
  ...prev,
  {
    message,
    id_user1: user.id,
    id_user2,
    created_at: new Date().toISOString()
  }
]);

  };
  //ws receive message-----------------------------------------------------
  useEffect(() => {
    if (!ws || !user) return;
    const connectUser = () => {
      ws.send(JSON.stringify({
        type: "connect",
        userId: user?.id
      }));
    };
    if (ws.readyState === WebSocket.OPEN) {
      connectUser();
    } else {
      ws.addEventListener("open", connectUser, { once: true });
    }
  }, [ws, user]);
  useEffect(() => {
    if (!ws) return;
    ws.onmessage = (msg) => {
      const data = JSON.parse(msg.data);
      if (data.type === "newMessage") {
        setAnswer(prev => [
          ...prev,
          {
            message: data.message,
            id_user1: data.from,
            id_user2: data.to,
            created_at: data.created_at
          }
        ]);
      }
    };
  }, [ws]);
  //load answer-----------------------------------------------------------------
  useEffect(() => {
    if (!user) return;

    fetch("http://localhost:5000/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id_user: user?.id })
    })
      .then(res => res.json())
      .then(result => {
        if (result.messages) setAnswer(result.messages);
      });
  }, [user]);
  //create chat----------------------------------------------------------
  // const handleSendCreate = async ({name, avatar, currentUser, selectedUser}) => {
  //   console.log({name, avatar, currentUser, selectedUser});
  //   try {
  //       const chat = await fetch("http://localhost:5000/api/create-chat", {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify({name, avatar, currentUser, selectedUser})
  //       });
  //       const data = await chat.json();
  //       if (!data.success) return { error: data.error || "Ошибка отправки создание группы" };
  //   } catch (err) {
  //     console.error(err);
  //     return { error: "Ошибка создание группы" };
  //   }
  // };
  //html---------------------------------------------------
  return (
    <div className="App">
      <Main 
        sendMsg={sendMsg} 
        user={user}
        users={users}
        chats={chats}
        chatMembers={chatMembers}
        answer={answer}
        onClickLogin={clickLogin}
        onClickChatCreate={clickOpenChatCreate}
      />
      {loginForm && (
        <Login 
          sendCode={handleSendCode}
          verifyCode={verifyCode}
          onClick={clickCloseLogin}
        />
      )}
      {chatCreateForm && (
        <ChatCreate
          sendCreate={handleSendCreate}
          users={users}
          user={user}
          onClick={clickCloseChatCreate}
        />
      )}
    </div>
  );
}

export default App;
