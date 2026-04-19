import { Form } from './components/Form/Form';
import { Result } from './components/Result/Result';
import './index.css';

function App() {
  return (
    <div className="bg">
      <div className="bg__overlay"></div>
      <picture className="bg__img">
        <source srcSet="/assets/images/bg.webp" type="image/webp" />
        <img src="/assets/images/bg.jpeg" alt="Фоновое изображение" />
      </picture>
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