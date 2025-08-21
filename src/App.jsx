import { useState } from 'react'
import './App.css'
import Counter from './Component/State/Counter'
import Cart from './Component/State/Cart'
import { UseEffectExam } from './Component/UseEffect/UseEffectExam'
import Apimethod from './Component/Api-method/Apimethod'
import Loginform from './Component/ref/Loginform'
import UseMemoTask from './Component/Usememo/UseMemoTask'
import UseCallBacktask from './Component/Usecallback/UseCallBacktask'

function App() {
  return (
    <>
   {/*<Counter/>*/}
    {/*<Cart/>*/}
    {/*<UseEffectExam/>*/}
    {/*<Apimethod/>*/}
    {/*<Loginform/>*/}
    {/*<UseMemoTask/>*/}
    <UseCallBacktask/>
   </>
   )
}

export default App
