import React from 'react'
import Login from '../Login/Login'

export default function ProtectedRouting(props) {


    if(localStorage.getItem('token')){

        return props.children

    }else{
        return <Login/>
    }
}
