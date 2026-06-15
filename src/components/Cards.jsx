import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';

export default function MediaCard({ el, data, setData, onEdit }) {

    const deleteUser = (id) => {
        setData(data.filter((item) => item.id !== id));
    };

    return (
        <Card 
            sx={{ 
                maxWidth: 320, 
                width: '100%',
                margin:"auto",
                bgcolor: "#1e1e1e",
                color: "white",
                borderRadius: 4, 
                boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
                border: "1px solid #2d2d2d", 
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
                "&:hover": {
                    transform: "translateY(-4px)", 
                    boxShadow: "0 12px 30px rgba(0,0,0,0.5)",
                    borderColor: "#3d3d3d"
                }
            }}
        >
            <Box sx={{ display: 'flex', justifyContent: 'center', pt: 4, pb: 2 }}>
                <Avatar 
                    src={el.ava} 
                    alt={el.name}
                    sx={{ 
                        width: 110, 
                        height: 110, 
                        border: "3px solid #0288d1",
                        boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
                    }}
                />
            </Box>

            <CardContent sx={{ flexGrow: 1, textAlignment: 'center', px: 3, pb: 1 }}>
                <Typography 
                    gutterBottom 
                    variant="h6" 
                    component="div" 
                    sx={{ color: "white", fontWeight: 700, mb: 0.5, textAlign: 'center' }}
                >
                    {el.name}
                </Typography>
                
                <Typography 
                    variant="subtitle2" 
                    sx={{ color: '#0288d1', fontWeight: 500, mb: 2, textAlign: 'center', letterSpacing: '0.5px' }}
                >
                    {el.work}
                </Typography>
                
                <Typography 
                    variant="body2" 
                    sx={{ color: '#b0b0b0', lineHeight: 1.6, textAlign: 'center', minHeight: '60px' }}
                >
                    {el.info}
                </Typography>
            </CardContent>

            <Divider sx={{ borderColor: '#2d2d2d', mx: 2 }} />

            <CardActions sx={{ justifyContent: 'space-between', p: 2, gap: 1 }}>
                <Button 
                    size="small" 
                    variant='text' 
                    color='info' 
                    onClick={() => onEdit?.(el)}
                    sx={{ fontWeight: 600, flex: 1, borderRadius: 2 }}
                >
                    Edit
                </Button>
                <Button 
                    size="small" 
                    variant='text' 
                    color='error' 
                    onClick={() => deleteUser(el.id)}
                    sx={{ fontWeight: 600, flex: 1, borderRadius: 2 }}
                >
                    Delete
                </Button>
            </CardActions>
        </Card>
    );
}