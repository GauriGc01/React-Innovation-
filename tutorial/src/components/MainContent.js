import Button from './Button';

export default function MainContent() {
  return (
    <main>
      <section className="hero">
        <h1>Welcome to MySite</h1>
        <p>A simple website built with React.</p>
       
        <Button text="Click Me" onClick={() => alert('Hello!')} />
      </section>

      <section id="features" className="features">
        <div className="card">
          <h3>Fast</h3>
          <p>Loads quickly.</p>
        </div>
        <div className="card">
          <h3>Simple</h3>
          <p>Easy to use.</p>
        </div>
        <div className="card">
          <h3>Responsive</h3>
          <p>Works on mobile.</p>
        </div>
      </section>
    </main>
  );
}