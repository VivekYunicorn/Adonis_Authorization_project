/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'
//router.on('/').render('pages/home')
// import SessionDemoController from '#controllers/session_demo_controller'

// // POST route
// router.post('/set-data', [SessionDemoController, 'store'])

// // GET route 
// router.get('/get-data', [SessionDemoController, 'show'])

// import router from '@adonisjs/core/services/router'
import AuthController from '#controllers/auth_controller'

router.post('/signup', [AuthController, 'signup'])
router.post('/login', [AuthController, 'login'])
router.get('/me', [AuthController, 'me'])  // Protected route 
router.post('/logout', [AuthController, 'logout'])
//admin route
import AdminController from '#controllers/admin_controller'
router.get('/admin/users', [AdminController, 'index']).use(middleware.admin())

//post route
import PostsController from '#controllers/posts_controller'

router.post('/posts', [PostsController,'create'])
router.get('/posts', [PostsController,'index'])
router.delete('/posts/:id', [PostsController,'destroy'])
