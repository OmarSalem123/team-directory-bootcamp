import { useState } from "react"

function AddMemberForm({departments, onAdd}) {
    const [form, setForm] = useState({
        name: "",
        role: "",
        department: "",
        city: ""
    })

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    function handleSubmit(e) {
        e.preventDefault()
        onAdd({
            name: form.name,
            role: form.role,
            department: form.department,
            city: form.city
        })
        setForm({
            name: "",
            role: "",
            department: "",
            city: ""
        })
    }
    return(
        <section className="add-member">
            <h2>إضافة عضو جديد</h2>
            <form onSubmit={handleSubmit}>
                <div className="field">
                    <label htmlFor="new-name">الأسم</label>
                    <input 
                    id="new-name"
                    name="name"
                    type="text" 
                    value={form.name}
                    onChange={handleChange} 
                    className=""
                    />
                </div>
                <div className="field">
                    <label htmlFor="new-role">الوظيفة</label>
                    <input 
                    id="new-role"
                    name="role"
                    type="text" 
                    value={form.role}
                    onChange={handleChange} 
                    className=""
                    />
                </div>
                <div className="field">
                    <label htmlFor="new-department">الادارة</label>
                    <select value={form.department} name="department" onChange={handleChange}>
                        <option value="">اختر الادارة</option>
                        {departments.map((department) => (
                            <option key={department} value={department}>{department}</option>
                        ))}
                    </select>
                </div>
                <div className="field">
                    <label htmlFor="new-city">المدينة</label>
                    <input 
                    id="new-city"
                    type="text" 
                    name="city"
                    value={form.city}
                    onChange={handleChange} 
                    className=""
                    />

                </div>

                <button type="submit">اضافة عضو جديد</button>
            </form>
        </section>
    )
}

export default AddMemberForm