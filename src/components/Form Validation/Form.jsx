import React, { useState } from 'react'
import emailjs from '@emailjs/browser'


const FormValidation = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""

    })

    const [errors, setErrors] = useState({})

    const validate = () => {
        const errors = {}
        if (!formData.name.trim()) {
            errors.name = "Name is required"
        }

        if (!formData.email) {
            errors.email = "Email is required"
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            errors.email = "Email is invalid"

        }
        if (!formData.password) {
            errors.password = "Password is required"
        } else if (formData.password.length < 6) {
            errors.password = "Password must contain atleast 6 Characters"
        }
        return errors
    }
    const handleChange = (e) => {
        setFormData({
            ...formData, [e.target.name]: e.target.value
        })

        setErrors({
            ...errors,
            [e.target.name]: ""
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const validationErrors = validate()
        if (Object.keys(validationErrors).length === 0) {


            emailjs.send(
                "service_6l2tnex",
                "template_e8ymhti",

                {
                    name: formData.name,
                    email: formData.email,
                    password: formData.password
                },
                "1jHhPQL4glTc6acYT"
            )

                .then(
                    () => {
                        alert("form submitted & email sent successfully")
                        setFormData({

                            name: "",
                            email: "",
                            password: "",
                        }

                        )
                    },
                    (errors) => {
                        alert("failed to send email:" + errors.text)

                    }
                )
        } else {
            setErrors(validationErrors)
        }
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <h2>Form Validation</h2>
                <label>Name:</label>
                <input type="text" name='name' value={formData.name} onChange={handleChange} />
                {errors.name && <p>{errors.name}</p>}

                <label>Email:</label>
                <input type="email" name='email' value={formData.email} onChange={handleChange} />
                {errors.email && <p>{errors.email}</p>}

                <label>Password</label>
                <input type="password" name='password' value={formData.password} onChange={handleChange} />
                {errors.password && <p>{errors.password}</p>}

                <button type='submit'>Submit</button>
            </form>
        </div>
    )
}

export default FormValidation