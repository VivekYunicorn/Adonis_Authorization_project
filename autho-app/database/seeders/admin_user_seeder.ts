import { BaseSeeder } from '@adonisjs/lucid/seeders'
import User from '#models/user'

export default class extends BaseSeeder {
  async run() {
    await User.create({
      fullName: 'Admin',
      email: 'admin@example.com',
      password: 'admin123',  
      isAdmin: true,         
    })

    console.log('Admin user created: admin@example.com / admin123')
  }
}