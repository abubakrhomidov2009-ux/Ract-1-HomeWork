import * as React from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { useState, useRef } from 'react';

export default function AddDialog({ setData, data }) {
    const [open, setOpen] = useState(false);
    
    // State for form inputs
    const [name, setName] = useState("");
    const [work, setWork] = useState("");
    const [info, setInfo] = useState("");
    
    const fileInputRef = useRef(null);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        clearForm();
    };

    const clearForm = () => {
        setName("");
        setWork("");
        setInfo("");
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const addUser = () => {
        const file = fileInputRef.current?.files[0] || null;
        
        const newUser = {
            id: Date.now(),
            ava: file ? URL.createObjectURL(file) : '',
            name: name,
            work: work,
            info: info
        };

        setData([...data, newUser]);

        clearForm();
        handleClose();
    };

    return (
        <React.Fragment>
            <Button variant="outlined" onClick={handleClickOpen}>
                Add
            </Button>
            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>Add New User</DialogTitle>
                <DialogContent>
                    <div className='flex flex-wrap flex-col gap-5 pt-2'>
                        <TextField
                            type="file"
                            fullWidth
                            variant="outlined"
                            inputRef={fileInputRef}
                        />
                        <TextField
                            label="Name"
                            type="text"
                            fullWidth
                            variant="outlined"
                            value={name}
                            onChange={(el) => setName(el.target.value)}
                        />
                        <TextField
                            label="Work"
                            type="text"
                            fullWidth
                            variant="outlined"
                            value={work}
                            onChange={(el) => setWork(el.target.value)}
                        />
                        <TextField
                            label="Info"
                            type="text"
                            fullWidth
                            variant="outlined"
                            value={info}
                            onChange={(el) => setInfo(el.target.value)}
                        />
                    </div>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button variant="contained" onClick={addUser}>
                        Save
                    </Button>
                </DialogActions>
            </Dialog>
        </React.Fragment>
    );
}