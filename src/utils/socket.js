import { io } from 'socket.io-client'

let socket = null

export function initSocket(token) {
  if (socket && socket.connected) {
    return socket
  }

  socket = io('http://localhost:3000', {
    auth: { token }
  })

  socket.on('connect', () => {
    console.log('Connected to server')
  })

  socket.on('disconnect', () => {
    console.log('Disconnected from server')
  })

  socket.on('error', (error) => {
    console.error('Socket error:', error)
  })

  return socket
}

export function getSocket() {
  return socket
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}

