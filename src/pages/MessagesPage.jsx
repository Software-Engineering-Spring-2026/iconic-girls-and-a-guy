import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import StudentSidebar from '../components/StudentSidebar'
import colors from '../colors'

const allUsers = [
  { id: 1, name: 'Ahmed Ali', email: 'ahmed.ali@student.guc.edu.eg', role: 'Student', avatar: 'A' },
  { id: 2, name: 'Dr. Sara Mohamed', email: 'sara.mohamed@guc.edu.eg', role: 'Course Instructor', avatar: 'S' },
  { id: 3, name: 'Omar Hassan', email: 'omar.hassan@student.guc.edu.eg', role: 'Student', avatar: 'O' },
  { id: 4, name: 'Mariam Samir', email: 'mariam.samir@student.guc.edu.eg', role: 'Student', avatar: 'M' },
  { id: 5, name: 'Youssef Adel', email: 'youssef.adel@student.guc.edu.eg', role: 'Student', avatar: 'Y' },
  { id: 6, name: 'Layla Mostafa', email: 'layla.mostafa@student.guc.edu.eg', role: 'Student', avatar: 'L' },
  { id: 7, name: 'Dr. Khaled Nour', email: 'khaled.nour@guc.edu.eg', role: 'Course Instructor', avatar: 'K' },
  { id: 8, name: 'Nadia Farouk', email: 'nadia.farouk@student.guc.edu.eg', role: 'Student', avatar: 'N' },
]

const initialContacts = [
  { id: 1, name: 'Ahmed Ali', email: 'ahmed.ali@student.guc.edu.eg', role: 'Student', lastMessage: 'Thank you for the opportunity!', time: 'Today, 10:30 AM', unread: 2, avatar: 'A' },
  { id: 2, name: 'Dr. Sara Mohamed', email: 'sara.mohamed@guc.edu.eg', role: 'Course Instructor', lastMessage: 'Please review the project details.', time: 'Yesterday', unread: 0, avatar: 'S' },
  { id: 3, name: 'Omar Hassan', email: 'omar.hassan@student.guc.edu.eg', role: 'Student', lastMessage: 'I applied for the backend role.', time: 'Apr 28', unread: 1, avatar: 'O' },
  { id: 4, name: 'Mariam Samir', email: 'mariam.samir@student.guc.edu.eg', role: 'Student', lastMessage: 'Looking forward to hearing from you.', time: 'Apr 27', unread: 0, avatar: 'M' },
]

const initialMessages = {
  1: [
    { id: 1, from: 'them', text: 'Hello! I saw your internship posting for Frontend Developer.', time: 'Today, 10:00 AM' },
    { id: 2, from: 'me', text: 'Hi Ahmed! Yes, we are currently hiring. Have you applied?', time: 'Today, 10:10 AM' },
    { id: 3, from: 'them', text: 'I just submitted my application. Thank you for the opportunity!', time: 'Today, 10:30 AM' },
  ],
  2: [
    { id: 1, from: 'them', text: 'Please review the project details I shared earlier.', time: 'Yesterday, 2:00 PM' },
    { id: 2, from: 'me', text: 'Will do, thank you Dr. Sara.', time: 'Yesterday, 3:00 PM' },
  ],
  3: [
    { id: 1, from: 'them', text: 'I applied for the backend developer role.', time: 'Apr 28, 4:15 PM' },
  ],
  4: [
    { id: 1, from: 'me', text: 'Hi Mariam, we received your application!', time: 'Apr 27, 11:00 AM' },
    { id: 2, from: 'them', text: 'Looking forward to hearing from you.', time: 'Apr 27, 11:30 AM' },
  ],
}

function getNowTime() {
  const now = new Date()
  const h = now.getHours()
  const m = String(now.getMinutes()).padStart(2, '0')
  const period = h >= 12 ? 'PM' : 'AM'
  const h12 = h % 12 || 12
  return `Today, ${h12}:${m} ${period}`
}

