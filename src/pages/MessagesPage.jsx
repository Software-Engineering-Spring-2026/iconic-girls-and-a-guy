import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import StudentSidebar from '../components/StudentSidebar'
import colors from '../colors'

const allSearchableUsers = [
  { id: 1, name: 'Ahmed Ali', email: 'ahmed@student.guc.edu.eg', role: 'Student', avatar: 'AA' },
  { id: 2, name: 'Sara Mohamed', email: 'sara@student.guc.edu.eg', role: 'Student', avatar: 'SM' },
  { id: 3, name: 'Omar Hassan', email: 'omar@student.guc.edu.eg', role: 'Student', avatar: 'OH' },
  { id: 4, name: 'Nour Khaled', email: 'nour@student.guc.edu.eg', role: 'Student', avatar: 'NK' },
  { id: 5, name: 'Dr. Sara Sherif', email: 'dr.sara@guc.edu.eg', role: 'Course Instructor', avatar: 'SS' },
  { id: 6, name: 'Dr. Ahmed Mostafa', email: 'dr.ahmed@guc.edu.eg', role: 'Course Instructor', avatar: 'AM' },
  { id: 7, name: 'Admin GUC', email: 'admin@guc.edu.eg', role: 'Admin', avatar: 'AG' },
  { id: 8, name: 'Microsoft HR', email: 'hr@microsoft.com', role: 'Employer', avatar: 'MS' },
  { id: 9, name: 'Google HR', email: 'hr@google.com', role: 'Employer', avatar: 'GH' },
]

