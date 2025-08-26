import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { AuthContextProvider } from './context/AuthContext.jsx'
import { ChatContextProvider } from './context/ChatContext.jsx'
require('dotenv').config();

console.log(process.env);

createRoot(document.getElementById('root')).render(
  <AuthContextProvider>
    <ChatContextProvider>
     <StrictMode>
      <App />
     </StrictMode>
    </ChatContextProvider>
  </AuthContextProvider>
)
