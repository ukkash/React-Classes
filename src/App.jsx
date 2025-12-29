import { BrowserRouter, Route, Routes, UNSAFE_NavigationContext } from "react-router-dom"
import Greet from "./components/Class-comp"
import Counter from "./components/Counter-class"
import Greetings from "./components/Functional-com"
import Linkcomp from "./components/Linkcomp"
import Hook from "./components/hook"
import Navbar from "./components/Navbar"
import Nested from "./components/nested"
import Dashboard from "./components/Dashboard"
import DynamicRoute from "./components/DynamicRoute"
import UseStatetHook from "./components/UseStatetHook"
import Liked from "./components/Liked"
import LiveState from "./components/LiveState"
import BackgroundColor from "./components/BackgroundColor"
import UseEffectHook from "./components/useeffect/UseEffectHook"
import UseEffectHookTwo from "./components/useeffect/UseEffectHookTwo"
import CounterUseEffect from "./components/useeffect/CounterUseEffect"
import UseEffectApi from "./components/useeffect/UseEffectApi"
import WithoutKeys from "./components/WithoutKeys"
import WithKeys from "./components/WithKeys"
import MultipleObject from "./components/MultipleObject"
import Child from "./components/Props/Child"
import Parent from "./components/Props/Parent"
import ParentComponent from "./components/Props/PropsChilling"
import userContext from "./components/UseContext/UserContext"
import UserContextComp from "./components/UseContext/UserContextComp"
import ColorUseContext from "./components/UseContext/ColorUseContext"
import { useState } from "react"
import UseCallBack from "./components/Seminar/UseCallBack"
import UseReduceHook from "./components/Seminar/UseReduceHook"
import UseaEffectLayout from "./components/Seminar/UseaEffectLayout"
import UseRef from "./components/Seminar/UseRef"
import UseMemoHook from "./components/Seminar/UseMemoHook"
import DisplayUserData from "./components/CustomHook/DisplayUserData"
import GetData from "./components/Axios/GetData"
import PostData from "./components/Axios/PostData"
import UpdateData from "./components/Axios/UpdateData"
import DeleteData from "./components/Axios/DeleteData"
import SetItem from "./components/Local Storage/SetItem"
import GetItem from "./components/Local Storage/GetItem"
import RemoveData from "./components/Local Storage/RemoveData"
import SessionSetItem from "./components/Session Storage/SetItem"
import SessionGetItem from "./components/Session Storage/GetItem"
import FormValidation from "./components/Form Validation/Form"
import ReduceCounter from "./Redux/ReduceCounter"
import ReduxCounter from "./Redux/ReduxCounter"
import MessageApp from "./Redux/MessageApp"
import UserList from "./Redux/UserList"
import UseComponenr from "./Redux/UseComponenr"


function App() {

  const user = " zusheelan"

  const [color, setColor] = useState("wheat")

  return (
    // <>
    //   <Greet/>
    //   <Counter/>
    //   <Greetings/>
    // </>

    <userContext.Provider value={{ color, setColor }}>
      <BrowserRouter>

        <Routes>

          <Route path="/" element={<Greet />} />
          <Route path="/counter" element={<Counter />} />
          <Route path="/Function" element={<Greetings username={user} />} />
          <Route path="/link" element={<Linkcomp />} />
          <Route path="/hook" element={<Hook />} />

          <Route path="/nav" element={<Navbar />} >

            <Route path="" element={<Greet />} />
            <Route path="counter" element={<Counter />} />
            <Route path="Function" element={<Greetings />} />
            <Route path="link" element={<Linkcomp />} />
            <Route path="hook" element={<Hook />} />


          </Route>

          <Route path="/nest" element={<Nested />} >
            <Route path="link" element={<Linkcomp />} />
            <Route path="nav" element={<Navbar />} />


          </Route>



          <Route path="/dash" element={<Dashboard />} >

            <Route path="counter" element={<Counter />} />
            <Route path="Function" element={<Greetings />} />
            <Route path="hook" element={<Hook />} />


          </Route>


          <Route path="dyn/:id" element={<DynamicRoute />} />


          {/* {hooks} */}

          <Route path="statehook" element={<UseStatetHook />} />

          <Route path="like" element={<Liked />} />

          <Route path="live" element={<LiveState />} />

          <Route path="/color" element={<BackgroundColor />} />

          <Route path="/useeffect" element={<UseEffectHook />} />

          <Route path="/UseEffect1" element={<UseEffectHookTwo />} />


          <Route path="/CounterUse" element={<CounterUseEffect />} />

          <Route path="/UseApi" element={<UseEffectApi />} />

          <Route path="/Withoutkey" element={<WithoutKeys />} />

          <Route path="/Withkey" element={<WithKeys />} />

          <Route path="/multiple" element={<MultipleObject />} />

          <Route path="/Parent" element={<Parent />} />

          <Route path="/ParentComp" element={<ParentComponent />} />

          <Route path="/usecontcomp" element={<UserContextComp />} />

          <Route path="/coloruse" element={<ColorUseContext />} />

          <Route path="/usecallback" element={<UseCallBack />} />

          <Route path="/reducehook" element={<UseReduceHook />} />

          <Route path="/uselayout" element={<UseaEffectLayout />} />

          <Route path="/useref" element={<UseRef />} />

          <Route path="/usememo" element={<UseMemoHook />} />

          <Route path="/displayuserdata" element={<DisplayUserData />} />


          {/* axios */}
          <Route path="/getdata" element={<GetData />} />
          <Route path="/postdata" element={<PostData />} />
          <Route path="/updatedata" element={<UpdateData />} />
          <Route path="/deletedata" element={<DeleteData />} />

          {/* localStorage */}

          <Route path="/setitem" element={<SetItem />} />
          <Route path="/getitem" element={<GetItem />} />
          <Route path="/removeitem" element={<RemoveData />} />



          {/* session storage  */}
          <Route path="/set" element={<SessionSetItem />} />
          <Route path="/get" element={<SessionGetItem />} />


          {/* form validation  */}

          <Route path="/form" element={<FormValidation />} />


          {/* Reducer  */}

          {/* <Route path="/Reducecounter" element={<ReduceCounter />} /> */}


          {/* RTK COUNTER  */}

           <Route path="/ReduXcounter" element={<ReduxCounter />} />

           <Route path="/messageapp" element={<MessageApp />} />

           <Route path="/userlist" element={<UserList />} />

             <Route path="/usercomp" element={<UseComponenr />} />



        </Routes>

      </BrowserRouter>
    </userContext.Provider>
  )
}

export default App

