import { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import { viewAllUsers } from '#abilities/main';
export default class AdminController {
  async index({ auth, response,bouncer }: HttpContext) {
    const user = auth.use('web').authenticate();

    if (!user) {
      return response.status(401).json({ message: 'Not logged in' })
    }

    const allowAdmin = await bouncer.allows(viewAllUsers);

    if(!allowAdmin){
      response.json({
        success:false,
        message:"Access Denial"
      })
    }

    const users = await User.query().select('id', 'fullName', 'email', 'isAdmin', 'createdAt')

    return response.json({
      success: true,
      message: 'All users fetched successfully',
      data: users,
    })
  }
}