import { useState, useEffect } from "react"

import { Plus, Sun, Moon, Search, User, Clock, Tag, Lock, SquarePen, Trash2, MoreHorizontal, X } from "lucide-react"

import { Autocomplete, TextField, InputAdornment } from "@mui/material"

const Status = [
    { label: "Active" },
    { label: "Inactive" }
]

const City = [
    { label: "Dushanbe" },
    { label: "Bokhtar" },
    { label: "Khujand" }
]

let api = "https://69945548fade7a9ec0f50fe4.mockapi.io/users"

export default function Crud() {

    const [users, setUsers] = useState([])
    const [openMenuId, setOpenMenuId] = useState(null)

    const [openForm, setOpenForm] = useState(false)
    const [editId, setEditId] = useState(null)

    const [form, setForm] = useState({
        name: "",
        email: "",
        city: "",
        phone: "",
        status: true,
        img: ""
    })

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    async function get() {
        try {
            const res = await fetch(api)
            const data = await res.json()
            setUsers(data)
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        get()
    }, [])

    function openAdd() {
        setForm({
            name: "",
            email: "",
            city: "",
            phone: "",
            status: true,
            img: ""
        })
        setEditId(null)
        setOpenForm(true)
    }

    function openEdit(user) {
        setForm(user)
        setEditId(user.id)
        setOpenForm(true)
    }

    async function handleSave() {
        if (editId) {
            await fetch(`${api}/${editId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form)
            })
        } else {
            await fetch(api, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form)
            })
        }

        setOpenForm(false)
        get()
    }

    async function handleDelete(id) {
        await fetch(`${api}/${id}`, {
            method: "DELETE"
        })

        get()
    }

    return (
        <>
            <div className="max-w-[1340px] lg:mx-auto">
                <div className="lg:flex lg:ml-0 ml-5  justify-between items-center pt-3">
                    <h1 className="text-[28px] font-light font-medium">User List</h1>

                    <div className="flex lg:gap-[40px] gap-24 lg:mt-0 mt-5">
                        <button
                            onClick={openAdd}
                            className="bg-[#2196F3] text-white w-[110px] p-[8px_10px] rounded-[4px] flex items-center justify-center font-medium gap-3"
                        >
                            <Plus /> New
                        </button>

                        <div className="flex lg:mr-0 mr-5">
                            <button className="lg:w-[110px] p-[8px_10px] bg-white border border-gray-400 rounded-tl-[4px] rounded-bl-[4px] hover:bg-[#00000014] flex items-center justify-center font-medium gap-3">
                                <Sun /> Light
                            </button>
                            <button className="lg:w-[110px] p-[8px_10px] bg-white border border-gray-400 rounded-tr-[4px] rounded-br-[4px] hover:bg-[#00000014] flex items-center justify-center font-medium gap-3">
                                Dark <Moon />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-10 lg:flex justify-between lg:mx-0 mx-5">
                    <div className="flex items-center gap-5 lg:mb-0 mb-5">
                        <Autocomplete
                            disablePortal
                            options={Status}
                            sx={{ width: 220 }}
                            renderInput={(params) => <TextField {...params} label="All Status" />}
                        />

                        <Autocomplete
                            disablePortal
                            options={City}
                            sx={{ width: 220 }}
                            renderInput={(params) => <TextField {...params} label="All cites" />}
                        />
                    </div>

                    <TextField
                        label="Search"
                        variant="outlined"
                        sx={{ width: 300 }}
                        placeholder="Name, email, etc..."
                        InputProps={{
                            endAdornment: (
                                <InputAdornment>
                                    <Search size={20} color="black" />
                                </InputAdornment>
                            )
                        }}
                    />
                </div>
            </div>

            <div className="max-w-[1340px] lg:mx-auto mx-5 mt-10 overflow-auto">
                <table className="w-full border-separate border-spacing-y-3">
                    <thead className="bg-[#F8F9FD]">
                        <tr className="text-left text-gray-500 text-sm">
                            <th className="p-3">
                                <div className="flex items-center gap-2">
                                    <User size={18} /> Name
                                </div>
                            </th>

                            <th className="p-3">
                                <div className="flex items-center gap-2">
                                    <Lock size={18} /> City
                                </div>
                            </th>

                            <th className="p-3">
                                <div className="flex items-center gap-2">
                                    <Clock size={18} /> Status
                                </div>
                            </th>

                            <th className="p-3">
                                <div className="flex items-center gap-2">
                                    <Tag size={18} /> Phone
                                </div>
                            </th>

                            <th className="p-3">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id} className="bg-white shadow-sm hover:shadow-md transition">
                                <td className="p-4 rounded-l-xl">
                                    <div className="flex items-center gap-3">
                                        <img className="w-10 h-10 rounded-full object-cover" src={user.img} />
                                        <div>
                                            <h1 className="font-semibold">{user.name}</h1>
                                            <p className="text-xs text-gray-500">{user.email}</p>
                                        </div>
                                    </div>
                                </td>

                                <td className="p-4">{user.city}</td>

                                <td className="p-4">
                                    <span className={`px-3 py-1 rounded text-xs font-semibold ${user.status ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-600"}`}>
                                        {user.status ? "ACTIVE" : "INACTIVE"}
                                    </span>
                                </td>

                                <td className="p-4">{user.phone}</td>

                                <td className="p-4 relative">

                                    <button onClick={() => setOpenMenuId(openMenuId === user.id ? null : user.id)}>
                                        <MoreHorizontal />
                                    </button>

                                    {openMenuId === user.id && (
                                        <div
                                            onClick={() => setOpenMenuId(null)}
                                            className="fixed inset-0 z-10"
                                        />
                                    )}

                                    {openMenuId === user.id && (
                                        <div className="absolute right-0 mt-2 w-36 bg-white shadow-lg rounded-lg z-20">

                                            <button
                                                onClick={() => openEdit(user)}
                                                className="flex items-center gap-2 w-full px-3 py-2 hover:bg-gray-100"
                                            >
                                                <SquarePen size={16} />
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => handleDelete(user.id)}
                                                className="flex items-center gap-2 w-full px-3 py-2 hover:bg-red-100 text-red-500"
                                            >
                                                <Trash2 size={16} />
                                                Delete
                                            </button>

                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {openForm && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-xl w-[400px] flex flex-col gap-3">
                        <div className="flex justify-between items-center mb-5">
                            <h1>{editId ? "Edit user" : "Add new"}</h1>
                            <X onClick={() => setOpenForm(false)}/>
                        </div>
                        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="border p-2" />
                        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="border p-2" />
                        <input name="city" value={form.city} onChange={handleChange} placeholder="City" className="border p-2" />
                        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="border p-2" />
                        <input name="img" value={form.img} onChange={handleChange} placeholder="Image URL" className="border p-2" />

                        <div className="flex justify-start gap-2">
                            <button onClick={() => setOpenForm(false)} className="px-4 py-2 bg-gray-200 rounded">
                                Cancel
                            </button>

                            <button onClick={handleSave} className="px-4 py-2 bg-blue-500 text-white rounded">
                                {editId ? "Update" : "Create"}
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </>
    )
}