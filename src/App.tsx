import { Route, Routes } from "react-router-dom";
import { Header } from "./components/common/Header.tsx";
import { Navbar } from "./components/common/Navbar.tsx";
import { Dashboard } from "./components/Dashboard.tsx";
import { UserList } from "./components/user/UserList.tsx";
import { GroupList } from "./components/group/GroupList.tsx";
import { Test } from "./components/Test.tsx";
import './index.css'

export function App(props) {
  return (
    <div className="app-container">
      <Header/>
      <Navbar/>
      <div className="app-content">
        <Routes>
          <Route path="/" element={
            <Dashboard dispatch={props.dispatch}/>
          }/>

          <Route path="/users" element={
            <UserList dispatch={props.dispatch} users={props.state.users}/>
          }/>

          <Route path="/groups" element={
            <GroupList dispatch={props.dispatch} groups={props.state.groups}/>
          }/>

          <Route path="/test" element={
            <Test/>
          }/>
        </Routes>
      </div>
    </div>
  )
}
