const SummaryCard = ({ title, value }) => {
  return (
    <div style={{
      padding: 20,
      border: "1px solid #ccc",
      width: 200,
      textAlign: "center"
    }}>
      <h4>{title}</h4>
      <h2>{value ?? 0}</h2>
    </div>
  );
};

export default SummaryCard;
