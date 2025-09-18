import './App.css'

const userData = [
  { id: 1, name: "Adam Adamowicz", age: 49, status: "offline" },
  { id: 2, name: "Mizuki Akiyama", age: 17, status: "online" },
  { id: 3, name: "PomPom", age: 1000, status: "online" },
  { id: 4, name: "Hari Pota", age: 20, status: "offline" },
];



function App() {

  return (
     <div className="app">
      <h1>Lista użytkowników</h1>
      <div className="user-list">
        {userData.map((user) => (
          <div kay={user.id} className="user-card">
            <h2>{user.name}</h2>
            <p>wiek:{user.age}</p>
            <p>status: {user.status}</p>
          </div>
        ))}
      </div>
     </div>
  )
}

export default App
