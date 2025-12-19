import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

export default class AdminMiddleware {
  async handle({ auth, response }: HttpContext, next: NextFn) {
    await auth.authenticate()

    const user = auth.user!

    if (!user.isAdmin){
      return response.status(403).json({
        success: false,
        message: 'Access denied. you are not user',
      })
    }

    await next()
  }
}