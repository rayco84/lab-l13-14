// TODO 1: Export UHRPLookupServiceFactory for ls_uhrp
export { default as UHRPLookupServiceFactory } from './src/lookup-services/UHRPLookupServiceFactory'

// TODO 2: Export UHRPTopicManager for tm_uhrp
export { default as UHRPTopicManager } from './src/topic-managers/UHRPTopicManager'

// TODO 3: Export types for UHRPRecord and UTXOReference
export type { UHRPRecord, UTXOReference } from './src/types'

// TODO 4: Export service metadata constant
export const SERVICE_METADATA = {
    serviceFactory: 'UHRPLookupServiceFactory',
    serviceDescription: 'UHRP commitment storage and query service'
}