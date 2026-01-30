// TODO 1: Define UHRPRecord
export interface UHRPRecord {
    txid: string
    outputIndex: number
    uhrpURL: string
    retentionPeriod: number
    fileSize: number
    hostIdentityKey: string
}

// TODO 2: Define UTXOReference interface
export interface UTXOReference {
    txid: string
    outputIndex: number
}