import { Form } from './components/Form/Form';
import { Result } from './components/Result/Result';
import './index.css';

function App() {
  return (
    <div className="bg">
      <div className="bg__overlay"></div>
      <div className="counter">
        <h1 className="counter__title h1">Счетчик калорий</h1>
        <div className="counter__body wrapper">
          <Form />
        </div>
      </div>
      <Result />
    </div>
  );
}

export default App;