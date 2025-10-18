import 'dotenv/config'

const pub = process.env.CLERK_PUBLISHABLE_KEY || process.env.VITE_CLERK_PUBLISHABLE_KEY
const secret = process.env.CLERK_SECRET_KEY

console.log('Detected Clerk publishable key (truthy):', !!pub)
console.log('Detected Clerk secret key (truthy):', !!secret)

if (!pub) {
  console.error('Publishable key missing. For the server you should set CLERK_PUBLISHABLE_KEY (not VITE_... unless you mapped it).')
}
if (!secret) {
  console.error('Secret key missing. Set CLERK_SECRET_KEY in server/.env')
}

if (pub && secret) {
  // basic validation of prefixes
  console.log('Publishable key sample prefix:', pub.slice(0, 4))
  console.log('Secret key sample prefix:', secret.slice(0, 4))
  console.log('Clerk keys look present. For full verification, call Clerk admin API with the secret (not done here).')
}
