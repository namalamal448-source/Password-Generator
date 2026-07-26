import React from 'react'
import Navbar from './Navbar'
import Pagecontent from './Page1Content'
const Section1 = (props) => {
    console.log();
    return (
        <div className= 'h-screen w-full'>
            <Navbar />
            <Pagecontent users = {props.users}/>
        </div>
      
         
      
    )
}
export default Section1