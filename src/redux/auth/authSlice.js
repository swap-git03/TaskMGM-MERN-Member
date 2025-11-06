import {createSlice, createAsyncThunk} from "@reduxjs/toolkit"
import { getCurrentUser, login, register } from "./authAPI"

const registerUser = createAsyncThunk('user/register', async (formData, thunkAPI)=>{
    try {
       const response = await register(formData)
       return response.data
    } catch (error) {
        return thunkAPI.rejectedWithValue(error.response?.data.message)
    }
})


const loginUser = createAsyncThunk('user/login', async (formData, thunkAPI)=>{
    try {
        const response = await login(formData)
       return response.data
    } catch (error) {
        return thunkAPI.rejectedWithValue(error.response?.data.message)
    }
})

const getUserInfo = createAsyncThunk('user/userInfo', async (formData, thunkAPI)=>{
    try {
        const response = await getCurrentUser()
       return response.data
    } catch (error) {
        return thunkAPI.rejectedWithValue(error.response?.data.message)
    }
})
const tokenFromStorage = localStorage.getItem('token') || null


const initialState ={
    token:tokenFromStorage,
    user:tokenFromStorage,
    status:'idle',
    error:null
}


const authSlice = createSlice({
    name:'auth',
    initialState,
    reducers: {
        logout(state){
            state.token=null,
            state.user=null,
            localStorage.removeItem('token')
        },
        setUser(state, action){
            state.user=state.payload
        }
    },
    extraReduers(builder){
        builder
        .addCase(registerUser.fulfilled, (state, action)=>{state.status= 'fulfilled'})
        .addCase(registerUser.rejected, (state, action)=>{state.status= 'rejected', status.error = action.error})
    
        .addCase(loginUser.fulfilled, (state, action)=>{
            state.status= 'fulfilled'
            const  token = action.payload.token
            state.token = token
            localStorage.setItem('token', token)
        })
        .addCase(loginUser.rejected, (state, action)=>{state.status= 'rejected', status.error = action.error})


        .addCase(getUserInfo.fulfilled, (state, action) =>{
            state.status = 'fulfilled'
            
        })
        .addCase(getUserInfo.rejected,(state, action)=>{state.status= 'rejected', status.error = action.error})
    }
})


export const (logout, setUsers) = authSlice.action;
export default authSlice.reducers