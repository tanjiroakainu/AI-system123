import type { ChatMessage, UserRole } from '@/types'

export function getChatMessages(): ChatMessage[] {
  const stored = localStorage.getItem('chatMessages')
  if (stored) {
    return JSON.parse(stored)
  }
  return []
}

export function saveChatMessages(messages: ChatMessage[]): void {
  localStorage.setItem('chatMessages', JSON.stringify(messages))
}

export function addChatMessage(
  userId: string,
  userName: string,
  userRole: UserRole,
  message: string
): ChatMessage {
  const messages = getChatMessages()
  const newMessage: ChatMessage = {
    id: Date.now().toString(),
    userId,
    userName,
    userRole,
    message,
    createdAt: new Date().toISOString()
  }
  messages.push(newMessage)
  saveChatMessages(messages)
  return newMessage
}