function getAvatar(name) {
  if (!name) return '?'
  return name
    .split(' ')
    .map(part => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

function getSafeChatId(user) {
  if (!user) return null
  if (user.email) return `email-${user.email}`
  return `user-${user.id}`
}

function MessagesPage({ setNotifications }) {
  const { currentUser, addNotification } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const [sidebarOpen, setSidebarOpen] = useState(true)

  const incomingChatUser = location.state?.startChatWith
  const returnTo = location.state?.returnTo || '/student/dashboard'
  const returnLabel = location.state?.returnLabel || 'Back to Dashboard'

  const currentUserName = `${currentUser?.firstName || ''} ${currentUser?.lastName || ''}`.trim()
  const currentUserEmail = currentUser?.email || ''
  const storageUserKey = currentUser?.id || 'guest'

  const contactsStorageKey = `guchub_message_contacts_${storageUserKey}`
  const messagesStorageKey = `guchub_message_threads_${storageUserKey}`

  const isCurrentUser = (person) => {
    if (!person) return false

    const sameEmail =
      person.email &&
      currentUserEmail &&
      person.email.toLowerCase() === currentUserEmail.toLowerCase()

    const sameName =
      person.name &&
      currentUserName &&
      person.name.toLowerCase() === currentUserName.toLowerCase()

    return sameEmail || sameName
  }

  const cleanContacts = (list) => {
    return list.filter(contact => !isCurrentUser(contact))
  }

  const [selectedContactId, setSelectedContactId] = useState(null)

  const [contacts, setContacts] = useState(() => {
    const saved = localStorage.getItem(contactsStorageKey)
    const loadedContacts = saved ? JSON.parse(saved) : initialContacts
    return cleanContacts(loadedContacts)
  })

  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem(messagesStorageKey)
    return saved ? JSON.parse(saved) : initialMessages
  })

  const [newMessage, setNewMessage] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    setContacts(prev => cleanContacts(prev))
  }, [currentUserEmail, currentUserName])

  useEffect(() => {
    localStorage.setItem(contactsStorageKey, JSON.stringify(contacts))
  }, [contacts, contactsStorageKey])

  useEffect(() => {
    localStorage.setItem(messagesStorageKey, JSON.stringify(messages))
  }, [messages, messagesStorageKey])

  useEffect(() => {
    if (!incomingChatUser) return

    if (isCurrentUser(incomingChatUser)) {
      setSelectedContactId(null)
      return
    }

    const chatId = getSafeChatId(incomingChatUser)

    const newContact = {
      id: chatId,
      name: incomingChatUser.name,
      email: incomingChatUser.email,
      role: incomingChatUser.role || 'Student',
      avatar: incomingChatUser.avatar || getAvatar(incomingChatUser.name),
      lastMessage: '',
      time: 'Now',
      unread: 0,
    }

    setContacts(prev => {
      const withoutSelf = cleanContacts(prev)

      const alreadyExists = withoutSelf.some(c =>
        c.id === chatId ||
        c.email === incomingChatUser.email ||
        c.name === incomingChatUser.name
      )

      if (alreadyExists) {
        return withoutSelf.map(c =>
          c.id === chatId || c.email === incomingChatUser.email || c.name === incomingChatUser.name
            ? { ...c, unread: 0 }
            : c
        )
      }

      return [newContact, ...withoutSelf]
    })

    setMessages(prev => ({
      ...prev,
      [chatId]: prev[chatId] || [],
    }))

    setSelectedContactId(chatId)
  }, [incomingChatUser])

  const selectedContact = contacts.find(c => c.id === selectedContactId)
  const currentMessages = messages[selectedContactId] || []

  const filteredContacts = contacts.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.role.toLowerCase().includes(search.toLowerCase())
  )

  const existingContactNames = new Set(contacts.map(c => c.name))

  const newUserSuggestions = search.trim().length >= 2
    ? allUsers.filter(u =>
        !isCurrentUser(u) &&
        !existingContactNames.has(u.name) &&
        u.name.toLowerCase().includes(search.toLowerCase())
      )
    : []

  const totalUnread = contacts.reduce((sum, c) => sum + c.unread, 0)

  const selectContact = (contact) => {
    if (isCurrentUser(contact)) return

    setSelectedContactId(contact.id)
    setContacts(prev =>
      prev.map(c => c.id === contact.id ? { ...c, unread: 0 } : c)
    )
    setSearch('')
  }

  const startNewChat = (user) => {
    if (isCurrentUser(user)) return

    const chatId = getSafeChatId(user)

    const newContact = {
      id: chatId,
      name: user.name,
      email: user.email || '',
      role: user.role,
      avatar: user.avatar || getAvatar(user.name),
      lastMessage: '',
      time: 'Now',
      unread: 0,
    }

    setContacts(prev => [newContact, ...cleanContacts(prev)])
    setMessages(prev => ({ ...prev, [chatId]: prev[chatId] || [] }))
    setSelectedContactId(chatId)
    setSearch('')
  }

  const pushNotification = (contactName) => {
    if (currentUser?.role === 'student') {
      addNotification({
        userId: currentUser?.id,
        type: 'message',
        message: `${contactName} sent you a new message.`,
      })
    }

    if (setNotifications) {
      const timeStr = getNowTime()
      setNotifications(prev => [{
        id: Date.now(),
        title: 'New message received',
        message: `${contactName} sent you a new message.`,
        type: 'Message',
        date: timeStr,
        unread: true,
        target: 'Messages',
      }, ...prev])
    }
  }

  const sendMessage = () => {
    if (!newMessage.trim() || !selectedContactId) return

    const timeStr = getNowTime()
    const msg = {
      id: Date.now(),
      from: 'me',
      text: newMessage.trim(),
      time: timeStr,
    }

    setMessages(prev => ({
      ...prev,
      [selectedContactId]: [...(prev[selectedContactId] || []), msg],
    }))

    setContacts(prev =>
      prev.map(c =>
        c.id === selectedContactId
          ? { ...c, lastMessage: newMessage.trim(), time: 'Just now' }
          : c
      )
    )

    const contactName = selectedContact?.name || 'This user'
    setNewMessage('')

    setTimeout(() => {
      const replyMsg = {
        id: Date.now() + 1,
        from: 'them',
        text: 'Thanks for your message! I will get back to you soon.',
        time: getNowTime(),
      }

      setMessages(prev => ({
        ...prev,
        [selectedContactId]: [...(prev[selectedContactId] || []), replyMsg],
      }))

      setContacts(prev =>
        prev.map(c =>
          c.id === selectedContactId
            ? { ...c, lastMessage: replyMsg.text, time: 'Just now', unread: c.unread + 1 }
            : c
        )
      )

      pushNotification(contactName)
    }, 2000)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const backButtonEvents = {
    onMouseEnter: e => {
      e.currentTarget.style.backgroundColor = colors.primary
      e.currentTarget.style.color = 'white'
      e.currentTarget.style.borderColor = colors.primary
    },
    onMouseLeave: e => {
      e.currentTarget.style.backgroundColor = colors.card
      e.currentTarget.style.color = colors.primary
      e.currentTarget.style.borderColor = colors.border
    },
  }

  const showNewSuggestions = newUserSuggestions.length > 0

  const showNoResults =
    search.trim().length >= 2 &&
    filteredContacts.length === 0 &&
    newUserSuggestions.length === 0

  return (
    <div style={{ display: 'flex', backgroundColor: colors.background, minHeight: '100vh' }}>
      <StudentSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <div
        style={{
          marginLeft: sidebarOpen ? '240px' : '0px',
          flex: 1,
          padding: '30px 40px',
          transition: 'margin-left 0.3s',
          minWidth: 0,
        }}
      >
        {!sidebarOpen && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              marginBottom: '25px',
              backgroundColor: colors.primary,
              padding: '12px 20px',
              borderRadius: '10px',
            }}
          >
            <button
              onClick={() => setSidebarOpen(true)}
              style={{
                backgroundColor: 'transparent',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                fontSize: '20px',
                padding: '0',
              }}
            >
              ☰
            </button>

            <h2 style={{ color: colors.accent, margin: 0, fontSize: '18px' }}>
              GUCHub
            </h2>
          </div>
        )}

        <div style={backRowStyle}>
          <button
            onClick={() => navigate(returnTo)}
            style={backButtonStyle}
            {...backButtonEvents}
          >
            ← {returnLabel}
          </button>
        </div>

        <div style={pageHeaderStyle}>
          <h1 style={pageTitleStyle}>Messages</h1>

          <p style={pageSubtitleStyle}>
            Chat with students, instructors, and other platform users
          </p>
        </div>

        <div style={containerStyle}>
          <div style={leftPanelStyle}>
            <div style={leftHeaderStyle}>
              <h3 style={chatsHeadingStyle}>Chats</h3>
              {totalUnread > 0 && <span style={unreadBadgeStyle}>{totalUnread} unread</span>}
            </div>

            <input
              type="text"
              placeholder="Search contacts or find someone new…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={searchInputStyle}
            />

            <div style={contactListStyle}>
              {filteredContacts.map(contact => (
                <div
                  key={contact.id}
                  onClick={() => selectContact(contact)}
                  style={{
                    ...contactItemStyle,
                    backgroundColor: selectedContactId === contact.id ? '#F5EFE7' : 'transparent',
                    borderLeft: selectedContactId === contact.id ? '4px solid #C17F3E' : '4px solid transparent',
                  }}
                >
                  <div style={avatarStyle}>{contact.avatar}</div>

                  <div style={contactInfoStyle}>
                    <div style={contactTopRowStyle}>
                      <strong style={contactNameStyle}>{contact.name}</strong>
                      <span style={contactTimeStyle}>{contact.time}</span>
                    </div>

                    <div style={contactMidRowStyle}>
                      <span style={contactRoleStyle}>{contact.role}</span>
                      {contact.unread > 0 && <span style={unreadDotStyle}>{contact.unread}</span>}
                    </div>

                    {contact.lastMessage ? (
                      <p style={contactPreviewStyle}>{contact.lastMessage}</p>
                    ) : (
                      <p style={{ ...contactPreviewStyle, fontStyle: 'italic', color: '#B0A090' }}>
                        No messages yet — say hello!
                      </p>
                    )}
                  </div>
                </div>
              ))}

              {showNewSuggestions && (
                <>
                  <div style={suggestionDividerStyle}>
                    <span style={suggestionDividerTextStyle}>Start a new conversation</span>
                  </div>

                  {newUserSuggestions.map(user => (
                    <div
                      key={`new-${user.id}`}
                      onClick={() => startNewChat(user)}
                      style={newUserItemStyle}
                    >
                      <div style={{ ...avatarStyle, backgroundColor: '#7AA874' }}>
                        {user.avatar}
                      </div>

                      <div style={contactInfoStyle}>
                        <strong style={contactNameStyle}>{user.name}</strong>

                        <div style={{ marginTop: '2px' }}>
                          <span style={contactRoleStyle}>{user.role}</span>
                        </div>

                        <p style={{ ...contactPreviewStyle, color: '#7AA874', fontWeight: 'bold', fontStyle: 'normal', marginTop: '4px' }}>
                          Send first message
                        </p>
                      </div>
                    </div>
                  ))}
                </>
              )}

              {showNoResults && (
                <div style={noResultsStyle}>
                  <p style={{ margin: 0, color: '#8A7B6F', fontSize: '14px' }}>
                    No users found matching "{search}".
                  </p>
                </div>
              )}
            </div>
          </div>

          <div style={rightPanelStyle}>
            {selectedContact ? (
              <>
                <div style={chatHeaderStyle}>
                  <div style={chatHeaderAvatarStyle}>{selectedContact.avatar}</div>

                  <div>
                    <h4 style={chatHeaderNameStyle}>{selectedContact.name}</h4>
                    <p style={chatHeaderRoleStyle}>{selectedContact.role}</p>
                  </div>
                </div>

                <div style={messagesAreaStyle}>
                  {currentMessages.length === 0 && (
                    <div style={emptyChatStyle}>
                      <p style={{ margin: 0, color: '#B0A090', fontSize: '14px' }}>
                        No messages yet. Start the conversation!
                      </p>
                    </div>
                  )}

                  {currentMessages.map(msg => (
                    <div
                      key={msg.id}
                      style={{
                        display: 'flex',
                        justifyContent: msg.from === 'me' ? 'flex-end' : 'flex-start',
                      }}
                    >
                      <div
                        style={{
                          ...bubbleStyle,
                          backgroundColor: msg.from === 'me' ? colors.accent : '#FFFFFF',
                          color: msg.from === 'me' ? '#FFFFFF' : '#4B3A2F',
                          borderRadius: msg.from === 'me' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                        }}
                      >
                        <p style={{ margin: 0, fontSize: '14px', lineHeight: '1.5' }}>
                          {msg.text}
                        </p>

                        <p
                          style={{
                            margin: '4px 0 0',
                            fontSize: '11px',
                            opacity: 0.7,
                            textAlign: msg.from === 'me' ? 'right' : 'left',
                          }}
                        >
                          {msg.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={inputAreaStyle}>
                  <textarea
                    value={newMessage}
                    onChange={e => setNewMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type a message… (Enter to send)"
                    rows={2}
                    style={messageInputStyle}
                  />

                  <button onClick={sendMessage} style={sendButtonStyle}>
                    Send
                  </button>
                </div>
              </>
            ) : (
              <div style={placeholderStyle}>
                <div style={{ fontSize: '48px', opacity: 0.4 }}>💬</div>

                <p style={{ margin: '12px 0 4px', color: '#4B3A2F', fontWeight: 'bold', fontSize: '16px' }}>
                  Your Messages
                </p>

                <p style={{ margin: 0, color: '#8A7B6F', fontSize: '14px' }}>
                  Select a chat or search for someone to message.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

const backRowStyle = {
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  marginBottom: '18px',
}

const pageHeaderStyle = {
  marginBottom: '24px',
}

const pageTitleStyle = {
  color: colors.primary,
  fontSize: '26px',
  margin: '0 0 6px 0',
}

const pageSubtitleStyle = {
  color: colors.secondaryText,
  fontSize: '14px',
  margin: 0,
}

const backButtonStyle = {
  backgroundColor: colors.card,
  color: colors.primary,
  border: '1px solid ' + colors.border,
  padding: '9px 16px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 'bold',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  transition: 'all 0.2s ease',
  whiteSpace: 'nowrap',
}

const containerStyle = {
  display: 'grid',
  gridTemplateColumns: '320px 1fr',
  height: 'calc(100vh - 170px)',
  backgroundColor: colors.card,
  borderRadius: '14px',
  overflow: 'hidden',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  border: '1px solid ' + colors.border,
}

const leftPanelStyle = {
  borderRight: '1px solid #E0D5C5',
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: '#FFFDF9',
  minHeight: 0,
}

const leftHeaderStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '16px',
  borderBottom: '1px solid #E0D5C5',
}

const chatsHeadingStyle = {
  margin: 0,
  color: '#4B3A2F',
  fontSize: '18px',
}

const unreadBadgeStyle = {
  backgroundColor: colors.accent,
  color: '#fff',
  borderRadius: '999px',
  padding: '2px 8px',
  fontSize: '12px',
  fontWeight: 'bold',
}

const searchInputStyle = {
  margin: '10px',
  padding: '11px 12px',
  borderRadius: '8px',
  border: '1px solid #E0D5C5',
  backgroundColor: '#F8F4EE',
  color: '#4B3A2F',
  fontSize: '13px',
  outline: 'none',
}

const contactListStyle = {
  flex: 1,
  overflowY: 'auto',
  minHeight: 0,
}

const contactItemStyle = {
  display: 'flex',
  gap: '10px',
  padding: '12px 14px',
  cursor: 'pointer',
  borderBottom: '1px solid #F1E7DC',
}

const newUserItemStyle = {
  display: 'flex',
  gap: '10px',
  padding: '12px 14px',
  cursor: 'pointer',
  borderBottom: '1px solid #F1E7DC',
  borderLeft: '4px solid #7AA874',
  backgroundColor: '#F6FBF6',
}

const avatarStyle = {
  width: '42px',
  height: '42px',
  borderRadius: '50%',
  backgroundColor: colors.accent,
  color: '#fff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 'bold',
  fontSize: '16px',
  flexShrink: 0,
}

const contactInfoStyle = {
  flex: 1,
  minWidth: 0,
}

const contactTopRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  gap: '8px',
}

const contactNameStyle = {
  color: '#4B3A2F',
  fontSize: '14px',
}

const contactTimeStyle = {
  color: '#9E8F83',
  fontSize: '11px',
  whiteSpace: 'nowrap',
}

const contactMidRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  marginTop: '2px',
}

const contactRoleStyle = {
  color: colors.accent,
  fontSize: '11px',
  fontWeight: 'bold',
}

const unreadDotStyle = {
  backgroundColor: colors.accent,
  color: '#fff',
  borderRadius: '999px',
  padding: '1px 6px',
  fontSize: '11px',
  fontWeight: 'bold',
}

const contactPreviewStyle = {
  color: '#8A7B6F',
  fontSize: '12px',
  margin: '3px 0 0',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
}

const suggestionDividerStyle = {
  padding: '8px 14px 4px',
  backgroundColor: '#F8F4EE',
  borderBottom: '1px solid #E0D5C5',
}

const suggestionDividerTextStyle = {
  fontSize: '11px',
  fontWeight: 'bold',
  color: '#7AA874',
  textTransform: 'uppercase',
  letterSpacing: '0.5px',
}

const noResultsStyle = {
  padding: '20px 16px',
  textAlign: 'center',
}

const rightPanelStyle = {
  display: 'flex',
  flexDirection: 'column',
  minHeight: 0,
  backgroundColor: '#F8F4EE',
}

const chatHeaderStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  padding: '16px 18px',
  borderBottom: '1px solid #E0D5C5',
  backgroundColor: '#FFFDF9',
}

const chatHeaderAvatarStyle = {
  width: '44px',
  height: '44px',
  borderRadius: '50%',
  backgroundColor: colors.accent,
  color: '#fff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 'bold',
  fontSize: '16px',
}

const chatHeaderNameStyle = {
  margin: 0,
  color: '#4B3A2F',
  fontSize: '16px',
}

const chatHeaderRoleStyle = {
  margin: 0,
  color: colors.accent,
  fontSize: '12px',
  fontWeight: 'bold',
}

const messagesAreaStyle = {
  flex: 1,
  overflowY: 'auto',
  padding: '18px',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  backgroundColor: '#F8F4EE',
  minHeight: 0,
}

const emptyChatStyle = {
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '40px 0',
}

const bubbleStyle = {
  maxWidth: '65%',
  padding: '10px 14px',
  boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
}

const inputAreaStyle = {
  display: 'flex',
  gap: '10px',
  padding: '14px 16px',
  borderTop: '1px solid #E0D5C5',
  backgroundColor: '#FFFDF9',
  alignItems: 'flex-end',
}

const messageInputStyle = {
  flex: 1,
  padding: '11px 12px',
  borderRadius: '10px',
  border: '1px solid #E0D5C5',
  backgroundColor: '#F8F4EE',
  color: '#4B3A2F',
  fontSize: '14px',
  outline: 'none',
  resize: 'none',
  fontFamily: 'inherit',
}

const sendButtonStyle = {
  border: 'none',
  backgroundColor: colors.accent,
  color: '#FFFFFF',
  padding: '11px 18px',
  borderRadius: '10px',
  cursor: 'pointer',
  fontWeight: 'bold',
}

const placeholderStyle = {
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#F8F4EE',
  textAlign: 'center',
  padding: '40px',
}

export default MessagesPage