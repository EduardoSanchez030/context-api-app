import "./App.css";
//import BlogPage from "./components/BlogPage";
import { ThemeProvider } from "./context/ThemeProvider";
import ContentComponent from "./components/ContentComponent";
//import { useContext } from "react";
//import MessageContext from "./context/MessageContext";
//import UserInfoContext from "./context/UserInfoContext";

function App() {
  //const message = "Hello World";
  //const userInfo = { username: "Admin", isAdmin: "true" };

  return (
    <ThemeProvider>
      <ContentComponent></ContentComponent>
    </ThemeProvider>
    /*  <UserInfoContext.Provider value={userInfo}>
      <BlogPage></BlogPage>
    </UserInfoContext.Provider> */

    /* <div>
     { <MessageContext.Provider value={message}>
        <ComponentA></ComponentA>
      </MessageContext.Provider> }
    </div>*/
  );
}

export default App;

/* function ComponentA() {
  return <ComponentB></ComponentB>;
}

function ComponentB() {
  const message = useContext(MessageContext);

  return <div>Message: {message}</div>;
} */
