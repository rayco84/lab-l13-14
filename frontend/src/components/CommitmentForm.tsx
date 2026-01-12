import {
    Fab, DialogActions, Container, Typography, Box, Grid, Dialog,
    DialogContent, DialogContentText, LinearProgress, Button, TextField
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import React, { useState, FormEvent, ChangeEvent } from 'react'
import { publishCommitment } from '../utils/publishCommitment'
import { WalletClient } from '@bsv/sdk'
import { toast } from 'react-toastify'

const CommitmentForm = () => {
  const [file, setFile] = useState<File | null>(null)
  const [fileURL, setFileURL] = useState<string>('')
  const [hostingTime, setHostingTime] = useState<number>(0)
  const [formOpen, setFormOpen] = useState<boolean>(false)
  const [formLoading, setFormLoading] = useState<boolean>(false)
  const [useURL, setUseURL] = useState<boolean>(false)
  const hostingURL = 'https://nanostore.babbage.systems'
  const [committedURL, setCommittedURL] = useState<string | null>(null)

  // TODO 1: Handle file input changes
    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files

    if (selectedFiles && selectedFiles.length > 0) {
      const firstFile = selectedFiles[0]
      if (firstFile instanceof File) {
        setFile(firstFile)
      } else {
        console.error('Invalid file object received:', firstFile)
      }
    } else {
      setFile(null)
    }
  }


  // TODO 2: Handle form submission
    const handleFormSubmit = async (e: FormEvent) => {      // Lab 5 pattern
        e.preventDefault()
        setFormLoading(true)

        try {
            let urlToPublish: string
            
            // debug
            console.log('useURL:', useURL)
            console.log('fileURL:', fileURL)
            console.log('file:', file)

            if (useURL) {
                urlToPublish = fileURL          // URL mode: use the URL string provided by user
            } else {
                if (!file) {
                    throw new Error('No file selected')     // File mode:validate file exists, then create temporary blob URL
                }
                urlToPublish = URL.createObjectURL(file)    // Creates blob:// URL for local file
            }

            const result = await publishCommitment({
                url: urlToPublish,
                hostingMinutes: hostingTime,
                address: '1UHRPYnMHPuQ5Tgb3AF8JXqwKkmZVy5hG',
                serviceURL: hostingURL,
                testWerrLabel: false
            })

            setCommittedURL(result)
            setFormOpen(false)

            setFile(null)
            setFileURL('')
            setHostingTime(0)
        
        }   catch (error) {
            console.error('Commitment failed:', error)
            toast.error('Failed to create commitment')
        }   finally {
            setFormLoading(false)
        }
    }




  return (
    <Container maxWidth="sm">
      <Box mt={5} p={3} border={1} borderRadius={4} borderColor="grey.300">
        <Typography variant="h4" gutterBottom>
          Create File Storage Commitment
        </Typography>
        <Fab color="primary" onClick={() => setFormOpen(true)}>
          <AddIcon />
        </Fab>
        <Grid>
          <Dialog open={formOpen} onClose={() => setFormOpen(false)}>
            <form onSubmit={handleFormSubmit}>
              <DialogContent>
                <DialogContentText paragraph>
                  {useURL
                    ? 'Enter the URL of the file and specify the hosting time.'
                    : 'Upload a file and specify the hosting time to create a file storage commitment.'}
                </DialogContentText>
                <Button
                  variant="outlined"
                  onClick={() => setUseURL(!useURL)}
                  style={{ marginBottom: '16px' }}
                >
                  {useURL ? 'Switch to File Upload' : 'Switch to URL Input'}
                </Button>
                {useURL ? (
                  <TextField
                    label="File URL"
                    fullWidth
                    margin="normal"
                    onChange={(e) => setFileURL(e.target.value)}
                    value={fileURL}
                    required
                  />
                ) : (
                  <input
                    type="file"
                    onChange={handleFileChange}
                    required
                    style={{ display: 'block', marginBottom: '16px' }}
                  />
                )}
                <TextField
                  label="Hosting Time (minutes)"
                  type="number"
                  fullWidth
                  margin="normal"
                  onChange={(e) => setHostingTime(Number(e.target.value) || 0)}
                  value={hostingTime || ''}
                  required
                />
              </DialogContent>
              {formLoading ? (
                <LinearProgress />
              ) : (
                <DialogActions>
                  <Button onClick={() => setFormOpen(false)}>Cancel</Button>
                  <Button type="submit" color="primary">
                    Submit
                  </Button>
                </DialogActions>
              )}
            </form>
          </Dialog>
        </Grid>

          {committedURL && (
          <Box mt={3} p={2} bgcolor="success.light" borderRadius={2}>
            <Typography variant="h6" color="success.dark" gutterBottom>
              Commitment Published Successfully!
            </Typography>
            
            <Typography variant="body2" gutterBottom>
              <b>UHRP URL:</b>
            </Typography>
            <Typography 
              variant="body1" 
              sx={{ 
                p: 1.5, 
                bgcolor: 'background.paper', 
                borderRadius: 1, 
                wordBreak: 'break-all',
                fontFamily: 'monospace'
              }}
            >
              {committedURL}
            </Typography>
          </Box>
        )}

      </Box>
    </Container>
  )
}

export default CommitmentForm