import React from 'react'
import ServiceIcon from './ServiceIcon'
import ServiceInfo from './ServiceInfo'
import ServiceStatus from './ServiceStatus'
const Section2 = () => {
    return (
        <div className="h-screen w-full bg-blue-300 flex items-center justify-center p-6">
            <div className="max-w-sm w-full bg-pink-900 border border-slate-800 p-8 rounded-2xl shadow-2xl">
              <ServiceIcon />
              <ServiceInfo />
              <ServiceStatus />
        </div>
        </div>
    )
}
export default Section2