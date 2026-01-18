/**
 * Password Hashing Script
 *
 * This script can be used to generate bcrypt password hashes for users.
 * Run with: npx ts-node scripts/hash-passwords.ts
 *
 * IMPORTANT: Replace the passwords in users.json with the generated hashes
 * and never store plain text passwords.
 */

import bcrypt from 'bcryptjs'

async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(12)
  return bcrypt.hash(password, salt)
}

async function main() {
  console.log('Password Hashing Utility')
  console.log('========================\n')

  // Example passwords to hash - replace with actual passwords you want to hash
  const passwords = [
    { label: 'Admin Password', password: 'admin123' },
    { label: 'Customer Password', password: 'customer123' },
  ]

  for (const { label, password } of passwords) {
    const hash = await hashPassword(password)
    console.log(`${label}:`)
    console.log(`  Original: ${password}`)
    console.log(`  Hash: ${hash}`)
    console.log()
  }

  console.log('Copy the hash values to your users.json file.')
  console.log('\nIMPORTANT: Never store plain text passwords!')
}

main().catch(console.error)
