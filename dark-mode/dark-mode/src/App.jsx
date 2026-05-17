import ThemeToggle from "./ThemeToggle";

function App() {
  return (
    <div className="min-h-screen dark:bg-black bg-white text-black dark:text-white transition-colors duration-300">
      <ThemeToggle/>
      <h1 className="text-3xl font-bold mt-4">Dark Mode Test</h1>
    </div>
  );
}

export default App;