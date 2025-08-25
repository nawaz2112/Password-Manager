import React, { useEffect } from 'react'
import { useRef, useState } from 'react';
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';
const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    const [form, setform] = useState({ site: '', username: '', password: '' })
    let [passwordArray, setpasswordArray] = useState([])
    const getPasswords = async () => { 
        let req = await fetch("http://localhost:3000/")
        let passwords = await req.json();
        setpasswordArray(passwords)
        console.log(passwords)
     }
    useEffect(() => {
        
        getPasswords()
        
        }
    , [])
    // const [form,setForm] = useState({site: "", username: "", password:""})
    function showPassword() {
    passwordRef.current.type = "text";
    if (ref.current.src.includes("eyecl.png")) {
        ref.current.src = "eyeop.png";
        passwordRef.current.type = "password";
    }
    else {
        ref.current.src = "eyecl.png";
        passwordRef.current.type = "text";
    }
}
const savePassword = async () => {
    // if(form.site.length >3 && form.username.length > 3 && form.password.length >3){
        if(form.id){
        await fetch("http://localhost:3000/",{method: "DELETE", headers: {"Content-Type":"application/json"},body : JSON.stringify({ id:form.id})})
        }
        setpasswordArray([...passwordArray, {...form, id: uuidv4() }])
        await fetch("http://localhost:3000/",{method:'POST',headers: {"Content-Type":"application/json"},body:JSON.stringify({...form, id: uuidv4()})})
    // }
    // Reset form
    setform({ site: "", username: "", password: "" });

    // Show toast
    toast('Password Saved', {
        position: "bottom-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        theme: "dark",
        transition: Bounce,
    });
};

    const deletePassword = async (id) => {
        let c = confirm("Do you really want to delete this password")
        if (c) {
            setpasswordArray(passwordArray.filter(item => item.id !== id))
            // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)))
            let res = await fetch("http://localhost:3000/",{method: "DELETE", headers: {"Content-Type":"application/json"},body : JSON.stringify({ id})})
            console.log("deleting password with id " + id)
            toast('Password Deleted!', {
                position: "bottom-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: Bounce,
            });
        }
    }
    const editPassword = (id) => {
        console.log("editing password with id " + id)
        setform({...passwordArray.filter(item => item.id === id)[0],id:id})
        setpasswordArray(passwordArray.filter(item => item.id != id))
    }
    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }
    const copyText = (text) => {
        toast('Copied to ClipBoard ' + text, {
            position: "bottom-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });
        navigator.clipboard.writeText(text);
    }
    return (
        // <div>
        // <div class="absolute inset-0 -z-10 h-full w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]"></div>
        // <div className="mx-auto bg-slate-800 container px-40"></div>
        // <h1>PassOP</h1>
        // <p>Your own Password Manager</p>
        // <div className="text-white flex flex-col p-40">
        //     <input type="text" name="" id=""/>
        //     <div className="flex">
        //         <input className='rounded-full' type="text"/>
        //         <input type="text"/> 
        //     </div>
        // </div>
        // </div>
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}
            />
            <ToastContainer />
            <div className="h-full w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#aaa_40%,#63e_100%)]">

                <div className=" p-2 md:p-0 md:mycontainer py-2">
                    <h1 className='font-bold text-center text-4xl'>
                        <span className='text-green-700'>&lt;</span>
                        Pass
                        <span className='text-green-700'>OP\&gt;</span>
                    </h1>
                    <p className='text-green-900 text-center text-lg'>Your own Password Manager</p>
                    <div className="flex flex-col p-4 text-black gap-8 items-center">
                        <input value={form.site} onChange={handleChange} placeholder='Enter website URL' className='rounded-full border border-green-500 w-full p-4 py-1' type="text" name="site" id="site" />
                        <div className="flex flex-col md:flex-row w-full gap-8">
                            <input value={form.username} onChange={handleChange} placeholder='Enter Username' className='rounded-full border border-green-500 w-full p-4 py-1' type="text" name="username" id="username" />
                            <div className="relative">
                                <input ref={passwordRef} value={form.password} onChange={handleChange} placeholder='Enter Password' className='rounded-full border border-green-500 w-full p-4 py-1' type="password" name="password" id="password" />
                                <span className='absolute right-[8px] top-[8px] cursor-pointer' onClick={showPassword}>
                                    <img ref={ref}  width={20} src="eyeop.png" alt="eye" />
                                </span>
                            </div>
                        </div>
                        <button onClick={savePassword} className='flex justify-center items-center bg-green-600 rounded-full px-6 py-2 w-fit hover:bg-green-500 gap-2 border border-green-900'>
                            <lord-icon
                                src="https://cdn.lordicon.com/efxgwrkc.json"
                                trigger="in"
                                delay="1500"
                            >
                            </lord-icon>
                            Save Password
                        </button>
                    </div>
                    <div className="passwords">
                        <h2 className='font-bold text-2xl py-4'>Your Passwords</h2>
                        {passwordArray.length === 0 && <div> No passwords to show </div>}
                        {passwordArray.length != 0 &&
                            <table className="table-auto w-full rounded-md overflow-hidden">
                                <thead className="bg-green-800">
                                    <tr>
                                        <th className='py-2'>Site</th>
                                        <th className='py-2'>Username</th>
                                        <th className='py-2'>Password</th>
                                        <th className='py-2'>Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="">
                                    {passwordArray.map((item) => {
                                        return <tr>
                                            <td className=' py-2 border border-white text-center'>
                                                <div className='flex justify-center item-center'>
                                                    <a href={item.site} target='_blank'>{item.site} </a>
                                                    <div className='copyicon cursor-pointer size-7 w-25 h-25 py-1' onClick={() => { copyText(item.site) }}>
                                                        <img src="copy.svg" alt="copy" />
                                                    </div>
                                                </div>
                                            </td>
                                            <td className=' py-2 border border-white text-center'>
                                                <div className='flex justify-center item-center'>
                                                    {item.username}
                                                    <div className='copyicon cursor-pointer size-7 w-25 h-25 py-1' onClick={() => { copyText(item.username) }}>
                                                        <img src="copy.svg" alt="copy" />
                                                    </div>
                                                </div>
                                            </td>
                                            <td className=' py-2 border border-white text-center'>
                                                <div className='flex justify-center item-center'>
                                                   {'*'.repeat(item.password.length)}
                                                    <div className='copyicon cursor-pointer size-7 w-25 h-25 py-1' onClick={() => { copyText(item.password) }}>
                                                        <img src="copy.svg" alt="copy"/>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className=' py-2 border border-white text-center'>
                                                <div className='flex items-center justify-center gap-1 cursor-pointer'>
                                                    <span className='cursor-pointer' onClick={() => { editPassword(item.id) }}><img src="edit.svg" alt="edit" className='w-6' /></span>
                                                    <span className='cursor-pointer' onClick={() => { deletePassword(item.id) }}><img src="delete.svg" alt="delete" className='w-6' /></span>
                                                </div>
                                            </td>
                                        </tr>
                                    })}
                                </tbody>
                            </table>
                        }
                    </div>
                </div>
                <div style={{ height: '170px' }}></div>
            </div>
        </>
        // </div >
    )
}

export default Manager