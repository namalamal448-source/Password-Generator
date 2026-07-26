import React from 'react'
const Rightcardcontent = (props) => {
    return(
 <div className = 'absolute  top-0 left-0  p-6 flex flex-col justify-between h-full w-full'>
            <h2 className = 'bg-white rounded-full h-12 w-12 flex justify-center items-center text-xxl font-semibold p-8'>{props.number}</h2>
            <div>
                <p className = 'text-xl leading-normal text-white mb-10'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae ex beatae rerum incidunt tempore error.</p>
                <div>
                    <button className = 'bg-blue-600 text-white px-8 py-3 rounded-full text-lg font-medium'>{props.tag}</button>
                    <button className = 'bg-blue-600 text-white px-4 py-3 rounded-full text-lg font-medium p-3'><i><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right-icon lucide-arrow-right"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></i></button>
                </div>
            </div>
             </div>
    )
}
export default Rightcardcontent 