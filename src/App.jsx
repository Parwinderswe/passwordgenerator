import { useState, useCallback, useEffect, useRef, use } from 'react'

function App() {
  const [length, setLength] = useState(8)
  const [password, setPassword] = useState('')
const [numAllowed, setNumAllowed] = useState(false)
const [charAllowed, setCharAllowed] = useState(false)

  const generatePassword = useCallback(() => {
    let pass ="";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz" ;
    if(numAllowed){
      str += "0123456789";
    }
    if(charAllowed){
      str += "!@#$%^&*()_+";
    }
    for(let i=0; i<length; i++){
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, numAllowed, charAllowed, setPassword]);

  const passwordRef = useRef(null);
  
  const copyPasswordToClipboard =useCallback(() => {
    passwordRef.current.select();
    passwordRef.current.setSelectionRange(0, 3);
    //passwordRef.current.setSelectionRange(0, password.length);
    navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    generatePassword();
  }, [length, numAllowed, charAllowed, generatePassword]);
  

  return (
    <div className="w-full max-w-md px-4 py-3 mx-auto my-8 text-orange-500 bg-gray-800 rounded-lg shadow-md">
      <h1 className='my-3 text-center text-white'>Password generator</h1>
      <div className="flex mb-4 overflow-hidden rounded-lg shadow">
        <input
          type="text"
          className="w-full px-3 py-2 text-gray-700 bg-gray-200"
          value={password}
          placeholder='Enter password here'
          readOnly
          ref={passwordRef}
        />
        <button
        onClick={copyPasswordToClipboard}
        className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'
        >copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
      <div className='flex items-center gap-x-1'>
      <input 
        type="range"
        value={length}
        min={4}
        max={20}
        onChange={(e) => setLength(e.target.value)}
        />
        <label>Length: {length}</label>
      </div>
      <div className='flex items-center gap-x-1'>
      <input 
        type="checkbox"
        checked={numAllowed}
        onChange={() => setNumAllowed((prev)=>!prev)}
        />
        <label>Numbers</label>
      </div>
      <div className='flex items-center gap-x-1'>
      <input 
        type="checkbox"
        checked={charAllowed}
        onChange={(e) => setCharAllowed(e.target.checked)}
        />
        <label>Characters</label>
      </div>
      
      </div>
      </div>

  )
}

export default App