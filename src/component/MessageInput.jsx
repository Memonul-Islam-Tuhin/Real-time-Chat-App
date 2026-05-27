import { useState } from "react";

const MessageInput = (props) => {
  const [text, setText] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (text.trim() === "") {
      return;
    }

    props.onMessage(text);

    setText("");
  };

  return (
    <form className="inputArea" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="type message..."
        value={text}
        onChange={(event) => setText(event.target.value)}
      />

      <button type="submit">send</button>
    </form>
  );
};

export default MessageInput;
