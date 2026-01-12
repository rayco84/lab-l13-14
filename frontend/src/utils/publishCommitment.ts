import { PushDrop, Utils, Transaction, TopicBroadcaster, WalletClient, StorageUploader, StorageUtils, WERR_REVIEW_ACTIONS } from '@bsv/sdk'

export async function publishCommitment ({
    url,
    hostingMinutes,
    address,
    serviceURL = 'https://nanostore.babbage.systems',
    testWerrLabel = false
}: {
    url: string
    hostingMinutes: number
    address: string
    serviceURL?: string
    testWerrLabel: boolean
}): Promise<string> {
    try {
        console.log('Starting publishCommittment')
        console.log('URL:', url)
        console.log('Service URL:', serviceURL)

        // TODO 1: Fetch file from URL
        const response = await fetch(url)
        if (!response.ok) {
            throw new Error(`FILE_FETCH_FAILED: HTTP ${response.status} - ${response.statusText}`)
        }
        const contentType = response.headers.get('Content-Type') || 'application/octet-stream'
        const fileData = await response.arrayBuffer()
        const fileSize = fileData.byteLength

        console.log('File/URL:', url)


        // TODO 2: Initialize WalletClient and StorageUploader
        const walletClient = new WalletClient()
        const storageUploader = new StorageUploader({
            storageURL: serviceURL,
            wallet: walletClient
        })


        // TODO 3: Convert file to uploadable format
        const uint8Array = new Uint8Array(fileData)
        const dataArray = Array.from(uint8Array)
        const uploadableFile = {
            data: dataArray,
            type: contentType
        }


        // TODO 4: Upload file and get UHRP URL
        const uploadResult = await storageUploader.publishFile({
            file: uploadableFile,
            retentionPeriod: hostingMinutes
        })
        const UHRPURL = uploadResult.uhrpURL

        console.log('Generated UHRP URL:', UHRPURL)


        // TODO 5: Generate UHRP hash
        const UHRHash = StorageUtils.getHashFromURL(UHRPURL)

        console.log('Generated UHR Hash:', UHRHash)


        // TODO 6: Calculate expiry time
        const currentTimeSeconds = Math.floor(Date.now() / 1000)
        const expiryTime = currentTimeSeconds + (hostingMinutes * 60)


        // TODO 7: Create and broadcast UHRP token
            // consts- move to .env next lab
        const UHRP_PROTOCOL_ADDRESS = '1UHRPYnMHPuQ5Tgb3AF8JXqwKkmZVy5hG'

            // Encode fields
        const field0 = Utils.toArray(UHRP_PROTOCOL_ADDRESS, 'utf8')
        const field1 = UHRHash
        const field2 = Utils.toArray(UHRPURL, 'utf8')
        const field3 = Utils.toArray(expiryTime.toString(), 'utf8')
        const field4 = Utils.toArray(fileSize.toString(), 'utf8')

            
            // Create Pushdrop token
        const pushdrop = new PushDrop(walletClient)
        const lockingScript = await pushdrop.lock(
            [field0, field1, field2, field3, field4],
            [1, 'UHRP Commitment'],
            '1',
            'self',
            true
        )

        if (!lockingScript) {
            throw new Error('PUSHDROP_LOCK_FAILED: Failed to generate UHRP locking script')
        }

        // Create & broadcast tx via wallet
        const commitmentWallet = new WalletClient()             // fresh wallet for bcast
        const action = await commitmentWallet.createAction({
            description: 'Publish UHRP Commitment',
            outputs: [{
                lockingScript: lockingScript.toHex(),
                satoshis: 1,
                outputDescription: 'URHP commitment token',
            }]
        })

        if (!action.txid) {
        throw new Error('BROADCAST_FAILED: Transaction ID not returned')
        }

        const tx = Transaction.fromAtomicBEEF(action.tx!)
        const broadcaster = new TopicBroadcaster(['tm_uhrp'])
        await tx.broadcast(broadcaster)

        console.log('Commitment published:', UHRPURL)
        console.log('[commitmentToken] Token created with TXID:', tx.id('hex'))
        // end todo 7

        console.log('Transaction created and broadcasted:', tx.id('hex'))
        return `${UHRPURL}`
        }   catch (error) {
        console.error('Error creating commitment:', error)
        throw error
    }
}