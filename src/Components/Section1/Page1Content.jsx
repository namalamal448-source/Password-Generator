import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './rightcontent'
const Pagecontent = (props) => {
    return(
<div className = 'py-10 flex justify-between items-center px-18 h-[90vh]'>
    <Leftcontent />
    <Rightcontent  users={props.users}/>
     
</div>
    )
}
export default Pagecontent