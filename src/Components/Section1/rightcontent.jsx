import React from 'react'
import Rightcard from './Rightcard'
const Rightcontent = (props) => {
    console.log(props);

    return(
        <div className = 'h-full flex flex-nowrap gap-10 p-6 w-2/3 '>
          {props.users.map((elm, index) => (
        <Rightcard key={index}  img={elm.img} tag={elm.tag} number={index +1} />
       ))}
        </div>
    )
}
export default Rightcontent