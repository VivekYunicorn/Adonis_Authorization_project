import { Bouncer } from '@adonisjs/bouncer'
import User from '#models/user'

export const viewAllUsers = Bouncer.ability({ allowGuest: true }, (user: User | null) => {
  console.log('Ability called!')
  console.log('isAdmin raw:', user?.isAdmin, 'type:', typeof user?.isAdmin)

  if (!user) return false

  return (user.isAdmin != null)
})