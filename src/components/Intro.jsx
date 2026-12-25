import Form from "./Form";
import "../styles/Intro.css";

function Intro() {
  return (
    <main className="intro">
      <div className="intro-text">
        <h1>Learn to code by watching others</h1>

        <p>
          See how experienced developers solve problems in real-time.
          Watching scripted tutorials is great, but understanding how
          developers think is invaluable.
        </p>
      </div>

      <div className="intro-content">
        <div className="trial">
          <strong>Try it free 7 days</strong> then $20/mo. thereafter
        </div>

        <Form />
      </div>
    </main>
  );
}

export default Intro;