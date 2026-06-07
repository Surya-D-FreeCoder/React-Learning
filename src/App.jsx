import { useState } from 'react'
import heroImg from './assets/hero.png'
import ProfileCard from './PropsLearning/ProfileCard'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Props1 from './PropsLearning/Props1'
import Dynamic from './PropsLearning/Dynamic'
import Task1 from './PropsPractice/Tasks/Task1'
import Task2 from './PropsPractice/Tasks/Task2'
import Counter from './UseState/Counter'
import HideShow from './UseState/HideShow'
import Likes from './UseState/Likes'
import LiveName from './UseState/LiveName'
import AddFruits from './UseState/AddFruits'
import DeleteFruits from './UseState/DeleteFruits'
import Todo from './UseState/Todo'

function App() {


  return (
    <>
      {/*<Props1 title = "Hello" description = "This is a simple component that takes in props and displays them." />
      <Props1 title = "Hii" description = "This is another simple component that takes in props and displays them." />
      <Props1 title = "Hello" description = "This is a simple component that takes in props and displays them." /> */}

      {/*<ProfileCard name = "John Doe" role = "Software Engineer" image = {heroImg} />
       <ProfileCard name = "Joe" role = "Software Engineer" image = {reactLogo} />
        <ProfileCard name = "John" role = "Software Engineer" image = {viteLogo} />

       this is task for props practice
       <Task1/>    <hr /> <br /><br /><br /><br /><br />
       <Task2/>

      <Counter/>

      <HideShow/>

      <Likes/>

      <LiveName/>

      <AddFruits/>
      <DeleteFruits/> */}

      <Todo/>

    </>
  )
}

export default App
