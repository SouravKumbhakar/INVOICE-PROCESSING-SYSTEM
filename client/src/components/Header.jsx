import React from 'react'
import {AppBar, Toolbar} from '@mui/material';

const Header = () => {
  return (
    <AppBar position='static'>
        <Toolbar>
            <div className="flex gap-2 items-center">
                <img src="/invoice.png" alt='logo' width={40} className="sm:w-[50px]" />
                <h1 className="text-green-500 text-lg sm:text-2xl font-bold">Invoice</h1>
                <h1 className="text-stone-800 text-lg sm:text-2xl font-semibold">Handler</h1>
            </div>
        </Toolbar>
    </AppBar>
  )
}

export default Header;