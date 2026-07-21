export default function GeneratedMessage({
  generatedMessage,
  copyMessage,
}) {
  if (!generatedMessage) return null;

  return (
    <>
      <h3>Generated Message</h3>

      <textarea
        readOnly
        rows={10}
        value={generatedMessage}
        style={{
          width: "100%",
          padding: 15,
        }}
      />

      <button
        onClick={copyMessage}
        style={{
          marginTop: 15,
        }}
      >
        📋 Copy
      </button>
    </>
  );
}