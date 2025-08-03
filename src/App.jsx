import React from 'react'
import { Provider } from 'react-redux'
import { store } from './App/Store'
import Todo from './features/Todo/index'
export default function App() {
  return (
    <Provider store={store}>
      <Todo />
    </Provider>
  )
}
