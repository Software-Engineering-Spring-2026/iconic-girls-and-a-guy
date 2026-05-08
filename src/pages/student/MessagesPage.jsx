import { useState, useEffect } from 'react'
import colors from '../../colors'
import StudentSidebar from '../../components/StudentSidebar'
import { useAuth } from '../../AuthContext'

const allUsers = [
  { id: 101, name: 'Dr. Sara Mohamed', role: 'Course Instructor', avatar: 'S' },
  { id: 102, name: 'Dr. Khaled Nour', role: 'Course Instructor', avatar: 'K' },
  { id: 103, name: 'Ahmed Ali', role: 'Student', avatar: 'A' },
  { id: 104, name: 'Omar Hassan', role: 'Student', avatar: 'O' },
  { id: 105, name: 'Mariam Samir', role: 'Student', avatar: 'M' },
  { id: 106, name: 'Tech Corp', role: 'Employer', avatar: 'T' },
  { id: 107, name: 'Innovate Egypt', role: 'Employer', avatar: 'I' },
]

const initialContacts = [
  { id: 101, name: 'Dr. Sara Mohamed', role: 'Course Instructor', avatar: 'S', lastMessage: 'Your project feedback is ready.', time: 'Today, 10:00 AM', unread: 2 },
  { id: 106, name: 'Tech Corp', role: 'Employer', avatar: 'T', lastMessage: 'We reviewed your portfolio!', time: 'Yesterday', unread: 1 },
  { id: 103, name: 'Ahmed Ali', role: 'Student', avatar: 'A', lastMessage: 'Can you help me with the task?', time: 'Apr 28', unread: 0 },
]

