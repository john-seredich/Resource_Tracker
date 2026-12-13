import styles from "./App.module.scss";
import Board from "./components/Board/Board";
import Header from "./components/Header/Header";
import styles_header from "./components/Header/Header.module.scss";

function App() {
  return (
    <main>
      <Header />
      <div className={styles.container}>
        <Board />
      </div>
    </main>
  );
}
export default App;
