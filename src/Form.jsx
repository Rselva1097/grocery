import React from 'react';
import { toast } from 'react-toastify';

const Form = ({addItem}) => {
    const [item, setItem] = React.useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if(!item){
            toast.error("Please enter value");
            return;
        }  
        addItem(item);
        setItem(""); 
    }

  return (
    
    <form onSubmit={handleSubmit}>
        <h4>Grocery Bud</h4>
        <div className='form-control'>
            <input 
            type='text' 
            className='form-input' 
            value={item} 
            onChange={(e)=>setItem(e.target.value)}
            ></input>
            <button type='submit' className='submit-btn' >Submit</button>
        </div>
    </form>
    );
};

export default Form;