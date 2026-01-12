import React, { useState } from 'react'
import {
    Container,
    Typography,
    Grid,
    Box,
    CircularProgress
} from '@mui/material'
import { ToastContainer } from 'react-toastify'
import useAsyncEffect from 'use-async-effect'
import checkForMetaNetClient from './utils/checkForMetaNetClient'
import NoMncModal from './components/NoMncModal/NoMncModal' // fix this line
import CommitmentForm from './components/CommitmentForm'
import Footer from './components/Footer'

import './App.scss'

const App: React.FC = () => {
   const [isMncMissing, setIsMncMissing] = useState<boolean>(false)
   const [isCheckingMnc, setIsCheckingMnc] = useState<boolean>(true)

   // Run a 1s interval for checking if MNC is running
   useAsyncEffect(async () => {
    const intervalId = setInterval(async () => {
        const hasMNC = await checkForMetaNetClient()
        if (hasMNC === 0) {
            setIsMncMissing(true) //open modal if no mnc
            setIsCheckingMnc(false)
        }   else {
            clearInterval(intervalId)
            setIsMncMissing(false)
            setIsCheckingMnc(false)
        }
    }, 1000)

    return () => {
        clearInterval(intervalId)
    }
   }, [])

   return (
    // TODO: Add a loading indicator while checking for the Metanet client:
    // - If isCheckingMnc is true, render a <Box> with display="flex", flexDirection="column", alignItems="center", and justifyContent="center"
    // - Inside the Box, include a <CircularProgress> with size={40} and sx={{ mb: 2 }}
    // - Include a <Typography> with variant="body1" and the text "Checking for Metanet client..."
    // - Otherwise, render the full UI below
    <>
        <ToastContainer />
        {isCheckingMnc ? (
            <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                justifyContent="center"
                sx={{ minHeight: '100vh '}}
                >
                    <CircularProgress size={40} sx={{ mb: 2 }} />
                    <Typography variant="body1">
                        Checking for Metanet Client...
                    </Typography>
                </Box>
        ) : (

        <Container maxWidth="md" sx={{ paddingTop: '2em', paddingBottom: '2em' }}>
          <NoMncModal open={isMncMissing} onClose={() => setIsMncMissing(false)} />
          <Grid container spacing={2}>
            <Grid item xs={12} sx={{ mb: 2 }}>
              <Typography
                variant="h4"
                align="center"
                sx={{ fontWeight: 'bold', mb: 1 }}
              >
                iCommit App - UHRP File Storage
              </Typography>
              <Typography
                color="textSecondary"
                paragraph
                align="center"
                sx={{ mb: 3 }}
              >
                Create file storage commitments on BSV blockchain
              </Typography>
              <CommitmentForm />
            </Grid>
            <Grid item xs={12}>
              <Footer />
            </Grid>
          </Grid>
        </Container>
        )}
    </>    
   )
}

export default App