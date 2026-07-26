import React from 'react'

const ServiceStatus = () => {
  return (
    <div className="mt-6 pt-4 border-t border-slate-800 flex items-center gap-2">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
      </span>
      <span className="text-xs font-medium text-green-500 uppercase tracking-widest">
        System Active
      </span>
    </div>
  )
}

export default ServiceStatus