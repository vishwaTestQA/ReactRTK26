import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Test1 from './components/Test1'
import Todos from './Todos'
import FetchFilter from './FetchFilterSimple'
import TodosUR from './TodosUndoRedo/TodosUR'
import { AuthProvider } from './RBAC/AuthProvider'
import HomePageRBAC from './RBAC/HomePageRBAC'
import { Link, Route, Routes } from 'react-router-dom'
import PreviousComponent from './hooks/PreviousComponent'
import FetchHook from './hooks/FetchHook'
import PreviousComponent1 from './hooks/PreviousComponent1'
import PreviousComponent2 from './hooks/PreviousComponent2'
import LocalStorageHook from './hooks/LocalStorageHook'
import ReducerTest from './components/ReducerTest'
import ContextComponent from './components/ContextComponent'
import ContextProvider from './components/ContextProvider'
import ProductManipulationReducer from './components/ProductManipulationReducer'
import FilterWithMemo from './components/FilterWithMemo'

function App() {

  return (
    <>
      {/* <div>React</div> */}
      {/* <Test1/> */}
      {/* <Todos/> */}
      {/* <FetchFilter/> */}
      {/* <TodosUR/> */}
      {/* <AuthProvider>
        <Routes>
          <Route path='/HomepageRBAC' element ={<HomePageRBAC/>}/>
        </Routes>
      </AuthProvider> */}

{/* <PreviousComponent/> */}
{/* <FetchHook/> */}
<Link to='/previousComp1'>PreviousComp1</Link>
<Link to='/previousComp2'>PreviousComp2</Link>
<Link to='/fetchHook'>UseFetchHook</Link>
<Link to='/localStorage'>useLoacalStorage</Link>
<Link to='/test'>Test</Link>
<Link to='/reducerManual'>ReducerManual</Link>
<Link to='/context'>ContextCount</Link>
<Link to='/manipulateItems'>ProductAddRemove</Link>
<Link to='/filterProduct'>FilterProduct</Link>

<Routes>
  <Route path='/previousComp1' element={<PreviousComponent1/>}/>
  <Route path='/previousComp2' element={<PreviousComponent2/>}/>
  <Route path='/fetchHook' element={<FetchHook/>}/>
  {/* <Route path='/localStorage' element={<LocalStorageHook/>}/> */}
  <Route path='/reducerManual' element={<ReducerTest/>}/>
  

  <Route path='/context' element={<ContextComponent/>}/>
  <Route path='/manipulateItems' element={<ProductManipulationReducer/>}/>
  <Route path='/filterProduct' element={<FilterWithMemo/>}/>
</Routes>


    </>
  )
}

export default App