const initialMessages = {
  101: [
    { id: 1, from: 'them', text: 'Hi! I reviewed your Software Engineering project.', time: 'Today, 9:50 AM' },
    { id: 2, from: 'them', text: 'Your project feedback is ready. Please check it on the platform.', time: 'Today, 10:00 AM' },
  ],
  106: [
    { id: 1, from: 'them', text: 'Hello! We reviewed your portfolio and we are impressed.', time: 'Yesterday, 3:00 PM' },
    { id: 2, from: 'them', text: 'We reviewed your portfolio!', time: 'Yesterday, 3:05 PM' },
  ],
  103: [
    { id: 1, from: 'them', text: 'Hey, can you help me with the React task?', time: 'Apr 28, 2:00 PM' },
    { id: 2, from: 'me', text: 'Sure! What do you need help with?', time: 'Apr 28, 2:15 PM' },
    { id: 3, from: 'them', text: 'Can you help me with the task?', time: 'Apr 28, 2:20 PM' },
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

const avatarColors = {
  'Course Instructor': '#1565C0',
  'Employer': '#2C7A4B',
  'Student': '#C17F3E',
}

function MessagesPage() {
  const { currentUser, addNotification } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [contacts, setContacts] = useState(initialContacts)
  const [messages, setMessages] = useState(initialMessages)
  const [selectedContactId, setSelectedContactId] = useState(null)
  const [newMessage, setNewMessage] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    const alreadyAdded = localStorage.getItem('guchub_initial_msg_notifs')
    if (!alreadyAdded && currentUser) {
      addNotification({ userId: currentUser.id, type: 'message', message: 'Dr. Sara Mohamed sent you a new message.' })
      addNotification({ userId: currentUser.id, type: 'message', message: 'Dr. Sara Mohamed sent you a new message.' })
      addNotification({ userId: currentUser.id, type: 'message', message: 'Tech Corp sent you a new message.' })
      localStorage.setItem('guchub_initial_msg_notifs', 'true')
    }
  }, [currentUser])

  const selectedContact = contacts.find(c => c.id === selectedContactId)
  const currentMessages = messages[selectedContactId] || []

  const filteredContacts = contacts.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.role.toLowerCase().includes(search.toLowerCase())
  )

  const existingContactIds = new Set(contacts.map(c => c.id))
  const newUserSuggestions = search.trim().length >= 2
    ? allUsers.filter(u =>
        !existingContactIds.has(u.id) &&
        u.name.toLowerCase().includes(search.toLowerCase())
      )
    : []

  const totalUnread = contacts.reduce((sum, c) => sum + c.unread, 0)

  const selectContact = (contact) => {
    setSelectedContactId(contact.id)
    setContacts(prev => prev.map(c => c.id === contact.id ? { ...c, unread: 0 } : c))
    setSearch('')
  }

  const startNewChat = (user) => {
    const newContact = {
      id: user.id,
      name: user.name,
      role: user.role,
      avatar: user.avatar,
      lastMessage: '',
      time: 'Now',
      unread: 0,
    }
    setContacts(prev => [newContact, ...prev])
    setMessages(prev => ({ ...prev, [user.id]: [] }))
    setSelectedContactId(user.id)
    setSearch('')
  }

  const sendMessage = () => {
    if (!newMessage.trim() || !selectedContactId) return
    const timeStr = getNowTime()
    const msg = { id: Date.now(), from: 'me', text: newMessage.trim(), time: timeStr }
    setMessages(prev => ({ ...prev, [selectedContactId]: [...(prev[selectedContactId] || []), msg] }))
    setContacts(prev => prev.map(c => c.id === selectedContactId ? { ...c, lastMessage: newMessage.trim(), time: 'Just now' } : c))
    setNewMessage('')

    setTimeout(() => {
      const reply = { id: Date.now() + 1, from: 'them', text: 'Thanks for your message! I will get back to you soon.', time: getNowTime() }
      setMessages(prev => ({ ...prev, [selectedContactId]: [...(prev[selectedContactId] || []), reply] }))
      setContacts(prev => prev.map(c =>
        c.id === selectedContactId
          ? { ...c, lastMessage: reply.text, time: 'Just now', unread: c.unread + 1 }
          : c
      ))
      if (selectedContact && currentUser) {
        addNotification({
          userId: currentUser.id,
          type: 'message',
          message: selectedContact.name + ' sent you a new message.',
        })
      }
    }, 2000)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() }
  }

  const showNoResults = search.trim().length >= 2 && filteredContacts.length === 0 && newUserSuggestions.length === 0

  return (
    <div style={{ display: 'flex', backgroundColor: colors.background, minHeight: '100vh' }}>
      <StudentSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <div style={{ marginLeft: sidebarOpen ? '240px' : '0px', flex: 1, transition: 'margin-left 0.3s' }}>

        {!sidebarOpen && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', backgroundColor: colors.primary, padding: '12px 20px' }}>
            <button onClick={() => setSidebarOpen(true)} style={{ backgroundColor: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontSize: '20px', padding: '0' }}>☰</button>
            <h2 style={{ color: colors.accent, margin: 0, fontSize: '18px' }}>GUCHub</h2>
          </div>
        )}

        <div style={{
          background: 'linear-gradient(135deg, ' + colors.primary + ' 0%, #5C3D2E 100%)',
          padding: '30px 40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <div>
            <h1 style={{ color: 'white', margin: 0, fontSize: '24px', fontWeight: 'bold' }}>Messages</h1>
            <p style={{ color: 'rgba(255,255,255,0.6)', margin: '4px 0 0', fontSize: '13px' }}>Send and receive private messages</p>
          </div>
          {totalUnread > 0 && (
            <span style={{ backgroundColor: colors.accent, color: 'white', borderRadius: '999px', padding: '6px 14px', fontWeight: 'bold', fontSize: '13px' }}>
              {totalUnread} unread
            </span>
          )}
        </div>

        <div style={{ padding: '24px 40px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '300px 1fr',
            height: '600px',
            backgroundColor: colors.card,
            borderRadius: '14px',
            overflow: 'hidden',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            border: '1px solid ' + colors.border,
          }}>

            <div style={{ borderRight: '1px solid ' + colors.border, display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', borderBottom: '1px solid ' + colors.border }}>
                <h3 style={{ margin: 0, color: colors.primary, fontSize: '16px', fontWeight: 'bold' }}>Chats</h3>
                {totalUnread > 0 && (
                  <span style={{ backgroundColor: colors.accent, color: 'white', borderRadius: '999px', padding: '2px 8px', fontSize: '12px', fontWeight: 'bold' }}>{totalUnread}</span>
                )}
              </div>

              <input
                type="text"
                placeholder="Search or find someone new…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{
                  margin: '10px',
                  padding: '9px 12px',
                  borderRadius: '8px',
                  border: '1px solid ' + colors.border,
                  backgroundColor: colors.background,
                  color: colors.text,
                  fontSize: '13px',
                  outline: 'none',
                }}
              />

              <div style={{ flex: 1, overflowY: 'auto' }}>
                {filteredContacts.map(contact => (
                  <div
                    key={contact.id}
                    onClick={() => selectContact(contact)}
                    style={{
                      display: 'flex',
                      gap: '10px',
                      padding: '12px 14px',
                      cursor: 'pointer',
                      borderBottom: '1px solid ' + colors.border,
                      backgroundColor: selectedContactId === contact.id ? colors.background : 'transparent',
                      borderLeft: selectedContactId === contact.id ? '3px solid ' + colors.accent : '3px solid transparent',
                    }}
                  >
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: avatarColors[contact.role] || colors.accent, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '15px', flexShrink: 0 }}>
                      {contact.avatar}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <strong style={{ color: colors.primary, fontSize: '13px' }}>{contact.name}</strong>
                        <span style={{ color: colors.secondaryText, fontSize: '11px' }}>{contact.time}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2px' }}>
                        <span style={{ color: avatarColors[contact.role] || colors.accent, fontSize: '11px', fontWeight: 'bold' }}>{contact.role}</span>
                        {contact.unread > 0 && <span style={{ backgroundColor: colors.accent, color: 'white', borderRadius: '999px', padding: '1px 6px', fontSize: '11px', fontWeight: 'bold' }}>{contact.unread}</span>}
                      </div>
                      {contact.lastMessage
                        ? <p style={{ color: colors.secondaryText, fontSize: '12px', margin: '3px 0 0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{contact.lastMessage}</p>
                        : <p style={{ color: colors.secondaryText, fontSize: '12px', margin: '3px 0 0', fontStyle: 'italic' }}>No messages yet</p>
                      }
                    </div>
                  </div>
                ))}

                {newUserSuggestions.length > 0 && (
                  <>
                    <div style={{ padding: '8px 14px 4px', backgroundColor: colors.background, borderBottom: '1px solid ' + colors.border }}>
                      <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#2C7A4B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Start a new conversation</span>
                    </div>
                    {newUserSuggestions.map(user => (
                      <div
                        key={'new-' + user.id}
                        onClick={() => startNewChat(user)}
                        style={{ display: 'flex', gap: '10px', padding: '12px 14px', cursor: 'pointer', borderBottom: '1px solid ' + colors.border, borderLeft: '3px solid #2C7A4B', backgroundColor: '#F1FAF4' }}
                      >
                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#2C7A4B', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '15px', flexShrink: 0 }}>
                          {user.avatar}
                        </div>
                        <div style={{ flex: 1 }}>
                          <strong style={{ color: colors.primary, fontSize: '13px' }}>{user.name}</strong>
                          <div style={{ marginTop: '2px' }}>
                            <span style={{ color: '#2C7A4B', fontSize: '11px', fontWeight: 'bold' }}>{user.role}</span>
                          </div>
                          <p style={{ color: '#2C7A4B', fontSize: '12px', margin: '3px 0 0', fontWeight: 'bold' }}>Send first message</p>
                        </div>
                      </div>
                    ))}
                  </>
                )}

                {showNoResults && (
                  <div style={{ padding: '20px', textAlign: 'center' }}>
                    <p style={{ color: colors.secondaryText, fontSize: '13px', margin: 0 }}>No users found matching "{search}"</p>
                  </div>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {selectedContact ? (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 18px', borderBottom: '1px solid ' + colors.border, backgroundColor: colors.card }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: avatarColors[selectedContact.role] || colors.accent, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '15px' }}>
                      {selectedContact.avatar}
                    </div>
                    <div>
                      <h4 style={{ margin: 0, color: colors.primary, fontSize: '15px' }}>{selectedContact.name}</h4>
                      <p style={{ margin: 0, color: avatarColors[selectedContact.role] || colors.accent, fontSize: '12px', fontWeight: 'bold' }}>{selectedContact.role}</p>
                    </div>
                  </div>

                  <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px', backgroundColor: colors.background }}>
                    {currentMessages.length === 0 && (
                      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 0' }}>
                        <p style={{ color: colors.secondaryText, fontSize: '14px', margin: 0 }}>No messages yet. Start the conversation!</p>
                      </div>
                    )}
                    {currentMessages.map(msg => (
                      <div key={msg.id} style={{ display: 'flex', justifyContent: msg.from === 'me' ? 'flex-end' : 'flex-start' }}>
                        <div style={{
                          maxWidth: '65%',
                          padding: '10px 14px',
                          borderRadius: msg.from === 'me' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                          backgroundColor: msg.from === 'me' ? colors.accent : colors.card,
                          color: msg.from === 'me' ? 'white' : colors.text,
                          boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                        }}>
                          <p style={{ margin: 0, fontSize: '14px', lineHeight: '1.5' }}>{msg.text}</p>
                          <p style={{ margin: '4px 0 0', fontSize: '11px', opacity: 0.7, textAlign: msg.from === 'me' ? 'right' : 'left' }}>{msg.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: '10px', padding: '12px 16px', borderTop: '1px solid ' + colors.border, backgroundColor: colors.card, alignItems: 'flex-end' }}>
                    <textarea
                      value={newMessage}
                      onChange={e => setNewMessage(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Type a message… (Enter to send)"
                      rows={2}
                      style={{ flex: 1, padding: '10px 12px', borderRadius: '10px', border: '1px solid ' + colors.border, backgroundColor: colors.background, color: colors.text, fontSize: '14px', outline: 'none', resize: 'none', fontFamily: 'inherit' }}
                    />
                    <button onClick={sendMessage} style={{ border: 'none', backgroundColor: colors.accent, color: 'white', padding: '10px 14px', borderRadius: '10px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M22 2L11 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                  </div>
                </>
              ) : (
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background, textAlign: 'center', padding: '40px' }}>
                  <div style={{ fontSize: '48px', opacity: 0.3 }}>💬</div>
                  <p style={{ margin: '12px 0 4px', color: colors.primary, fontWeight: 'bold', fontSize: '16px' }}>Your Messages</p>
                  <p style={{ margin: 0, color: colors.secondaryText, fontSize: '14px' }}>Select a chat or search for someone to message.</p>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default MessagesPage
