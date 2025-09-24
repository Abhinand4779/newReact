import React, { useEffect, useState } from 'react'; 
import axios, { } from 'axios'; import Button from 'react-bootstrap/Button'; 
import Card from 'react-bootstrap/Card';
 import './ApiFetching.css' 
 const ApiFetching = () => { const [first, setfirst] = useState([]) 
    const fetchApi = async () => { const response = await axios.get("https://dummyjson.com/recipes ") 
        console.log("NNNN : ", response.data.recipes); 
        setfirst(response.data.recipes) } 
        useEffect(() => { fetchApi() }, [])
         return ( 
            <div className='root'>
             {first.map((values) =>
                 <div className='hap'> 
                 <h1>{values.id}</h1> 
                 <h1>{values.name}</h1> 
                 <div className='kaat'>
                    <img src={values.image} alt="" />
                    </div>
                        </div>
                         )
                         } 
                         </div> ) }
                         

export default ApiFetching