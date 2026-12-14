function Header() {
  return (
    <header>
      <h2>Meine Aufgaben</h2>
    </header>
  );
}
// src/App.jsx
function App() {
  return (
    <main className="board">
      <Header />
      <section>
        <input type="text" placeholder="Neue Aufgabe..." />
        <button>Hinzufügen</button>
      </section>
    </main>
  );
}

export default App;
