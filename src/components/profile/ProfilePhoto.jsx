import { useState } from 'react';
import {
  Card,
  CardContent,
  Avatar,
  Button,
  Typography,
  Box,
  Divider,
  IconButton
} from '@mui/material';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const ProfilePhoto = ({ user, isEditing }) => {
  const [previewImage, setPreviewImage] = useState(null);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Card>
      <CardContent sx={{ textAlign: 'center', position: 'relative' }}>
        <Box sx={{ position: 'relative', display: 'inline-block' }}>
          <Avatar
            src={previewImage || user?.profilePic || 'https://i.pravatar.cc/150'}
            sx={{ 
              width: 150, 
              height: 150, 
              margin: '0 auto 20px',
              border: '3px solid',
              borderColor: 'primary.main'
            }}
          />
          {isEditing && (
            <IconButton
              component="label"
              sx={{
                position: 'absolute',
                bottom: 20,
                right: 'calc(50% - 85px)',
                backgroundColor: 'primary.main',
                color: 'white',
                '&:hover': {
                  backgroundColor: 'primary.dark'
                }
              }}
            >
              <PhotoCameraIcon />
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleImageUpload}
              />
            </IconButton>
          )}
        </Box>
        
        <Typography variant="h5" fontWeight="600" gutterBottom>
          {user?.name || 'John Doe'}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {user?.position || 'Software Developer'}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Employee ID: #{user?.id || 'EMP001'}
        </Typography>
        
        <Divider sx={{ my: 2 }} />
        
        {isEditing && (
          <Button
            component="label"
            variant="outlined"
            startIcon={<CloudUploadIcon />}
            fullWidth
            sx={{ mb: 2 }}
          >
            Upload New Photo
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={handleImageUpload}
            />
          </Button>
        )}
        
        {isEditing && previewImage && (
          <Button
            variant="text"
            color="error"
            size="small"
            onClick={() => setPreviewImage(null)}
            fullWidth
          >
            Remove Photo
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default ProfilePhoto;