import { useState } from "react";

function MessageBoard() {

  const [messageText, setMessageText] = useState("");
  const [messages, setMessages] = useState([]);

const handleSubmit = (e) => {
  e.preventDefault();
  setMessageText(messageText)
  setMessages([...messages, messageText])
}

const handleChange = (e) => {
  setMessageText(e.target.value);
}

const handleDelete = (index) => {
  const newMessages = messages.filter((message, i) => i !== index)
  setMessages(newMessages)
}

  return (
    <div className="app-wrapper">
      <h1 class="app-title">Message board</h1>
      <form class="message-input-container" onSubmit={handleSubmit} >
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            value={messageText}
            onChange={handleChange}
            placeholder="Enter message here"
          />
        </label>
        <button className="submit-message-button" type="submit">Submit</button>
      </form>
      <div class="board">
        {messages.map((message, index) => (
          <div className="message" key={index}>
            <h1>{message}</h1>
            <button className="delete-button" onClick={() => handleDelete(index)}>x</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;
