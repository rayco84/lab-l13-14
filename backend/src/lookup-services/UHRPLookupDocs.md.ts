// TODO 1: Implement documentation string for ls_uhrp
export default `# UHRP Lookup Service (ls_uhrp)

## Overview
The UHRP Lookup Service stores and queries Universal Hash Reference Protocol (UHRP) file hosting commitments. It processes admissibility events to store commitments, spend events to remove them, and provides query capabilities for retrieving commitment metadata.

## Query Parameters
- **uhrpURL** (string, optional): Filter by UHRP URL (e.g., "https://nanostore.babbage.systems")
- **retentionPeriod** (number, optional): Filter by expiry time (Unix timestamp in seconds)
- **hostIdentityKey** (string, optional): Filter by host identity key

## Return Type
Returns an array of UHRPRecord objects:
\`\`\`typescript
{
  txid: string              // Transaction ID
  outputIndex: number       // Output index
  uhrpURL: string          // Hosted file URL
  retentionPeriod: number  // Expiry time (Unix timestamp)
  fileSize: number         // File size in bytes
  hostIdentityKey: string  // Host's identity key
}
\`\`\`

## Example Queries
- Find all commitments: \`{}\`
- Find by URL: \`{ uhrpURL: "https://nanostore.babbage.systems" }\`
- Find by host: \`{ hostIdentityKey: "02ab3c..." }\`
- Find unexpired: \`{ retentionPeriod: { $gt: Date.now() / 1000 } }\`

## Security
All UHRP tokens are validated by the Topic Manager (tm_uhrp) before storage. Signatures and field formats are verified using @bsv/sdk.
`