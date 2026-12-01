import 'dotenv/config'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import User from './models/User.js'
if(!process.env.ADMIN_NAME||!process.env.ADMIN_EMAIL||!process.env.ADMIN_PASSWORD)throw new Error('Set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD in .env first.')
if(process.env.ADMIN_PASSWORD.length<12)throw new Error('ADMIN_PASSWORD must be at least 12 characters.')
await mongoose.connect(process.env.MONGODB_URI)
const email=process.env.ADMIN_EMAIL.toLowerCase().trim(),password=await bcrypt.hash(process.env.ADMIN_PASSWORD,12)
await User.findOneAndUpdate({email},{name:process.env.ADMIN_NAME,email,password,role:'admin'},{upsert:true,new:true,setDefaultsOnInsert:true})
console.log(`Admin account ready: ${email}`)
await mongoose.disconnect()
