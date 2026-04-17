import React from 'react'
import ReactDOM from 'react-dom/client'
import { ChakraProvider, extendTheme } from '@chakra-ui/react'
import App from './App.jsx'
import './index.css'

// Custom Chakra UI theme
const theme = extendTheme({
  config: {
    initialColorMode: 'light',
    useSystemColorMode: false,
  },
  colors: {
    brand: {
      50: '#f0f9f4',
      100: '#d9f0e3',
      200: '#b6e0c8',
      300: '#89cca6',
      400: '#5aad82',
      500: '#378f61',
      600: '#27714d',
      700: '#225a40',
      800: '#1e4934',
      900: '#1a3f2c',
    },
    accent: {
      50: '#fef5e6',
      100: '#fcecd6',
      200: '#fad6ad',
      300: '#f6b97d',
      400: '#f1934b',
      500: '#ee7631',
      600: '#dc5b21',
      700: '#b6471d',
      800: '#903b20',
      900: '#733321',
    }
  },
  fonts: {
    heading: "'Playfair Display', serif",
    body: "'Inter', sans-serif",
  },
  styles: {
    global: {
      body: {
        bg: 'gray.50',
        color: 'gray.900',
      }
    }
  },
  components: {
    Button: {
      defaultProps: {
        colorScheme: 'brand',
      },
    },
  },
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ChakraProvider theme={theme}>
      <App />
    </ChakraProvider>
  </React.StrictMode>,
)
