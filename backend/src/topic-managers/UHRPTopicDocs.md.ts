// TODO 1: Implement documentation string for tm_uhrp
export default `# UHRP Topic Manager (tm_uhrp)

## Overview
The UHRP Topic Manager validates Universal Hash Reference Protocol (UHRP) tokens submitted to the overlay network. It ensures tokens meet structural requirements and contain valid file hosting commitment data before allowing them into the overlay.

## Token Structure
UHRP tokens are PushDrop outputs with the following fields:

- **Field 0**: Protocol address (\`1UHRPYnMHPuQ5Tgb3AF8JXqwKkmZVy5hG\`)
- **Field 1**: SHA256 hash (32 bytes)
- **Field 2**: Hosted file URL (HTTPS, e.g., \`https://nanostore.babbage.systems\`)
- **Field 3**: Expiry time (Unix timestamp in seconds)
- **Field 4**: File size (bytes)

## Validation Rules
1. Output must be a valid PushDrop token
2. Field 0 must match the UHRP protocol address exactly
3. Field 1 must be exactly 32 bytes (SHA256 hash)
4. Field 2 must be a valid HTTPS URL
5. Field 3 must be a valid Unix timestamp (numeric)
6. Field 4 must be a positive number (file size in bytes)
7. Token signature must be valid

## Action
- **publishcommitment**: Creates a new file hosting commitment

## Security
All tokens are validated using @bsv/sdk to verify signatures and field formats. Invalid tokens are rejected before reaching the Lookup Service.
`