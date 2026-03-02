import React,{useState} from 'react';
import Header from '../components/Header';
import { Button } from '@mui/material';
import AddInvoice from '../components/AddInvoice';

const Home = () => {
  const [addInvoice, setAddInvoice] = useState(false); 
  const toggleInvoice = () =>{
      setAddInvoice(true);
  }
  return (
    <>
        <Header/>
        <div className="m-6 sm:m-12 md:m-20 flex flex-col items-start gap-3">
            <p className="text-2xl sm:text-3xl md:text-4xl mb-5">Pending Invoices</p>
            {!addInvoice && <Button variant='contained' onClick={()=>toggleInvoice()}>Add Invoice</Button>}
            {addInvoice && <AddInvoice/>}
        </div>
        
    </>
  )
}

export default Home;