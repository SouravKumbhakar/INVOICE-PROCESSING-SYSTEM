import React, {useState} from "react";
import { TextField, Button } from "@mui/material";
import { saveInvoice } from "../Services/api";

const defaultObj = {
  vendor:'',
  product:'',
  amount:0,
  date:'',
  action: 'pending'
}
const AddInvoice = () => {
  const [invoice, setInvoice] = useState(defaultObj);
  const onValueChange= (e) =>{
    setInvoice({...invoice , [e.target.name]:e.target.value}); //spread for not overriting previous values

  }

  const addNewInvoice = async () =>{
    await saveInvoice({...invoice , amount: Number(invoice['amount'])}); // all string but amount is number 
  }
  return (
    <>
      <p className="mt-2 text-2xl">Add Invoice</p>
      <div className="flex flex-col sm:flex-row gap-4 w-full">
        <TextField variant="standard" name="vendor" placeholder="Enter vendor name" onChange={(e)=>onValueChange(e)} className="flex-1" autoComplete="off"/>

        <TextField variant="standard" name="product" placeholder="Enter product name" onChange={(e)=>onValueChange(e)} className="flex-1" autoComplete="off"/>

        <TextField variant="standard" name="amount" placeholder="Enter ammount(in Rs)" onChange={(e)=>onValueChange(e)} type="number" className="flex-1" autoComplete="off"/>

        <TextField variant="standard" name="date" placeholder="Date" onChange={(e)=>onValueChange(e)} type="date" className="flex-1" autoComplete="off"/>
        
        <Button variant="contained" onClick={()=>addNewInvoice()} className="sm:whitespace-nowrap">Add Invoice</Button>
      </div>
    </>
  );
};

export default AddInvoice;
