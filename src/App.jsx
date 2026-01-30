import { useState } from "react";
import UserProfile from "./components/UserProfile";

function App() {
  const [user, setUser] = useState({
    name: "Alice",
    age: 25,
  });

  return (
    <div>
      <h1>React Debugging App</h1>

      {/* FIX 1: Correct props */}
      <UserProfile name={user.name} age={user.age} />

      {/* FIX 2: Preserve previous state */}
      <button
        onClick={() =>
          setUser((prevUser) => ({
            ...prevUser,
            age: prevUser.age + 1,
          }))
        }
      >
        Increase Age
      </button>
    </div>
  );
}

export default App;
