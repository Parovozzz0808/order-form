// Styles
import styles from './App.module.css';

// Components
import { OrderForm } from './components/OrderForm';


function App() {
  return (
    <div className={styles.App}>
      <OrderForm />
    </div>
  );
}

export default App;
