import React, { useState, useEffect, useRef } from "react";
import classes from './Main.module.css';
import Button from './UI/Button';
import Input from './UI/Input';

let Main = (props) => {
  const [searchValue, setSearchValue] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [msg, setMsg] = useState('');
  const [messages, setMessages] = useState([]);

  const currentUser = props.user || null;
  const usersList = props.users || [];
  const chatsList = props.chats || [];
  const answer = props.answer || [];

  //search other users----------------------------------------------------------
  const searchChange = (e) => setSearchValue(e.target.value);

  const filteredUsers = usersList.filter(user =>
    user?.username?.toLowerCase().includes(searchValue.toLowerCase())
  );

  // const filteredChats = chatsList.filter(chat =>
  //   chat?.name?.toLowerCase().includes(searchValue.toLowerCase())
  // );

  //select other user---------------------------------------------------------
  const handleClick = (entity) => {
    setSelectedUser(entity);
  };
  //load messages---------------------------------------------------------------
  useEffect(() => {
    if (!selectedUser?.id || !currentUser?.id) return;

    const allMessages = answer
      .filter(m =>
        (m.id_user1 === selectedUser.id && m.id_user2 === currentUser.id) ||
        (m.id_user2 === selectedUser.id && m.id_user1 === currentUser.id)
      )
      .map(m => {
        const time = new Date(m.created_at);
        return {
          text: m.message,
          time: time.toLocaleString('ru-RU', {
            hour: '2-digit',
            minute: '2-digit',
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
          }),
          sender: m.id_user1 === currentUser.id ? 'me' : 'other'
        };
      })
      .sort((a, b) => new Date(a.time) - new Date(b.time));

    setMessages(allMessages);
  }, [selectedUser, answer, currentUser]);

  //send messages--------------------------------------------------
  const handleSend = () => {
    if (msg.trim() === '' || !selectedUser?.id) return;

    props.sendMsg(msg, selectedUser.id);

    const newMessage = {
      text: msg,
      time: new Date().toLocaleString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }),
      sender: 'me'
    };

    setMessages(prev => [...prev, newMessage]);
    setMsg('');
  };

  //scroll------------------------------------------------------------
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current)
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);
  //HTML-----------------------------------------------------------------
  return (
    <div className={classes.div}>
      {/*panel - login, other users*/}
      <div className={classes.main}>

        {/*panel - login*/}
        <div className={classes.login}>
          <img
            src={currentUser?.avatar ||
              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShOYL4L4yzGMszNHdQEvD3fJhbWPBuJjIZRw&s"}
            alt="avatar"
          />
          <p>{currentUser ? currentUser.username : "пусто"}</p>
          <Button onClick={props.onClickChatCreate} text="Создать группу" /> 
          <Button onClick={props.onClickLogin} text={currentUser ? "Выйти" : "Войти"} />
        </div>

        {/*panel - other users*/}
        <div className={classes.users}>
          {/*search other users*/}
          <Input
            value={searchValue}
            onChange={searchChange}
            type="search"
            placeholder="Поиск"
          />
          {/*users list*/}
          <div className={classes.usersList}>
            {searchValue.trim() !== '' &&
              filteredUsers.map(user => (
                <div
                  onClick={() => handleClick(user)}
                  key={user.id}
                  className={`${classes.userItem} ${selectedUser?.id === user.id ? classes.selected : ''}`}
                >
                  <div className={classes.otherUsers}>
                    <img
                      src={user.avatar ||
                        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShOYL4L4yzGMszNHdQEvD3fJhbWPBuJjIZRw&s'}
                      alt=""
                    />
                    <p>{user.username}</p>
                  </div>
                </div>
              ))
            }
          </div>
        </div>
      </div>
      {/*panel - chat/messages*/}
      <div className={classes.chat}>
        {selectedUser && (
          <>
            {/*profile other user bar*/}
            <div className={classes.profileOtherUser}>
              <img
                src={selectedUser.avatar ||
                  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShOYL4L4yzGMszNHdQEvD3fJhbWPBuJjIZRw&s'}
                alt=""
              />
              <p>{selectedUser.username || selectedUser.name}</p>
            </div>
            {/*messages*/}
            <div ref={scrollRef} className={classes.messages}>
              {messages.map((m, index) => (
                <div
                  key={index}
                  className={`${classes.message} ${m.sender === 'me' ? classes.myMsg : classes.otherMsg}`}
                >
                  <span className={classes.text}>
                    {m.text} | {m.time}
                  </span>
                </div>
              ))}
            </div>
            {/*text bar*/}
            <div
              className={classes.inputDiv}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
            >
              <Input
                type="text"
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="Введите сообщение"
              />
              <Button onClick={handleSend} text="Отправить" />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Main;
