import { RouterProvider } from "react-router";
import { router } from "./app.routes.jsx";
import { AuthProvider } from "./features/auth/auth.context.jsx";
import { InterviewProvider } from "./features/interview/interview.context.jsx";

function App() {
  return (
    <AuthProvider>
      <InterviewProvider>
        <RouterProvider router={router} />
      </InterviewProvider>
    </AuthProvider>
  )
}

export default App


// to create the server → npm init -y

// server using express . also install Mongoose for dataBase and dotenv file to store the imp variables .

// npm i bcryptjs jsonwebtoken cookie-parser

// token blacklisting how the problem accure during logout and how to solve it using redis
// for now we are doing it using mongoDB

// when we are fetching user info user get-me route then we are also checking if the current user is valid or not by checking the token in the blacklist. 

// front end -> 
// we are not using css files for styling , we are using scss files

// npm i scss -> for scss files
// npm i react-router -> for routing



// 4 layers architecture

// UI
// => component
// => pages

// Hook => for managing state and api layers
// => hooks

// State => data store
// => auth.context.jsx
// => ai.context.jsx

// Api => for communication with backend
// => services
//    => auth.api.js

// to communicate frontend with backend we are using axios

// first create the UI then API then states then Hook 

// npm i cors -> to remove cors error in backend

// how to make pages protected through protected.jsx

// useEffect hook -> when we refresh then keep on the same page after login don not set the initial state to all the states . (in context file)

// npm i multer -> for file upload
// npm i pdf-parse -> for parsing pdf files

// now setup for multer 