/* eslint-disable react-hooks/exhaustive-deps */
import { useState,useCallback,useEffect,useRef } from 'react'

function App() {
  const [length,setLength] = useState(6)
  const [numberAllow,setNumberAllow]=useState(false)
  const[characterAllow,setCharAllow]=useState(false)
  const[password,setPassword]=useState("")

  //useref hook
  const passwordref=useRef()

  const password_gen=useCallback(()=>{
    let pass=""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberAllow) str += "0123456789"
    if(characterAllow) str+= "!@#$%^&*-_+={}[]`~"
    
    for(let i=1;i<= length;i++){
      let char = Math.floor(Math.random()*str.length + 1)
      pass +=str.charAt(char)
    }
    setPassword(pass)

  },[length,numberAllow, characterAllow, setPassword])

  const copyPassword= useCallback(()=>{
    //passwordref used for to do some mouse events
    passwordref.current?.select()
    window.navigator.clipboard.writeText(password)
    let show=alert("copied")
    console.log(show)
  },[password])


  useEffect(()=>{
    password_gen()
  },[length,numberAllow,characterAllow,password_gen])

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-900'>
        <h1 className='text-4xl text-white text-center my-3'>Password Generator</h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-5 bg-white'>
          <input 
          type="text" 
          value={password}
          className='outline-none w-full py-1 px-3'
          placeholder='password'
          readOnly
          ref={passwordref}
          />

          <button 
          onClick={copyPassword}
          className='outline-none bg-blue-700 text-white
          px-3 py-0.5 shrink-0'>Copy</button>
        </div>
        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input 
            type="range"
            min={6}
            max={100}
            value={length} 
            className='cursor-pointer'
            onChange={(e)=>{setLength(e.target.value)}}
             />
             <label htmlFor="">Length:{length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input 
            type="checkbox"
            defaultChecked={numberAllow}
            id="numberInput"
            onChange={()=>{
              setNumberAllow((prev)=>!prev)
            }}
            />
            <label htmlFor="numberInput">Numbers</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input 
            type="checkbox"
            defaultChecked={characterAllow}
            id="characterInput"
            onChange={()=>{
              setCharAllow((prev)=>!prev)
            }}
            />
            <label htmlFor="characterInput">Characters</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
