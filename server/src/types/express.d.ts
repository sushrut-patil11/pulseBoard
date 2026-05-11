import { Types } from 'mongoose';
/*we may need to Type user's ID as MongoDB object instead of standard string,so I have imported Types from mongoose
*/


declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;  
        email: string;
      };
    }
  }
}

export {};