function getInitialDataForUser(user) {
  if (!user) return { contacts: [], messages: {} }
  const fn = user.firstName || ''
  const ln = user.lastName || ''

  if (user.role === 'student') {
    const contacts = [
      { id: 'email-dr.sara@guc.edu.eg', name: 'Dr. Sara Sherif', email: 'dr.sara@guc.edu.eg', role: 'Course Instructor', lastMessage: `The deadline is next Friday, ${fn}. Make sure your repo is up to date.`, time: 'Today, 9:05 AM', unread: 1, avatar: 'SS' },
      { id: 'email-dr.ahmed@guc.edu.eg', name: 'Dr. Ahmed Mostafa', email: 'dr.ahmed@guc.edu.eg', role: 'Course Instructor', lastMessage: 'Please review the normalization lecture before the lab.', time: 'Yesterday', unread: 0, avatar: 'AM' },
      { id: 'email-omar@student.guc.edu.eg', name: 'Omar Hassan', email: 'omar@student.guc.edu.eg', role: 'Student', lastMessage: 'Perfect, see you Saturday!', time: 'Apr 28', unread: 0, avatar: 'OH' },
      { id: 'email-nour@student.guc.edu.eg', name: 'Nour Khaled', email: 'nour@student.guc.edu.eg', role: 'Student', lastMessage: 'I shared the study notes on the group.', time: 'Apr 26', unread: 0, avatar: 'NK' },
    ]
    const messages = {
      'email-dr.sara@guc.edu.eg': [
        { id: 1, from: 'me', text: `Good morning Dr. Sara, I wanted to ask about the bachelor project submission deadline.`, time: 'Today, 8:50 AM' },
        { id: 2, from: 'them', text: `Good morning ${fn}! The deadline is next Friday. Make sure your repo is up to date.`, time: 'Today, 9:05 AM' },
      ],
      'email-dr.ahmed@guc.edu.eg': [
        { id: 1, from: 'me', text: 'Dr. Ahmed, could you clarify question 3 from the database assignment?', time: 'Yesterday, 2:10 PM' },
        { id: 2, from: 'them', text: `Sure ${fn}! It is about normalization. Please review the lecture before the lab.`, time: 'Yesterday, 2:45 PM' },
        { id: 3, from: 'me', text: 'Got it, thank you!', time: 'Yesterday, 2:50 PM' },
      ],
      'email-omar@student.guc.edu.eg': [
        { id: 1, from: 'them', text: `Hey ${fn}, are you free to work on the project this weekend?`, time: 'Apr 28, 11:00 AM' },
        { id: 2, from: 'me', text: 'Saturday works for me, around 2 PM?', time: 'Apr 28, 11:10 AM' },
        { id: 3, from: 'them', text: 'Perfect, see you Saturday!', time: 'Apr 28, 11:15 AM' },
      ],
      'email-nour@student.guc.edu.eg': [
        { id: 1, from: 'them', text: `${fn}, I shared the study notes for the upcoming exam on the group.`, time: 'Apr 26, 4:00 PM' },
        { id: 2, from: 'me', text: 'Thanks Nour, really helpful!', time: 'Apr 26, 4:10 PM' },
        { id: 3, from: 'them', text: 'No problem, good luck with the prep!', time: 'Apr 26, 4:12 PM' },
      ],
    }
    return { contacts, messages }
  }

  if (user.role === 'instructor') {
    const colleagueEmail = user.email === 'dr.sara@guc.edu.eg' ? 'dr.ahmed@guc.edu.eg' : 'dr.sara@guc.edu.eg'
    const colleagueName = user.email === 'dr.sara@guc.edu.eg' ? 'Dr. Ahmed Mostafa' : 'Dr. Sara Sherif'
    const colleagueAvatar = user.email === 'dr.sara@guc.edu.eg' ? 'AM' : 'SS'
    const contacts = [
      { id: 'email-ahmed@student.guc.edu.eg', name: 'Ahmed Ali', email: 'ahmed@student.guc.edu.eg', role: 'Student', lastMessage: `Thank you for the feedback, Dr. ${ln}!`, time: 'Today, 10:30 AM', unread: 1, avatar: 'AA' },
      { id: 'email-omar@student.guc.edu.eg', name: 'Omar Hassan', email: 'omar@student.guc.edu.eg', role: 'Student', lastMessage: 'I will submit the revised version by tomorrow.', time: 'Yesterday', unread: 0, avatar: 'OH' },
      { id: 'email-nour@student.guc.edu.eg', name: 'Nour Khaled', email: 'nour@student.guc.edu.eg', role: 'Student', lastMessage: 'Thank you for the extension, Dr. ' + ln + '!', time: 'Apr 28', unread: 0, avatar: 'NK' },
      { id: `email-${colleagueEmail}`, name: colleagueName, email: colleagueEmail, role: 'Course Instructor', lastMessage: 'Perfect, see you Thursday!', time: 'Apr 26', unread: 0, avatar: colleagueAvatar },
    ]
    const messages = {
      'email-ahmed@student.guc.edu.eg': [
        { id: 1, from: 'them', text: `Good morning Dr. ${ln}, I submitted my bachelor project draft. Could you take a look when you have time?`, time: 'Today, 10:00 AM' },
        { id: 2, from: 'me', text: 'Hi Ahmed! I will review it by end of day. Make sure the abstract section is complete.', time: 'Today, 10:15 AM' },
        { id: 3, from: 'them', text: `Thank you for the feedback, Dr. ${ln}!`, time: 'Today, 10:30 AM' },
      ],
      'email-omar@student.guc.edu.eg': [
        { id: 1, from: 'them', text: `Dr. ${ln}, I have a question about the architecture diagram in my project.`, time: 'Yesterday, 1:00 PM' },
        { id: 2, from: 'me', text: 'Omar, the diagram needs to include the database layer. Refer to the lecture slides from week 8.', time: 'Yesterday, 1:30 PM' },
        { id: 3, from: 'them', text: 'I will submit the revised version by tomorrow.', time: 'Yesterday, 2:00 PM' },
      ],
      'email-nour@student.guc.edu.eg': [
        { id: 1, from: 'them', text: `Dr. ${ln}, I am having trouble with the lab assignment. Can I get a small extension?`, time: 'Apr 28, 3:00 PM' },
        { id: 2, from: 'me', text: 'I can give you until Monday, Nour. Please submit by 11 PM.', time: 'Apr 28, 3:20 PM' },
        { id: 3, from: 'them', text: `Thank you for the extension, Dr. ${ln}!`, time: 'Apr 28, 3:25 PM' },
      ],
      [`email-${colleagueEmail}`]: [
        { id: 1, from: 'them', text: `Hi ${fn}, are you available for a faculty meeting this Thursday to discuss the project evaluation criteria?`, time: 'Apr 26, 11:00 AM' },
        { id: 2, from: 'me', text: 'Thursday works for me, 10 AM in the staff room?', time: 'Apr 26, 11:15 AM' },
        { id: 3, from: 'them', text: 'Perfect, see you Thursday!', time: 'Apr 26, 11:20 AM' },
      ],
    }
    return { contacts, messages }
  }

  if (user.role === 'admin') {
    const contacts = [
      { id: 'email-ahmed@student.guc.edu.eg', name: 'Ahmed Ali', email: 'ahmed@student.guc.edu.eg', role: 'Student', lastMessage: 'Thank you, the issue is resolved now.', time: 'Today, 11:05 AM', unread: 1, avatar: 'AA' },
      { id: 'email-dr.sara@guc.edu.eg', name: 'Dr. Sara Sherif', email: 'dr.sara@guc.edu.eg', role: 'Course Instructor', lastMessage: 'Thanks for the quick fix!', time: 'Yesterday', unread: 0, avatar: 'SS' },
      { id: 'email-hr@microsoft.com', name: 'Microsoft HR', email: 'hr@microsoft.com', role: 'Employer', lastMessage: 'We are waiting for the account activation.', time: 'Apr 28', unread: 0, avatar: 'MS' },
      { id: 'email-nour@student.guc.edu.eg', name: 'Nour Khaled', email: 'nour@student.guc.edu.eg', role: 'Student', lastMessage: 'Thanks, I can log in now!', time: 'Apr 26', unread: 0, avatar: 'NK' },
    ]
    const messages = {
      'email-ahmed@student.guc.edu.eg': [
        { id: 1, from: 'them', text: 'Hello Admin, I am unable to log into my account. Could you check what is wrong?', time: 'Today, 10:40 AM' },
        { id: 2, from: 'me', text: 'Hi Ahmed, I checked your account — it was temporarily locked. I have unlocked it now, please try again.', time: 'Today, 10:55 AM' },
        { id: 3, from: 'them', text: 'Thank you, the issue is resolved now.', time: 'Today, 11:05 AM' },
      ],
      'email-dr.sara@guc.edu.eg': [
        { id: 1, from: 'them', text: 'Hi Admin, I cannot see the new course batch I was assigned to. Could you verify the setup?', time: 'Yesterday, 9:00 AM' },
        { id: 2, from: 'me', text: 'Hi Dr. Sara, I have updated your course assignments. You should now see all linked courses in your dashboard.', time: 'Yesterday, 9:25 AM' },
        { id: 3, from: 'them', text: 'Thanks for the quick fix!', time: 'Yesterday, 9:30 AM' },
      ],
      'email-hr@microsoft.com': [
        { id: 1, from: 'them', text: 'Hello, we submitted our company registration a few days ago but our account still shows as pending.', time: 'Apr 28, 2:00 PM' },
        { id: 2, from: 'me', text: 'Hi Microsoft HR, your application is under review. You will receive a notification email once approved — typically within 1 business day.', time: 'Apr 28, 2:20 PM' },
        { id: 3, from: 'them', text: 'We are waiting for the account activation.', time: 'Apr 28, 2:25 PM' },
      ],
      'email-nour@student.guc.edu.eg': [
        { id: 1, from: 'them', text: 'Hi Admin, I forgot my password and the reset email is not arriving. Could you help?', time: 'Apr 26, 10:00 AM' },
        { id: 2, from: 'me', text: 'Hi Nour, I have reset your password to a temporary one. Please check your GUC email and update it after logging in.', time: 'Apr 26, 10:15 AM' },
        { id: 3, from: 'them', text: 'Thanks, I can log in now!', time: 'Apr 26, 10:20 AM' },
      ],
    }
    return { contacts, messages }
  }

  return { contacts: [], messages: {} }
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

function MessagesPage({ embedded = false, startChatWith = null }) {
  const { currentUser } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const incomingChatUser = startChatWith || location.state?.startChatWith
  const isStudent = currentUser?.role === 'student'
  const showStudentSidebar = !embedded && isStudent
  const returnTo = location.state?.returnTo || (isStudent ? '/student/dashboard' : '/instructor-dashboard')
  const returnLabel = location.state?.returnLabel || (isStudent ? 'Back to Dashboard' : 'Back to Instructor Dashboard')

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

  const cleanContacts = (list) => list.filter(contact => !isCurrentUser(contact))

  const [selectedContactId, setSelectedContactId] = useState(null)

  const [contacts, setContacts] = useState(() => {
    const saved = localStorage.getItem(contactsStorageKey)
    const loadedContacts = saved ? JSON.parse(saved) : getInitialDataForUser(currentUser).contacts
    return cleanContacts(loadedContacts)
  })

  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem(messagesStorageKey)
    return saved ? JSON.parse(saved) : getInitialDataForUser(currentUser).messages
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
    if (!incomingChatUser || isCurrentUser(incomingChatUser)) return

    const chatId = getSafeChatId(incomingChatUser)

    const newContact = {
      id: chatId,
      name: incomingChatUser.name,
      email: incomingChatUser.email || '',
      role: incomingChatUser.role || 'Student',
      avatar: incomingChatUser.avatar || getAvatar(incomingChatUser.name),
      lastMessage: incomingChatUser.firstMessage || '',
      time: 'From notification',
      unread: 0,
    }

    setContacts(prev => {
      const withoutSelf = cleanContacts(prev)
      const exists = withoutSelf.some(c =>
        c.id === chatId ||
        c.email === incomingChatUser.email ||
        c.name === incomingChatUser.name
      )

      if (exists) {
        return withoutSelf.map(c =>
          c.id === chatId || c.email === incomingChatUser.email || c.name === incomingChatUser.name
            ? { ...c, ...newContact, unread: 0 }
            : c
        )
      }

      return [newContact, ...withoutSelf]
    })

    setMessages(prev => ({
      ...prev,
      [chatId]: prev[chatId] && prev[chatId].length > 0
        ? prev[chatId]
        : [
            {
              id: Date.now(),
              from: 'them',
              text: incomingChatUser.firstMessage || 'Hello Dr. Sara, I sent you a private message.',
              time: 'From notification',
            },
          ],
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
    ? allSearchableUsers.filter(u =>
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

    setContacts(prev => {
      const exists = prev.some(c => c.id === chatId || c.email === user.email || c.name === user.name)
      if (exists) return prev
      return [newContact, ...cleanContacts(prev)]
    })

    setMessages(prev => ({ ...prev, [chatId]: prev[chatId] || [] }))
    setSelectedContactId(chatId)
    setSearch('')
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

    setNewMessage('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const page = (
    <div
      style={{
        display: 'flex',
        backgroundColor: colors.background,
        minHeight: embedded ? 'auto' : '100vh',
      }}
    >
      {showStudentSidebar && (
        <StudentSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      )}

      <div
        style={{
          marginLeft: showStudentSidebar && sidebarOpen ? '240px' : '0px',
          flex: 1,
          padding: embedded ? '0' : '30px 40px',
          transition: 'margin-left 0.3s',
          minWidth: 0,
        }}
      >
        {showStudentSidebar && !sidebarOpen && (
          <div style={collapsedBarStyle}>
            <button onClick={() => setSidebarOpen(true)} style={collapsedMenuButton}>☰</button>
            <h2 style={{ color: colors.accent, margin: 0, fontSize: '18px' }}>GUCHub</h2>
          </div>
        )}

        {!embedded && (
          <div style={pageHeaderStyle}>
            <h1 style={pageTitleStyle}>Messages</h1>

          </div>
        )}

        <div style={embedded ? embeddedContainerStyle : containerStyle}>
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

              {newUserSuggestions.length > 0 && (
                <>
                  <div style={suggestionDividerStyle}>
                    <span style={suggestionDividerTextStyle}>Start a new conversation</span>
                  </div>

                  {newUserSuggestions.map(user => (
                    <div key={`new-${user.id}`} onClick={() => startNewChat(user)} style={newUserItemStyle}>
                      <div style={{ ...avatarStyle, backgroundColor: '#7AA874' }}>{user.avatar}</div>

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

              {search.trim().length >= 2 && filteredContacts.length === 0 && newUserSuggestions.length === 0 && (
                <div style={noResultsStyle}>
                  <p style={{ margin: 0, color: '#8A7B6F', fontSize: '14px' }}>No users found matching "{search}".</p>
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
                      <p style={{ margin: 0, color: '#B0A090', fontSize: '14px' }}>No messages yet. Start the conversation!</p>
                    </div>
                  )}

                  {currentMessages.map(msg => (
                    <div key={msg.id} style={{ display: 'flex', justifyContent: msg.from === 'me' ? 'flex-end' : 'flex-start' }}>
                      <div
                        style={{
                          ...bubbleStyle,
                          backgroundColor: msg.from === 'me' ? colors.accent : '#FFFFFF',
                          color: msg.from === 'me' ? '#FFFFFF' : '#4B3A2F',
                          borderRadius: msg.from === 'me' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                        }}
                      >
                        <p style={{ margin: 0, fontSize: '14px', lineHeight: '1.5' }}>{msg.text}</p>
                        <p style={{ margin: '4px 0 0', fontSize: '11px', opacity: 0.7, textAlign: msg.from === 'me' ? 'right' : 'left' }}>
                          {msg.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={inputAreaStyle}>
                  <input
                    type="text"
                    value={newMessage}
                    onChange={e => setNewMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type a message…"
                    style={messageInputStyle}
                  />
                  <button onClick={sendMessage} style={sendButtonStyle}>Send</button>
                </div>
              </>
            ) : (
              <div style={placeholderStyle}>
                <div style={{ fontSize: '48px', opacity: 0.4 }}>💬</div>
                <p style={{ margin: '12px 0 4px', color: '#4B3A2F', fontWeight: 'bold', fontSize: '16px' }}>Your Messages</p>
                <p style={{ margin: 0, color: '#8A7B6F', fontSize: '14px' }}>Select a chat or search for someone to message.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )

  return page
}

const collapsedBarStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '15px',
  marginBottom: '25px',
  backgroundColor: colors.primary,
  padding: '12px 20px',
  borderRadius: '10px',
}

const collapsedMenuButton = {
  backgroundColor: 'transparent',
  border: 'none',
  color: 'white',
  cursor: 'pointer',
  fontSize: '20px',
  padding: '0',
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
  gridTemplateColumns: '300px 1fr',
  height: 'calc(100vh - 160px)',
  backgroundColor: colors.card,
  borderRadius: '14px',
  overflow: 'hidden',
  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
  border: '1px solid ' + colors.border,
}

const embeddedContainerStyle = {
  display: 'grid',
  gridTemplateColumns: '300px 1fr',
  height: '620px',
  backgroundColor: colors.card,
  borderRadius: '14px',
  overflow: 'hidden',
  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
  border: '1px solid ' + colors.border,
}

const leftPanelStyle = {
  borderRight: '1px solid ' + colors.border,
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: colors.card,
  minHeight: 0,
}

const leftHeaderStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '18px 16px 14px',
  borderBottom: '1px solid ' + colors.border,
}

const chatsHeadingStyle = {
  margin: 0,
  color: colors.primary,
  fontSize: '16px',
  fontWeight: '700',
  letterSpacing: '0.2px',
}

const unreadBadgeStyle = {
  backgroundColor: colors.accent,
  color: '#fff',
  borderRadius: '999px',
  padding: '2px 8px',
  fontSize: '11px',
  fontWeight: 'bold',
}

const searchInputStyle = {
  margin: '10px 12px',
  padding: '9px 12px',
  borderRadius: '8px',
  border: '1px solid ' + colors.border,
  backgroundColor: colors.background,
  color: colors.text,
  fontSize: '13px',
  outline: 'none',
  width: 'calc(100% - 24px)',
  boxSizing: 'border-box',
}

const contactListStyle = {
  flex: 1,
  overflowY: 'auto',
  minHeight: 0,
}

const contactItemStyle = {
  display: 'flex',
  gap: '11px',
  padding: '11px 14px',
  cursor: 'pointer',
  borderBottom: '1px solid ' + colors.border,
  transition: 'background 0.15s',
}

const newUserItemStyle = {
  display: 'flex',
  gap: '11px',
  padding: '11px 14px',
  cursor: 'pointer',
  borderBottom: '1px solid ' + colors.border,
  borderLeft: '3px solid #7AA874',
  backgroundColor: '#F6FBF6',
}

const avatarStyle = {
  width: '40px',
  height: '40px',
  borderRadius: '50%',
  backgroundColor: colors.accent,
  color: '#fff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 'bold',
  fontSize: '14px',
  flexShrink: 0,
}

const contactInfoStyle = {
  flex: 1,
  minWidth: 0,
}

const contactTopRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'baseline',
  gap: '6px',
}

const contactNameStyle = {
  color: colors.primary,
  fontSize: '13px',
  fontWeight: '600',
}

const contactTimeStyle = {
  color: colors.secondaryText,
  fontSize: '11px',
  whiteSpace: 'nowrap',
  flexShrink: 0,
}

const contactMidRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: '2px',
}

const contactRoleStyle = {
  color: colors.accent,
  fontSize: '11px',
  fontWeight: '600',
}

const unreadDotStyle = {
  backgroundColor: colors.accent,
  color: '#fff',
  borderRadius: '999px',
  padding: '1px 6px',
  fontSize: '11px',
  fontWeight: 'bold',
  flexShrink: 0,
}

const contactPreviewStyle = {
  color: colors.secondaryText,
  fontSize: '12px',
  margin: '3px 0 0',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
}

const suggestionDividerStyle = {
  padding: '7px 14px 5px',
  backgroundColor: colors.background,
  borderBottom: '1px solid ' + colors.border,
}

const suggestionDividerTextStyle = {
  fontSize: '10px',
  fontWeight: 'bold',
  color: '#7AA874',
  textTransform: 'uppercase',
  letterSpacing: '0.6px',
}

const noResultsStyle = {
  padding: '24px 16px',
  textAlign: 'center',
}

const rightPanelStyle = {
  display: 'flex',
  flexDirection: 'column',
  minHeight: 0,
  backgroundColor: colors.background,
}

const chatHeaderStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  padding: '14px 20px',
  borderBottom: '1px solid ' + colors.border,
  backgroundColor: colors.card,
}

const chatHeaderAvatarStyle = {
  width: '40px',
  height: '40px',
  borderRadius: '50%',
  backgroundColor: colors.accent,
  color: '#fff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 'bold',
  fontSize: '14px',
  flexShrink: 0,
}

const chatHeaderNameStyle = {
  margin: 0,
  color: colors.primary,
  fontSize: '15px',
  fontWeight: '700',
}

const chatHeaderRoleStyle = {
  margin: '2px 0 0',
  color: colors.accent,
  fontSize: '12px',
  fontWeight: '600',
}

const messagesAreaStyle = {
  flex: 1,
  overflowY: 'auto',
  padding: '20px 22px',
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  backgroundColor: colors.background,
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
  maxWidth: '62%',
  padding: '10px 14px',
  boxShadow: '0 1px 3px rgba(0,0,0,0.07)',
}

const inputAreaStyle = {
  display: 'flex',
  gap: '10px',
  padding: '12px 16px',
  borderTop: '1px solid ' + colors.border,
  backgroundColor: colors.card,
  alignItems: 'center',
}

const messageInputStyle = {
  flex: 1,
  padding: '10px 14px',
  borderRadius: '22px',
  border: '1px solid ' + colors.border,
  backgroundColor: colors.background,
  color: colors.text,
  fontSize: '14px',
  outline: 'none',
  fontFamily: 'inherit',
}

const sendButtonStyle = {
  border: 'none',
  backgroundColor: colors.accent,
  color: '#FFFFFF',
  padding: '10px 20px',
  borderRadius: '22px',
  cursor: 'pointer',
  fontWeight: '600',
  fontSize: '14px',
  flexShrink: 0,
}

const placeholderStyle = {
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: colors.background,
  textAlign: 'center',
  padding: '40px',
}

export default MessagesPage
