import React, { useState, useEffect, useRef } from 'react';
import { Send, Phone, Video, MoreVertical, Paperclip, Smile, X, Plus, Settings, LogOut, Search, Users, Home, MessageCircle, Bell, Edit2, Copy, Trash2, Heart, Laugh } from 'lucide-react';
import './App.css';

export default function UVMessenger() {
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState('login');
  const [selectedChat, setSelectedChat] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showGroupModal, setShowGroupModal] = useState(false);
  const [groupName, setGroupName] = useState('');
  const [selectedMembers, setSelectedMembers] = useState([]);
  const messagesEndRef = useRef(null);

  const [users, setUsers] = useState({
    'user1': { id: 'user1', name: 'Иван', username: 'ivan_dev', avatar: 'И', bio: 'Software Engineer 💻', status: 'online' },
    'user2': { id: 'user2', name: 'Мария', username: 'maria_design', avatar: 'М', bio: 'UI/UX Designer', status: 'online' },
    'user3': { id: 'user3', name: 'Алекс', username: 'alex_photo', avatar: 'А', bio: 'Photography', status: 'away' },
    'user4': { id: 'user4', name: 'Дмитрий', username: 'dmitry_dev', avatar: 'Д', bio: 'Backend Developer', status: 'offline' },
    'user5': { id: 'user5', name: 'Анна', username: 'anna_pm', avatar: 'А', bio: 'Project Manager', status: 'online' },
  });

  const [contacts, setContacts] = useState({
    'chat1': { id: 'chat1', name: 'Иван', type: 'direct', userId: 'user1', avatar: 'И', status: 'online', lastSeen: 'онлайн' },
    'chat2': { id: 'chat2', name: 'Мария', type: 'direct', userId: 'user2', avatar: 'М', status: 'online', lastSeen: 'онлайн' },
    'chat3': { id: 'chat3', name: 'Команда разработки', type: 'group', members: ['user1', 'user2', 'user3'], avatar: '👥', lastSeen: 'Вы в группе' },
    'chat4': { id: 'chat4', name: 'Алекс', type: 'direct', userId: 'user3', avatar: 'А', status: 'away', lastSeen: 'был 30 мин назад' },
  });

  const [messages, setMessages] = useState({
    'chat1': [
      { id: 1, sender: 'user1', text: 'Привет! Как проект?', timestamp: '12:30', read: true },
      { id: 2, sender: 'currentUser', text: 'Всё готово! Завтра презентация', timestamp: '12:31', read: true },
      { id: 3, sender: 'user1', text: 'Отлично! Чекни финальные правки', timestamp: '12:32', read: true },
    ],
    'chat2': [
      { id: 1, sender: 'user2', text: 'Нужно обсудить макеты', timestamp: '14:15', read: true },
      { id: 2, sender: 'currentUser', text: 'Готов когда угодно 👍', timestamp: '14:16', read: true },
      { id: 3, sender: 'user2', text: 'Может в 15:00?', timestamp: '14:17', read: false },
      { id: 4, sender: 'currentUser', text: 'Отлично! До встречи', timestamp: '14:18', read: true },
    ],
    'chat3': [
      { id: 1, sender: 'user1', text: 'Ребята, статус по таскам?', timestamp: '09:45', read: true },
      { id: 2, sender: 'user2', text: 'Я закончил UI компоненты', timestamp: '09:46', read: true },
      { id: 3, sender: 'currentUser', text: 'API готов к интеграции', timestamp: '09:47', read: true },
    ],
    'chat4': [
      { id: 1, sender: 'user3', text: 'Когда встреча?', timestamp: '09:45', read: true },
    ],
  });

  const emojis = ['😊', '😂', '❤️', '👍', '🔥', '😎', '🎉', '✨', '💯', '👌'];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, selectedChat]);

  const handleLogin = (userId) => {
    setCurrentUser(userId);
    setView('chats');
    setSelectedChat('chat1');
  };

  const handleSendMessage = () => {
    if (newMessage.trim() && selectedChat) {
      const updatedMessages = { ...messages };
      if (!updatedMessages[selectedChat]) updatedMessages[selectedChat] = [];
      
      updatedMessages[selectedChat].push({
        id: updatedMessages[selectedChat].length + 1,
        sender: 'currentUser',
        text: newMessage,
        timestamp: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
        read: true,
      });
      
      setMessages(updatedMessages);
      setNewMessage('');
      setShowEmojiPicker(false);
    }
  };

  const handleDeleteMessage = (messageId) => {
    const updatedMessages = { ...messages };
    updatedMessages[selectedChat] = updatedMessages[selectedChat].filter(msg => msg.id !== messageId);
    setMessages(updatedMessages);
    setSelectedMessage(null);
  };

  const handleCreateGroup = () => {
    if (groupName.trim() && selectedMembers.length > 0) {
      const newGroupId = `chat${Object.keys(contacts).length + 1}`;
      const newContact = {
        id: newGroupId,
        name: groupName,
        type: 'group',
        members: selectedMembers,
        avatar: '👥',
        lastSeen: 'Вы в группе'
      };
      
      setContacts({ ...contacts, [newGroupId]: newContact });
      setMessages({ ...messages, [newGroupId]: [] });
      setGroupName('');
      setSelectedMembers([]);
      setShowGroupModal(false);
      setSelectedChat(newGroupId);
    }
  };

  const filteredContacts = Object.values(contacts).filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentChat = selectedChat ? contacts[selectedChat] : null;
  const currentMessages = selectedChat ? (messages[selectedChat] || []) : [];

  if (!currentUser) {
    return (
      <div className="login-container">
        <div className="login-card">
          <div className="login-logo">UV</div>
          <div className="login-subtitle">Messenger</div>
          
          <div className="login-content">
            <h2>Выберите аккаунт</h2>
            {Object.entries(users).map(([userId, user]) => (
              <button
                key={userId}
                onClick={() => handleLogin(userId)}
                className="login-button"
              >
                <span style={{ marginRight: '8px' }}>{user.avatar}</span> {user.name} ({user.username})
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="messenger-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <div>
            <div className="sidebar-logo">UV</div>
          </div>
          <div className="header-buttons">
            <button className="icon-button" onClick={() => setShowGroupModal(true)}>
              <Plus size={18} />
            </button>
            <button className="icon-button" onClick={() => setView('profile')}>
              <Settings size={18} />
            </button>
          </div>
        </div>

        <div className="search-container">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Поиск..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="chats-list">
          {filteredContacts.map((contact) => {
            const unreadCount = selectedChat === contact.id ? 0 : (messages[contact.id] || []).filter(m => !m.read && m.sender !== 'currentUser').length;
            const lastMsg = (messages[contact.id] || [])[(messages[contact.id] || []).length - 1];

            return (
              <div
                key={contact.id}
                onClick={() => setSelectedChat(contact.id)}
                className={`chat-item ${selectedChat === contact.id ? 'active' : ''}`}
              >
                <div className={`avatar ${contact.type === 'direct' && contact.status === 'online' ? 'online' : ''}`}>
                  {contact.avatar}
                  {contact.type === 'direct' && (
                    <div className={`status-indicator ${contact.status}`}></div>
                  )}
                </div>
                <div className="chat-info">
                  <div className="chat-header">
                    <div className="chat-name">{contact.name}</div>
                    {lastMsg && (
                      <div className="chat-time">{lastMsg.timestamp}</div>
                    )}
                  </div>
                  <div className="chat-preview">{contact.lastSeen}</div>
                </div>
                {unreadCount > 0 && (
                  <div className="unread-badge">{unreadCount}</div>
                )}
              </div>
            );
          })}
        </div>

        <div className="sidebar-footer">
          <div className="user-avatar">
            {users[currentUser].avatar}
          </div>
          <div className="user-info">
            <div className="user-name">{users[currentUser].name}</div>
            <div className="user-status">Online</div>
          </div>
          <button className="icon-button" onClick={() => {
            setCurrentUser(null);
            setView('login');
            setSelectedChat(null);
          }}>
            <LogOut size={16} />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {view === 'chats' && currentChat ? (
          <>
            {/* Chat Header */}
            <div className="chat-header-bar">
              <div className="chat-header-info">
                <div className={`avatar ${currentChat.type === 'direct' && currentChat.status === 'online' ? 'online' : ''}`}>
                  {currentChat.avatar}
                </div>
                <div>
                  <div className="chat-title">{currentChat.name}</div>
                  <div className="chat-subtitle">{currentChat.lastSeen}</div>
                </div>
              </div>
              <div className="header-actions">
                <button className="icon-button">
                  <Phone size={18} />
                </button>
                <button className="icon-button">
                  <Video size={18} />
                </button>
                <button className="icon-button">
                  <MoreVertical size={18} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="messages-container">
              {currentMessages.length === 0 ? (
                <div className="empty-state">
                  <MessageCircle size={48} />
                  <div>Нет сообщений</div>
                </div>
              ) : (
                currentMessages.map((msg) => (
                  <div
                    key={msg.id}
                    onMouseEnter={() => setSelectedMessage(msg.id)}
                    onMouseLeave={() => setSelectedMessage(null)}
                    className={`message-wrapper ${msg.sender === 'currentUser' ? 'own' : ''}`}
                  >
                    <div className={`message ${msg.sender === 'currentUser' ? 'own' : ''}`}>
                      {msg.text}
                      <div className="message-time">{msg.timestamp}</div>
                    </div>
                    {selectedMessage === msg.id && msg.sender === 'currentUser' && (
                      <button className="delete-button" onClick={() => handleDeleteMessage(msg.id)}>
                        <Trash2 size={12} style={{ display: 'inline', marginRight: '4px' }} />
                        Удалить
                      </button>
                    )}
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="input-container">
              <button className="icon-button">
                <Paperclip size={16} />
              </button>

              <div className="input-wrapper">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Напиши сообщение..."
                  className="message-input"
                />
                {showEmojiPicker && (
                  <div className="emoji-picker">
                    {emojis.map((emoji, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setNewMessage(newMessage + emoji);
                          setShowEmojiPicker(false);
                        }}
                        className="emoji-button"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button className="icon-button" onClick={() => setShowEmojiPicker(!showEmojiPicker)}>
                <Smile size={16} />
              </button>

              <button className="send-button" onClick={handleSendMessage}>
                <Send size={16} />
              </button>
            </div>
          </>
        ) : view === 'profile' ? (
          <div className="profile-container">
            <div className="profile-card">
              <div className="profile-avatar">
                {users[currentUser].avatar}
              </div>
              
              <h2 className="profile-name">{users[currentUser].name}</h2>
              <p className="profile-username">@{users[currentUser].username}</p>

              <div className="profile-bio">
                <div className="bio-label">О себе</div>
                <div className="bio-text">{users[currentUser].bio}</div>
              </div>

              <div className="profile-stats">
                <div className="stat-item">
                  <div className="stat-label">Статус</div>
                  <div className="stat-value online">Online</div>
                </div>
                <div className="stat-item">
                  <div className="stat-label">Чатов</div>
                  <div className="stat-value">{Object.keys(contacts).length}</div>
                </div>
              </div>

              <button className="back-button" onClick={() => setView('chats')}>
                К чатам
              </button>
            </div>
          </div>
        ) : null}
      </div>

      {/* Create Group Modal */}
      {showGroupModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Создать группу</h3>
              <button onClick={() => setShowGroupModal(false)}>
                <X size={20} />
              </button>
            </div>

            <div className="modal-content">
              <div className="form-group">
                <label>Название группы</label>
                <input
                  type="text"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  placeholder="Введи название..."
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label>Участники</label>
                <div className="members-list">
                  {Object.entries(users).map(([userId, user]) => (
                    userId !== currentUser && (
                      <label key={userId} className="member-item">
                        <input
                          type="checkbox"
                          checked={selectedMembers.includes(userId)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedMembers([...selectedMembers, userId]);
                            } else {
                              setSelectedMembers(selectedMembers.filter(id => id !== userId));
                            }
                          }}
                        />
                        <div className="member-avatar">{user.avatar}</div>
                        <div className="member-info">
                          <div className="member-name">{user.name}</div>
                          <div className="member-username">@{user.username}</div>
                        </div>
                      </label>
                    )
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button className="cancel-button" onClick={() => {
                setShowGroupModal(false);
                setGroupName('');
                setSelectedMembers([]);
              }}>
                Отмена
              </button>
              <button 
                className="create-button"
                disabled={!groupName.trim() || selectedMembers.length === 0}
                onClick={handleCreateGroup}
              >
                Создать
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
