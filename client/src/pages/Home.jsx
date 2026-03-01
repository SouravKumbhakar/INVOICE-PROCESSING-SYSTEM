import React from 'react'
import Header from '../components/Header';
import { Button } from '@mui/material';
import AddInvoice from '../components/AddInvoice';

const Home = () => {
  return (
    <>
        <Header/>
        <div className="m-20">
            <p className="text-4xl mb-5">Pending Invoices</p>
            <Button variant='contained' >Add Invoice</Button>
            <AddInvoice/>
        </div>
        
    </>
  )
}

export default Home;