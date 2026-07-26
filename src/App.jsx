import React from 'react'
import Section1 from './Components/Section1/Section1';
import Section2 from './Components/Section2/muneeba';
import Section3 from './Components/Section3/CounterProject';
import CardsSection from './Components/CardsSection/CardsSection';
import PasswordGenerator from './Components/Section4/Passowrdgenerater';
const App = () => {
    const users = [

    {
        img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmVzc2lvbmFsfGVufDB8fDB8fHww',
        intro: '',
        tag: 'Satisfied'
    },

    {
        img: 'https://images.unsplash.com/photo-1664575602554-2087b04935a5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cHJvZmVzc2lvbmFsJTIwd29tYW58ZW58MHx8MHx8fDA%3D',
        intro: '',
        tag: 'Underserved'
    },

    {
        img: 'https://images.unsplash.com/photo-1600275669439-14e40452d20b?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D',
        intro: '',
        tag: 'UnderBanked'
    }

    ]
    return (
        <div>
       <Section1  users={users}/>
       <Section2 />
       <Section3 />
       <CardsSection />
       <PasswordGenerator />
       
        </div>
    )
}
export default App