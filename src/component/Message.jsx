const Message = (props) => {
  const { message } = props;
  return (
    <div className={`message ${message.sender === "user" ? "user" : "bot"}`}>
      <p>{message.text}</p>
    </div>
  );
};

export default Message;
