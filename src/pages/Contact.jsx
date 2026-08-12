import { useState } from "react";

function Contact() {
  const [message, setMessage] = useState("");
  const [showHelp, setShowHelp] = useState(false);

  return (
    <main className="page">
      <h1>Contact Me</h1>

      <p>Send me a message:</p>

      <input
        type="text"
        placeholder="Type your message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <p>
        Your message: <strong>{message}</strong>
      </p>

      <p>Character count: {message.length}</p>

      <button onClick={() => setShowHelp(!showHelp)}>
        {showHelp ? "Hide Help" : "Show Help"}
      </button>

      {showHelp && (
        <p>
          You can type your message above. Your text is displayed in real time.
        </p>
      )}
    </main>
  );
}

export default Contact;