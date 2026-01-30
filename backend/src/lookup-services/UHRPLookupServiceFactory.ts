import { AdmissionMode, LookupService, OutputAdmittedByTopic, OutputSpent, SpendNotificationMode } from '@bsv/overlay'
import { PushDrop, Utils, StorageUtils } from '@bsv/sdk'
import { UHRPRecord, UTXOReference } from '../types.js'
import { Db, Collection } from 'mongodb'
import uhrpLookupDocs from './UHRPLookupDocs.md.js'

class UHRPLookupService implements LookupService {
  readonly admissionMode: AdmissionMode = 'locking-script'
  readonly spendNotificationMode: SpendNotificationMode = 'none'
  records: Collection<UHRPRecord>

  constructor(db: Db) {
    this.records = db.collection<UHRPRecord>('uhrp')
  }

    async getDocumentation(): Promise<string> {
        return uhrpLookupDocs
    }

    async getMetaData(): Promise<{ name: string; shortDescription: string, iconURL?: string, version?: string, informationURL?: string}> {
        return {
            name: 'UHRP Lookup Service',
            shortDescription: 'Lookup Service for User file hosting commitment tokens'
        }
    }

    async outputAdmittedByTopic(payload: OutputAdmittedByTopic) {
        if (payload.mode !== 'locking-script') throw new Error('Invalid payload')
        const { topic, txid, outputIndex, lockingScript } = payload
        if (topic !== 'tm_uhrp') return 

    // TODO 1: Decode UHRP token fields
    const decoded = PushDrop.decode(lockingScript)
    const fields = decoded.fields
    const uhrpURL = Utils.toUTF8(fields[2])
    const retentionPeriod = Number(Utils.toUTF8(fields[4]))
    const fileSize = Number(Utils.toUTF8(fields[4]))
    const hostIdentityKey = decoded.lockingPublicKey.toString()

    // TODO 2: Store UHRP fields in MongoDB
    const record: UHRPRecord = {
        txid: txid,
        outputIndex: outputIndex,
        uhrpURL: uhrpURL,
        retentionPeriod: retentionPeriod,
        fileSize: fileSize,
        hostIdentityKey: hostIdentityKey
        }

    }

    async outputSpent(payload: OutputSpent) {
        if (payload.mode !== 'none') throw new Error('Invalid payload')
        const { topic, txid, outputIndex } = payload
        if (topic !== 'tm_uhrp') return

        // TODO 3: Remove spent commitment
        const filter = {
            txid: txid,
            outputIndex: outputIndex
        }

        await this.records.deleteOne(filter)
    }

    async outputEvicted(txid: string, outputIndex: number) {

        // TODO 4: Remove evicted commitment
        const filter = {
            txid: txid,
            outputIndex: outputIndex
        }

        await this.records.deleteOne(filter)
    }

    async lookup({ query }: any): Promise<UTXOReference[]> {

    // TODO 5: Validate query
        if (typeof query !== 'object' || query === null || Array.isArray(query)) {
            throw new Error('Query must be a valid object')
        }

        const allowedFields = ['uhrpURL', 'retentionPeriod', 'hostIdentityKey']
        const queryKeys = Object.keys(query)

        for (const key of queryKeys) {
            if (!allowedFields.includes(key)) {
                throw new Error(`Invalid query field: ${key}`)
            }
        }

    // TODO 6: Handle query
        const results = await this.records.find(query).toArray()

        return results.map(record => ({
            txid: record.txid,
            outputIndex: record.outputIndex
        }))
    }

}

export default (db: Db) => new UHRPLookupService(db)