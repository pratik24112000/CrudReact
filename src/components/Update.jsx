import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import { updateApi } from '../features/apliSlice'
import { useDispatch, useSelector } from 'react-redux'

const Update = () => {

    const { id } = useParams()
    console.log(id);

    const dispatch = useDispatch()
    const navigate = useNavigate()
    const mode = useSelector((state) => state.mode)


    const { register, handleSubmit, formState: { errors }, reset } = useForm()

    const onSubmit = (data) => {
        dispatch(updateApi({ data, id }))

        navigate("/data")

    }



    const getData = async () => {
        const response = await axios.get(`https://685e7c5d7b57aebd2af99d35.mockapi.io/user/user/${id}`)
        reset(response.data)

    }

    useEffect(() => {
        getData()
    }, [id])


    return (
        <>
            <div className={`d-flex align-items-center justify-content-center mt-5 bg-${mode ? "dark" : "white"} text-${mode ? "light" : "dark"} `} >
                <form action="" className='w-50 p-4 shadow' >
                    <label htmlFor="" className='form-label'>Enter Name</label>
                    <input type="text" {...register("name", { required: "Name is required" })} className='form-control' />
                    <p className='text-danger'>{errors.name?.message}</p>
                    <label htmlFor="" className='form-label'>Enter Age</label>
                    <input type="number" {...register("age", { required: "Age is required", min: { value: 18, message: "Age should be 18 or above" }, max: { value: 50, message: "Age should be less than 50" } })} className='form-control' />
                    <p className='text-danger'>{errors.age?.message}</p>
                    <label htmlFor="" className='form-label'>Enter Email</label>
                    <input type="email" {...register("email", { required: "Email is required", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter valid Email" } })} className='form-control' />
                    <p className='text-danger'>{errors.email?.message}</p>
                    <br />
                    <div className='text-center ' >
                        <button className='btn btn-success' onClick={handleSubmit(onSubmit)}>Update</button>
                    </div>
                </form >
            </div>
        </>
    )
}

export default Update