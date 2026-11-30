import { createContext, useEffect, useReducer } from 'react'

const getUserFromStorage = () => {
   try {
      const storedUser = localStorage.getItem("user")
      if (!storedUser || storedUser === "undefined") return null
      return JSON.parse(storedUser)
   } catch (error) {
      localStorage.removeItem("user")
      return null
   }
}

const initial_state = {
   user: getUserFromStorage(),
   loading: false,
   error: null
}

export const AuthContext = createContext(initial_state)

const AuthReducer = (state, action) => {
   switch (action.type) {
      case 'LOGIN_START':
         return {
            user: null,
            loading: true,
            error: null
         }
      case 'LOGIN_SUCCESS':
         return {
            user: action.payload || null,
            loading: false,
            error: null
         }
      case 'LOGIN_FAILURE':
         return {
            user: null,
            loading: false,
            error: action.payload
         }
      case 'REGISTER_SUCCESS':
         return {
            user: null,
            loading: false,
            error: null
         }
      case 'LOGOUT':
         return {
            user: null,
            loading: false,
            error: null
         }

      default:
         return state
   }
}

export const AuthContextProvider = ({ children }) => {
   const [state, dispatch] = useReducer(AuthReducer, initial_state)

   useEffect(() => {
      if (state.user) {
         localStorage.setItem("user", JSON.stringify(state.user))
      } else {
         localStorage.removeItem("user")
      }
   }, [state.user])

   return (
      <AuthContext.Provider
         value={{
            user: state.user,
            loading: state.loading,
            error: state.error,
            dispatch,
         }}
      >
         {children}
      </AuthContext.Provider>
   )
}
