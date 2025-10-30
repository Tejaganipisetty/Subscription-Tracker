import {Router} from 'express';

import authorize from '../middlewares/auth.middleware.js'
import {getUser,getUsers} from '../controllers/user.controller.js'
const userRouter = Router();
// GET /users->get all users
// GET /users/:id->get user by id
userRouter.get('/',getUsers);
userRouter.get('/:id',authorize,getUser);
userRouter.post('/',(req,res)=>res.send({title:'CREATE new user'}));
userRouter.put('/',(req,res)=>res.send({title:'UPDATE user'}));
userRouter.get('/',(req,res)=>res.send({title:'DELETE user'}));

export default userRouter;