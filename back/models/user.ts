import { Schema, model, Document } from 'mongoose';


interface IUser extends Document {
  name: string;
  email: string;
  age: Number;
 address: string;
 role:'customer' | 'admin'|'vendor';
}

const userSchema = new Schema({
  name: {
    type: String,
    required: true,},
  email: {
    type: String,
    required: true,
    unique: true,
  
  },
  age: {
    type: Number,
    required: true,
  
  },
 address: {
    type: String,
    required: true,
  },
  role: {
    type: String,

}});



const User = model<IUser>('User', userSchema);

export default User;
