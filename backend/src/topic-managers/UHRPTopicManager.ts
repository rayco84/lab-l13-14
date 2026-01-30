import { AdmittanceInstructions, TopicManager } from '@bsv/overlay'
import { Transaction, PushDrop, Utils } from '@bsv/sdk'
import uhrpTopicDocs from './UHRPTopicDocs.md.js'

export default class UHRPTopicManager implements TopicManager {
    identifyNeededInputs?: ((beef: number[]) => Promise<Array<{ txid: string; outputIndex: number }>>) | undefined
    async getDocumentation(): Promise<string> {
        return uhrpTopicDocs
    }
    
    async getMetaData(): Promise<{ name: string; shortDescription: string; iconURL?: string; version?: string; informationURL?: string }> {
        return {
            name: 'Universal Hash Resolution Protocol',
            shortDescription: 'Manages UHRP content availability advertisements'
        }
    }
    
    async identifyAdmissibleOutputs(beef: number[], previousCoins: number[]): Promise<AdmittanceInstructions> {
    try {
        console.log('previous UTXOs', previousCoins.length)
        const outputs: number[] = []
        const parsedTransaction = Transaction.fromBEEF(beef)

        for (let i = 0; i < parsedTransaction.outputs.length; i++) {
            const output = parsedTransaction.outputs[i]
            try {
                // TODO 1: Decode UHRP token
                const decodedToken = PushDrop.decode(output.lockingScript)
                const fields = decodedToken.fields

                // TODO 2: Validate token fields
                // Field 0: Protocol address must match exactly
                const protocolAddress = Utils.toUTF8(fields[0])
                if (protocolAddress !== '1UHRPYnMHPuQ5Tgb3AF8JXqwKkmZVy5hG') {
                    throw new Error('Invalid protocol address')
                }

                // Field 1: SHA256 hash must be exactly 32 bytes
                if (fields[1].length !== 32) {
                    throw new Error('Invalid hash length')
                }

                // Field 2: HTTPS URL validation
                const uhrpURL = Utils.toUTF8(fields[2])
                if (!uhrpURL.startsWith('https://')) {
                    throw new Error('URL must use HTTPS')
                }

                // Field 3: Expiry time must be a valid number
                const expiryTime = Number(Utils.toUTF8(fields[3]))
                if (isNaN(expiryTime) || expiryTime <= 0) {
                    throw new Error('Invalid expiry time')
                }

                // Field 4: File size must be a positive number
                const fileSize = Number(Utils.toUTF8(fields[4]))
                if (isNaN(fileSize) || fileSize <= 0) {
                    throw new Error('Invalid file size')
                }

                outputs.push(i)
            } catch (error) {
                console.error('Error with output', i, error)
            }
        }

        if (outputs.length === 0) {
            throw new Error('This transaction does not publish a valid UHRP token!')
        }

        return {
            coinsToRetain: previousCoins,
            outputsToAdmit: outputs
        }
    } catch (error) {
        return {
            coinsToRetain: [],
            outputsToAdmit: []
        }
    }
  }
}