import {User} from "../models/user.model.js"
import bcrypt from 'bcrypt';
import { generateToken } from '../utils/generateToken.js';
import { deleteMediaFromCloudinary, uploadMedia } from "../utils/cloudinary.js";


export const register = async (req, res) => {
 try {
  // console.log("Register request body:", req.body);
  const { name, email, password } = req.body;
  if(!name || !email || !password) {
   return res.status(400).json({ message: 'All fields are required' });
  }
  const user = await User.findOne({ email });
  if(user) {
   return res.status(400).json({ message: 'Email already exist' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await User.create({ name, email, password: hashedPassword });
  return res.status(201).json({ message: 'User registered successfully' });

 } catch (error) {
  res.status(500).json({ message: 'Server error' });
  console.error(error);
 }
}

export const login = async (req, res) => {
  try {

    console.log("Login request body:", req.body);
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }
    const isPasswordMatch  = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch ) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }
    generateToken(res, user, `Welcome back ${user.name}`);
    return res.status(200).json({ message: 'Login successful' });

  }
  catch (error) {
    res.status(500).json({ message: 'Server error' });
    console.error(error);
  } 
}

export const logout = (_, res) => {
  try {
    // return res.status(200).clearCookie('token').json({ message: 'Logout successful' });
    return res.status(200).cookie('token', '', {maxAge: 0}).json({ message: 'Logout successful' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'failed to logout' });
  }
}


export const getUserProfile = async (req, res) => {
  try {
    const userId = req.id;
    const user = await User.findById(userId).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    return res.status(200).json(user);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Faild to load user' });
  }
}

export const updateProfile = async (req, res) => {
   try {
     const userId = req.id;
      const { name } = req.body;
      const profilePhoto = req.file;

      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      //extract public id of the old image from the url is it exists
      if(user.photoUrl){
        const publicId = user.photoUrl.split('/').pop().split('.')[0];
        //delete the old image from cloudinary
        await deleteMediaFromCloudinary(publicId);
      }

      //upload new image to cloudinary and get the url
      const cloudResponse = await uploadMedia(profilePhoto.path);
      const photoUrl = cloudResponse.secure_url;

      const updatedData = {name, photoUrl};
      const updatedUser = await User.findByIdAndUpdate(userId, updatedData, { new: true }).select('-password');
      return res.status(200).json({ message: 'Profile updated successfully', user: updatedUser });

   } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Faild to update profile' });
   }

}