import React from 'react'
import User from './User';

const Props_With_Conditional = () =>{
    let data=[
        {
        username:"Sundari",
        age:23,
        email:"sundari@gmail.com",
        bike:"https://krazyhorse.co.uk/cdn/shop/files/royal-enfield-himalayan-kamet-white-tube-rims-right-profile_2000x.jpg?v=1729682034"
    },
    {
        username:"Mala",
        age:24,
        email : "mala@gmail.com",
        bike: null
    },
    {
        username:"Leela",
        age:24,
        email:"leela@gmail.com",
        bike:"https://krazyhorse.co.uk/cdn/shop/files/royal-enfield-himalayan-kamet-white-tube-rims-right-profile_2000x.jpg?v=1729682034"
    }
    ]
    return(
        <div>
            {
                data.map((ele)=>{
                    return <User data={ele}/>
                })
            }
        </div>
    )
}
export default Props_With_Conditional