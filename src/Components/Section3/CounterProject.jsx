import React, { useState } from 'react';

const CounterProject = () => {
    const [counterValue, setCounterValue] = useState(5);
    
    const resetValue = () => {
        setCounterValue(0);
    };

    const addValue = () => {
       
            setCounterValue(counterValue + 1);
    };

    const removeValue = () => {
        if (counterValue > 0) {
            setCounterValue(counterValue - 1);
        }
    };

    return (
        <div className='counter-project h-screen w-full flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600'>
            <div className='counter-project__item bg-white shadow-2xl rounded-2xl p-8 text-center w-80'>
                <h1 className='text-3xl font-bold text-gray-800 mb-4'>
                    Counter Project
                </h1>

                <p className='text-xl font-semibold text-gray-700 mb-6'>
                    Counter value: {counterValue}
                </p>

                <button
                    onClick={addValue}
                    className='bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg font-medium transition duration-300 w-full mb-3'
                >
                    Add value
                </button>

                <button
                    onClick={removeValue}
                    className='bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg font-medium transition duration-300 w-full gap-3 mb-3'
                >
                    Remove value
                </button>
                <button
                    onClick={resetValue}
                    className='bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg font-medium transition duration-300 w-full'
                >
                    Reset
                </button>
            </div>
        </div>
    );
};

export default CounterProject;
