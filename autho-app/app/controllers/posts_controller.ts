import { HttpContext } from '@adonisjs/core/http'
import Post from '../models/post.js'
import { v4 as uuidv4 } from 'uuid' // Install uuid: npm i uuid
// import { Application } from '@adonisjs/core/app'
import app from '@adonisjs/core/services/app'
import fs from 'node:fs/promises'
export default class PostsController {
  public async create({ request, auth }: HttpContext) {
    const user = await auth.use('web').authenticate() 

    const image = request.file('image', {
      size: '2mb',
      extnames: ['jpg', 'png', 'jpeg'],
    })

    if (!image) {
      return { error: 'Image required' }
    }

    const caption = request.input('caption')

    // Upload image to tmp/uploads (or use Drive for S3 etc.)
    const fileName = `${uuidv4()}.${image.extname}`
    await image.move(app.publicPath('uploads'), {
        name: fileName,
        overwrite: true,
})

    const post = new Post()
    post.userId = user.id
    post.caption = caption
    post.imagePath = `/uploads/${fileName}` // Adjust path as per your static serving
    await post.save()

    return { message: 'Post created', post }
  }

  public async index({ auth }: HttpContext) {
    const user = await auth.use('web').authenticate()
    const posts = await Post.query().where('user_id', user.id).orderBy('created_at', 'desc')
    return posts
  }

  public async destroy({ params, auth, response }: HttpContext) {
    try {
      const user = await auth.use('web').authenticate() // Tum web auth use kar rahe ho

      const post = await Post.find(params.id)

      if (!post) {
        return response.notFound({ error: 'Post not found' })
      }

      if (post.userId !== user.id) {
        return response.forbidden({ error: 'You can only delete your own posts' })
      }

      // File ko disk se delete karo (public/uploads se)
      const filePath = app.publicPath(post.imagePath.replace(/^\/uploads\//, 'uploads/'))
      try {
        await fs.unlink(filePath)
      } catch (err) {
        console.log('File already deleted or not found:', post.imagePath)
        // Agar file nahi mili toh bhi post delete kar denge
      }

      // DB se post delete
      await post.delete()

      return response.ok({ message: 'Post deleted successfully' })
    } catch (error) {
      console.error('Delete post error:', error)
      return response.internalServerError({ error: 'Failed to delete post' })
    }
  }
}